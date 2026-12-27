/**
 * Genera data/agents.json desde research/index.json.
 *
 * Repos públicos con avisos para licencias restringidas. Grok Bot es la referencia conceptual (cerrado)
 * y no entra al ranking. Los frameworks/SDKs tampoco entran.
 *
 * Ejecutar: node scripts/build-products.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { DIMENSIONS, RUBRIC, BANDS } from './agent-review.mjs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const research = JSON.parse(readFileSync(join(root, 'research', 'index.json'), 'utf8'))
const OUT = join(root, 'data', 'agents.json')

const PILLARS = [
  { key: 'identidad', label: 'Identidad', hint: 'El bot tiene nombre y rol propio; no es solo un chat.', weight: 10 },
  { key: 'computadora', label: 'Computadora propia', hint: 'Navegador, terminal, archivos y sesiones que sobreviven a la tarea.', weight: 18 },
  { key: 'memoria', label: 'Memoria', hint: 'Recuerda y acumula contexto por bot.', weight: 10 },
  { key: 'rutinas', label: 'Rutinas', hint: 'Ejecuta trabajo programado o por evento sin prompt.', weight: 16 },
  { key: 'apps', label: 'Apps reales', hint: 'Opera sitios y programas reales, no solo APIs.', weight: 14 },
  { key: 'coordinacion', label: 'Coordinación', hint: 'Varios bots se reparten el trabajo y lo entregan juntos.', weight: 12 },
  { key: 'aprobaciones', label: 'Aprobaciones', hint: 'Pide permiso antes de publicar, pagar o borrar.', weight: 10 },
  { key: 'desatendido', label: 'Desatendido', hint: 'Sigue trabajando mientras no estás conectado.', weight: 10 }
]

const TIERS = [
  { name: 'SS', floor: 92 },
  { name: 'S', floor: 80 },
  { name: 'A', floor: 70 },
  { name: 'B', floor: 60 },
  { name: 'C', floor: 50 },
  { name: 'D', floor: 40 },
  { name: 'E', floor: 30 },
  { name: 'F', floor: 0 }
]

const CAT_LABEL = { personal: 'Bot personal', teams: 'Equipo', general: 'Agente general' }
const SETUP_LABEL = { easy: 'Fácil', moderate: 'Medio', technical: 'Técnico' }
const MATURITY_LABEL = { released: 'Released', beta: 'Beta', prototype: 'Prototipo' }

function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100 }
function tierFor(total) { return TIERS.find(t => total >= t.floor)?.name || 'F' }
function cleanStars(text, stars) {
  if (!text) return text
  const current = new Intl.NumberFormat('es-PE').format(Number(stars || 0))
  return String(text).replace(/\b\d[\d.,]*k?\s*(?:estrellas|stars)\b/gi, `${current} estrellas`)
}
function nextTierFor(total) {
  const higher = TIERS.filter(t => t.floor > total).sort((a, b) => a.floor - b.floor)[0]
  return higher ? { name: higher.name, delta: round2(higher.floor - total) } : { name: null, delta: null }
}
function generationFor(agency) {
  if (agency >= 70) return 'bots 2026'
  if (agency >= 45) return 'agentes 2025'
  return 'sesion 2024'
}
function maturityFor(p) {
  if (p.created_at && p.created_at < '2026-01-01') return 'released'
  if (p.stars > 10000) return 'released'
  return 'beta'
}

const rows = (research.projects || []).map((p) => {
  const total = round2(p.total)
  const tier = tierFor(total)
  const next = nextTierFor(total)
  const catLabel = CAT_LABEL[p.category] || 'Agente open source'
  const maturity = p.maturity || maturityFor(p)
  const setup = p.setup || 'moderate'
  const researchUrl = p.review ? `/api/dossier/${p.slug}` : p.researchUrl || `https://github.com/Hyugomon/radar-agentes/tree/main/research/${p.slug}`
  const sources = [
    ...(p.sources || []),
    ...(!p.review ? [{ label: 'Dossier de investigación', url: researchUrl, accessedAt: p.judged_day }] : [])
  ]
  return {
    id: p.slug,
    slug: p.slug,
    full_name: p.full_name,
    maker: p.maker,
    tagline: p.tagline || 'Agente open source',
    summary: cleanStars(p.summary, p.stars),
    description: cleanStars(p.summary, p.stars),
    url: p.website || p.repo,
    website: p.website || p.repo,
    repo: p.repo,
    docs: p.docs || p.repo,
    researchUrl,
    category: p.category,
    catLabel,
    licenseType: p.licenseType || 'Open source',
    license: p.license,
    licenseWarning: p.licenseWarning || '',
    pricing: p.pricing || 'free',
    priceLabel: p.priceLabel || 'Gratis',
    priceNote: p.priceNote || 'Código abierto + tus modelos',
    setup,
    setupLabel: SETUP_LABEL[setup] || setup,
    maturity,
    maturityLabel: MATURITY_LABEL[maturity] || maturity,
    platforms: p.platforms || ['Desktop'],
    models: p.models || 'BYOK / multi-modelo',
    channels: p.channels || ['Chat'],
    reference: false,
    kind: p.kind,
    archetype: p.category,
    archetype_label: catLabel,
    generation: generationFor(p.agency),
    tier,
    total,
    agency: p.agency,
    confidence: p.confidence,
    dimensions: p.dimensions,
    review: p.review,
    name: p.name,
    evidence: p.evidence,
    verificationNote: p.verificationNote,
    pillars: p.pillars,
    pillars_detail: PILLARS.map(pillar => ({ ...pillar, on: !!p.pillars?.[pillar.key] })),
    agency_max: PILLARS.reduce((sum, pillar) => sum + pillar.weight, 0),
    has_pillars: true,
    next_tier: next.name,
    delta_next: next.delta,
    strengths: (p.strengths || []).map(s => cleanStars(s, p.stars)),
    weaknesses: (p.weaknesses || []).map(s => cleanStars(s, p.stars)),
    comparison: cleanStars(p.comparison, p.stars),
    sources,
    stars: p.stars || 0,
    forks: p.forks || 0,
    open_issues: p.open_issues || 0,
    language: p.language || '',
    created_at: p.created_at || '',
    created_day: p.created_at ? String(p.created_at).slice(0, 10) : '',
    pushed_at: p.pushed_at || '',
    last_release: p.last_release || null,
    last_release_tag: p.last_release_tag || null,
    last_release_url: p.last_release_url || p.repo || null,
    last_release_days: p.last_release_days ?? null,
    releases_90: p.releases_90 === undefined ? (p.releases_recent || []).length : p.releases_90,
    releases_recent: p.releases_recent || [],
    release_status: p.release_status || '',
    release_source: p.release_source || '',
    release_note: p.release_note || '',
    release_highlight: p.release_highlight || '',
    release_impact: p.release_impact || '',
    release_checked_at: p.release_checked_at || null,
    changelog_url: p.changelog_url || null,
    versions_since_last_review: p.versions_since_last_review || null,
    judged_day: p.judged_day,
    readme: '',
    topics: p.topics || [],
    homepage: p.website || p.repo
  }
})

rows.sort((a, b) => b.total - a.total || b.agency - a.agency || a.full_name.localeCompare(b.full_name))
rows.forEach((row, index) => { row.rank = index + 1 })

const counts = {
  ready: rows.length,
  open: rows.filter(r => (r.licenseType || 'Open source') === 'Open source').length,
  sourceAvailable: rows.filter(r => r.licenseType && r.licenseType !== 'Open source').length,
  personal: rows.filter(r => r.category === 'personal').length,
  teams: rows.filter(r => r.category === 'teams').length,
  general: rows.filter(r => r.category === 'general').length,
  hosted: 0,
  reference: 0
}

const generatedIso = new Date().toISOString()
const payload = {
  generated_at: generatedIso.slice(0, 16).replace('T', ' '),
  generated_iso: generatedIso,
  meta: {
    reference: {
      name: 'Grok Bot',
      maker: 'xAI',
      score: 100,
      url: 'https://docs.x.ai/grok-bot/overview',
      closedSource: true,
      note: 'Producto cerrado. No compite en este ranking: es el listón contra el que se miden los repos open source.'
    },
    dimensions: DIMENSIONS,
    rubric: RUBRIC,
    bands: BANDS,
    pillars: PILLARS,
    agency_max: PILLARS.reduce((sum, pillar) => sum + pillar.weight, 0),
    tiers: TIERS,
    generations: [
      { key: 'bots 2026', label: 'Bots persistentes (2026)', min: 70, emoji: '🤖', hint: 'Identidad, entorno persistente y rutinas: trabajan cuando no estás.' },
      { key: 'agentes 2025', label: 'Agentes autónomos (2025)', min: 45, emoji: '🧭', hint: 'Tareas de varios pasos, pero atados a una sesión o a tu máquina.' },
      { key: 'sesion 2024', label: 'Agentes de sesión (2024)', min: 0, emoji: '💬', hint: 'Prompt → resultado dentro de un IDE o chat, sin persistencia ni rutinas.' }
    ],
    calibration: [
      { band: '92-100', verdict: 'el listón', text: 'Grok Bot (cerrado): varios bots, computadora propia, memoria, rutinas, apps reales y aprobaciones.' },
      { band: '80-91', verdict: 'casi Grok', text: 'Cobertura amplia y mecanismos concretos de control y recuperación.' },
      { band: '70-79', verdict: 'excelente', text: 'Resuelve tareas amplias, con límites visibles en ciertas áreas.' },
      { band: '60-69', verdict: 'bueno', text: 'Útil y con identidad, pero limitado en computadora, equipo o autonomía.' },
      { band: '50-59', verdict: 'limitado', text: 'Asistente o workspace correcto, pero lejos de trabajar desatendido.' },
      { band: '0-49', verdict: 'flojo', text: 'Automatización frágil o producto claramente superado.' }
    ],
    limits: [
      'Prioridad a repos open source con licencia OSI; proyectos source-available con código público (p. ej. PolyForm Noncommercial) pueden entrar marcados con aviso negativo y penalizados por restricción comercial. Grok Bot es cerrado y queda fuera del ranking: se usa como referencia.',
      'La nota combina revisión estática de código, documentación, versiones y experiencias públicas. No instalamos los agentes ni medimos tasas de éxito.',
      'Los reportes son casos concretos. El estado de una incidencia no demuestra por sí solo que el fallo persista o se haya resuelto. La falta de reseñas reduce la confianza editorial, sin restar puntos automáticamente.',
      'Los frameworks, SDKs y runtimes no se puntúan: LangChain, LangGraph, CrewAI, AutoGen, OpenAI Agents SDK y similares no son agentes finales.',
      'El coste real incluye modelos/API y hosting aparte. Gratis en código no significa gratis en operación.',
      'Una nota alta no significa que sea seguro para tus datos: revisa permisos, privacidad y aprobaciones.'
    ],
    ranking_rule: 'Orden: Grok Score (0-100) de mayor a menor. El ADN desempata. Repos open source (y source-available con código público marcados con aviso); Grok Bot no compite.',
    excluded: ['LangChain', 'LangGraph', 'CrewAI', 'AutoGen', 'OpenAI Agents SDK', 'Vercel AI SDK', 'Mastra', 'Pydantic AI', 'LlamaIndex'],
    included: 'Agentes, bots, asistentes y equipos instalables o autoalojables con código público (open source OSI, o source-available señalados como punto negativo).'
  },
  counts,
  pending: 0,
  total_repos: rows.length,
  total_analyzed: rows.length,
  groups: { ready: rows }
}

writeFileSync(OUT, JSON.stringify(payload, null, 2) + '\n', 'utf8')
console.log(`OK ${OUT}`)
console.log(`${rows.length} repos con código público · ${counts.personal} personales · ${counts.teams} equipos · ${counts.general} generales`)
console.log(rows.slice(0, 12).map(r => `${r.rank}. ${r.full_name} — ${r.total} (${r.tier})`).join('\n'))
