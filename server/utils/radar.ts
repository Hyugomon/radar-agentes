import { createHash } from 'node:crypto'
import snapshotJson from '../../data/agents.json'

export interface AgentRow {
  id: string
  slug: string
  rank: number
  full_name: string
  maker: string
  tagline: string
  summary: string
  description: string
  url: string
  website: string
  repo: string | null
  docs: string | null
  researchUrl?: string
  category: string
  catLabel: string
  licenseType: string
  license: string | null
  licenseWarning?: string
  pricing: string
  priceLabel: string
  priceNote: string
  setup: string
  setupLabel: string
  maturity: string
  maturityLabel: string
  platforms: string[]
  models: string
  channels: string[]
  reference: boolean
  kind: string
  archetype: string
  archetype_label: string
  generation: string
  tier: string
  total: number
  agency: number
  confidence: number
  review?: { previous: { total: number } }
  dimensions: Record<string, number>
  strengths: string[]
  weaknesses: string[]
  comparison: string
  sources: { label: string; url: string }[]
  pillars: Record<string, boolean>
  pillars_detail: { key: string; label: string; weight: number; hint: string; on: boolean }[]
  agency_max: number
  has_pillars: boolean
  next_tier: string | null
  delta_next: number | null
  stars: number
  forks: number
  open_issues: number
  language: string
  created_at: string
  created_day: string
  pushed_at: string
  last_release: string | null
  last_release_tag?: string | null
  last_release_url?: string | null
  last_release_days?: number | null
  releases_90: number | null
  releases_recent: { tag: string; date: string; pre: boolean }[]
  release_status?: string
  release_source?: string
  release_highlight?: string
  release_impact?: string
  release_checked_at?: string | null
  judged_day: string
  readme: string
  topics: string[]
  homepage: string
}

export interface RadarPayload {
  generated_at: string
  generated_iso: string
  version?: string
  origin?: 'insforge' | 'snapshot'
  meta: any
  counts: Record<string, number>
  pending: number
  total_repos: number
  total_analyzed: number
  groups: Record<string, AgentRow[]>
}

const snapshot = snapshotJson as unknown as RadarPayload

let cache: { at: number; data: RadarPayload } | null = null
let pending: Promise<RadarPayload> | null = null
const TTL = 10_000

function headersFor(key: string) {
  if (key.startsWith('anon_') || key.startsWith('ik_')) return { 'x-api-key': key }
  return { Authorization: `Bearer ${key}` }
}

async function fromInsForge(): Promise<{ rows: AgentRow[]; meta: any } | null> {
  const cfg = useRuntimeConfig()
  if (!cfg.insforgeUrl) return null
  const key = cfg.insforgeAnonKey


  try {
    const base = String(cfg.insforgeUrl).replace(/\/$/, '')
    const headers = key ? headersFor(String(key)) : {}
    const [products, metas] = await Promise.all([
      $fetch<any[]>(`${base}/api/database/records/radar_products`, {
        query: { select: '*,sources:radar_product_sources(label,url,kind,checked_at)', published: 'eq.true', order: 'total.desc,slug.asc' },
        timeout: 6000, retry: 0,
        headers
      }),
      $fetch<any[]>(`${base}/api/database/records/radar_catalog_meta`, {
        query: { select: '*', id: 'eq.main', limit: 1 },
        timeout: 6000, retry: 0,
        headers
      })
    ])
    const rows = (products || []).map(mapDbProduct).filter(Boolean) as AgentRow[]
    const metaRow = metas?.[0] || null
    if (!rows.length && !metaRow) return null
    return { rows, meta: metaRow }
  } catch (err) {
    console.warn('[radar] InsForge no disponible, conservo el último catálogo:', (err as Error).message)
    return null
  }
}

/** Las columnas normalizadas mandan; el payload aporta los textos ricos y las fuentes. */
function mapDbProduct(p: any): AgentRow {
  const payload = p.payload || {}
  const sourceOrder = new Map<string, number>((payload.sources || []).map((s: any, i: number) => [s.url, i]))
  const sources = (p.sources ?? []).map((s: any) => ({
    label: s.label, url: s.url, kind: s.kind, accessedAt: s.checked_at || p.reviewed_at
  })).sort((a: any, b: any) => (sourceOrder.get(a.url) ?? Infinity) - (sourceOrder.get(b.url) ?? Infinity)
      || a.url.localeCompare(b.url))
  return {
    ...payload,
    id: p.slug,
    slug: p.slug,
    full_name: p.name,
    maker: p.maker,
    tagline: p.tagline,
    summary: p.summary,
    description: p.description,
    url: p.website || payload.url || '',
    website: p.website || '',
    repo: p.repo || null,
    docs: p.docs || null,
    category: p.category,
    catLabel: p.cat_label,
    licenseType: p.license_type,
    license: p.license,
    licenseWarning: payload.licenseWarning || '',
    pricing: p.pricing,
    priceLabel: p.price_label,
    priceNote: p.price_note,
    setup: p.setup,
    setupLabel: p.setup_label,
    maturity: p.maturity,
    maturityLabel: p.maturity_label,
    platforms: p.platforms || [],
    models: p.models || '',
    channels: p.channels || [],
    reference: !!p.is_reference,
    kind: p.kind,
    total: Number(p.total),
    tier: p.tier,
    agency: Number(p.agency),
    confidence: Number(p.confidence),
    dimensions: p.dimensions || {},
    pillars: p.pillars || {},
    strengths: p.strengths || [],
    weaknesses: p.weaknesses || [],
    comparison: p.comparison || '',
    judged_day: p.reviewed_at ? String(p.reviewed_at).slice(0, 10) : payload.judged_day,
    name: payload.name || p.name,
    researchUrl: '/api/dossier/' + p.slug,
    sources
  } as AgentRow
}

function dbMetaToMeta(dbMeta: any) {
  if (!dbMeta) return snapshot.meta
  return {
    ...snapshot.meta,
    rubric: dbMeta.rubric ?? snapshot.meta.rubric,
    bands: dbMeta.bands ?? snapshot.meta.bands,
    generations: dbMeta.generations ?? snapshot.meta.generations,
    reference: dbMeta.reference ?? snapshot.meta.reference,
    dimensions: dbMeta.dimensions ?? snapshot.meta.dimensions,
    pillars: dbMeta.pillars ?? snapshot.meta.pillars,
    tiers: dbMeta.tiers ?? snapshot.meta.tiers,
    calibration: dbMeta.calibration ?? snapshot.meta.calibration,
    limits: dbMeta.limits ?? snapshot.meta.limits,
    excluded: dbMeta.excluded ?? snapshot.meta.excluded,
    included: dbMeta.included ?? snapshot.meta.included,
    ranking_rule: dbMeta.ranking_rule ?? snapshot.meta.ranking_rule
  }
}

function buildPayload(rows: AgentRow[], dbMeta: any): RadarPayload {
  const meta = dbMetaToMeta(dbMeta)
  const tiers = meta.tiers || snapshot.meta.tiers
  // La tabla conserva el total editorial. Si se modifican las dimensiones
  // directamente, la web vuelve a ponderarlas con los pesos publicados.
  for (const row of rows) {
    const dims = meta.dimensions
    if (dims.length && dims.every((d: any) => Number.isFinite(row.dimensions[d.key]))) {
      const value = dims.reduce((sum: number, d: any) => sum + row.dimensions[d.key] * d.weight, 0)
      row.total = Math.round(value * 100) / 100
    }
    if (row.review?.previous && row.release_impact?.startsWith('Recalificación de ')) {
      const before = row.review.previous.total
      const change = row.total - before
      row.release_impact = 'Recalificación de ' + before.toFixed(2) + ' a ' + row.total.toFixed(2)
        + ' (' + (change > 0 ? '+' : '') + change.toFixed(2) + '). Incluye el cambio de criterio y la evidencia disponible.'
    }
    const pillars = meta.pillars || snapshot.meta.pillars
    row.agency = pillars.reduce((sum: number, p: any) => sum + (row.pillars?.[p.key] ? p.weight : 0), 0)
  }
  const sorted = [...rows].sort((a, b) => b.total - a.total || b.agency - a.agency || a.full_name.localeCompare(b.full_name))
  sorted.forEach((row, index) => {
    row.rank = index + 1
    const tier = tiers.find((t: any) => row.total >= t.floor)
    row.tier = tier?.name || 'F'
    const higher = tiers.filter((t: any) => t.floor > row.total).sort((a: any, b: any) => a.floor - b.floor)[0]
    row.next_tier = higher?.name || null
    row.delta_next = higher ? Math.round((higher.floor - row.total + Number.EPSILON) * 100) / 100 : null

    const pillars = meta.pillars || snapshot.meta.pillars
    row.pillars_detail = pillars.map((p: any) => ({ ...p, on: !!row.pillars?.[p.key] }))
    row.agency_max = pillars.reduce((sum: number, p: any) => sum + (p.weight || 0), 0)
    row.generation = meta.generations.find((g: any) => row.agency >= g.min)?.key || row.generation
  })

  const reference = sorted.find(r => r.reference)
  if (reference && meta.reference) meta.reference = { ...meta.reference, score: reference.total }

  return {
    generated_at: dbMeta?.generated_at ? String(dbMeta.generated_at).slice(0, 16).replace('T', ' ') : snapshot.generated_at,
    generated_iso: dbMeta?.generated_at || snapshot.generated_iso,
    meta,
    counts: {
      ready: sorted.length,
      open: sorted.filter(r => (r.licenseType || 'Open source') === 'Open source').length,
      sourceAvailable: sorted.filter(r => r.licenseType && r.licenseType !== 'Open source').length,
      personal: sorted.filter(r => r.category === 'personal').length,
      teams: sorted.filter(r => r.category === 'teams').length,
      general: sorted.filter(r => r.category === 'general').length,
      hosted: 0,
      reference: 0
    },
    pending: 0,
    total_repos: sorted.length,
    total_analyzed: sorted.length,
    groups: { ready: sorted }
  }
}

/** Una consulta por intervalo y servidor, incluso si coinciden varias peticiones. */
export async function getRadar(): Promise<RadarPayload> {
  if (cache && Date.now() - cache.at < TTL) return cache.data
  if (pending) return pending
  pending = (async () => {
    const db = await fromInsForge()
    if (!db && cache) {
      cache.at = Date.now()
      return cache.data
    }
    const data = db ? buildPayload(db.rows, db.meta) : { ...snapshot }
    data.origin = db ? 'insforge' : 'snapshot'
    data.version = createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0, 20)
    cache = { at: Date.now(), data }
    return data
  })()
  try { return await pending } finally { pending = null }
}

/** Versión ligera para el listado (sin textos largos). */
export function toListRow(a: AgentRow) {
  return {
    id: a.id,
    slug: a.slug,
    rank: a.rank,
    full_name: a.full_name,
    maker: a.maker,
    tagline: a.tagline,
    summary: a.summary,
    description: a.description,
    url: a.url,
    website: a.website,
    repo: a.repo,
    category: a.category,
    catLabel: a.catLabel,
    licenseType: a.licenseType,
    license: a.license,
    licenseWarning: a.licenseWarning || '',
    pricing: a.pricing,
    priceLabel: a.priceLabel,
    priceNote: a.priceNote,
    setup: a.setup,
    setupLabel: a.setupLabel,
    maturity: a.maturity,
    maturityLabel: a.maturityLabel,
    platforms: a.platforms,
    models: a.models,
    channels: a.channels,
    reference: a.reference,
    kind: a.kind,
    archetype_label: a.archetype_label,
    generation: a.generation,
    tier: a.tier,
    total: a.total,
    judged_day: a.judged_day,
    previous_total: a.review?.previous.total ?? null,
    agency: a.agency,
    confidence: a.confidence,
    dimensions: a.dimensions,
    pillars: a.pillars,
    has_pillars: a.has_pillars,
    next_tier: a.next_tier,
    delta_next: a.delta_next,
    last_release: a.last_release,
    last_release_tag: a.last_release_tag || null,
    last_release_url: a.last_release_url || null,
    last_release_days: a.last_release_days ?? null,
    releases_90: a.releases_90 ?? null,
    release_status: a.release_status || '',
    release_source: a.release_source || '',
    release_highlight: a.release_highlight || '',
    release_impact: a.release_impact || '',
    release_checked_at: a.release_checked_at || null
  }
}
