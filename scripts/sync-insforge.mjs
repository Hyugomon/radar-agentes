/**
 * Sincroniza data/agents.json con InsForge.
 *
 * Variables:
 *   INSFORGE_URL=https://insforge.amaqon.cloud
 *   INSFORGE_API_KEY=ik_... (project admin key; no la pongas en el repo)
 *
 * Uso:
 *   node scripts/sync-insforge.mjs
 *   node scripts/sync-insforge.mjs --dry
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'agents.json'), 'utf8'))
const args = process.argv.slice(2)
const dry = args.includes('--dry')
const check = args.includes('--check')
const migrate = args.includes('--migrate')
const only = args.find(a => a.startsWith('--only='))?.slice(7)
if (args.some(a => !['--dry', '--migrate', '--check'].includes(a) && !/^--only=[a-z0-9-]+$/.test(a))
    || args.filter(a => a.startsWith('--only=')).length > 1 || (migrate && (only || check))) {
  throw new Error('Uso: npm run sync -- [--dry | --check] [--only=slug | --migrate]')
}

const base = (process.env.INSFORGE_URL || process.env.INSFORGE_API_BASE_URL || 'https://insforge.amaqon.cloud').replace(/\/$/, '')
const key = process.env.INSFORGE_API_KEY || ''

if (!dry && !key) {
  console.error('Falta INSFORGE_API_KEY (project admin key).')
  process.exit(1)
}

const authHeaders = key.startsWith('anon_') || key.startsWith('ik_')
  ? { 'x-api-key': key }
  : { Authorization: `Bearer ${key}` }

async function sql(query, params = []) {
  const res = await fetch(base + '/api/database/advance/rawsql/unrestricted', {
    method: 'POST',
    redirect: 'error',
    headers: { ...authHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, params }),
    signal: AbortSignal.timeout(60000)
  })
  const result = await res.json().catch(() => null)
  if (!res.ok || !result?.rows) {
    throw new Error('InsForge HTTP ' + res.status + ' · ' + String(result?.message || result?.error || 'Respuesta inválida').slice(0, 260))
  }
  return result.rows
}

function dbRow(row) {
  return {
    slug: row.slug,
    name: row.full_name,
    maker: row.maker,
    tagline: row.tagline,
    summary: row.summary,
    description: row.description,
    website: row.website,
    repo: row.repo,
    docs: row.docs,
    category: row.category,
    cat_label: row.catLabel,
    license_type: row.licenseType,
    license: row.license,
    pricing: row.pricing,
    price_label: row.priceLabel,
    price_note: row.priceNote,
    setup: row.setup,
    setup_label: row.setupLabel,
    maturity: row.maturity,
    maturity_label: row.maturityLabel,
    platforms: row.platforms,
    models: row.models,
    channels: row.channels,
    is_reference: row.reference,
    kind: row.kind,
    total: row.total,
    tier: row.tier,
    agency: row.agency,
    confidence: row.confidence,
    dimensions: row.dimensions,
    pillars: row.pillars,
    strengths: row.strengths,
    weaknesses: row.weaknesses,
    comparison: row.comparison,
    featured: row.rank <= 4,
    published: true,
    updated_at: new Date().toISOString(),
    reviewed_at: row.judged_day,
    payload: row
  }
}

if (migrate) {
  const ddl = readFileSync(join(__dirname, '..', 'db', '002_radar_live.sql'), 'utf8')
  if (!dry) await sql(ddl)
  console.log(dry ? 'Simulación de migración 002' : 'Migración 002 aplicada')
} else {
  const chosen = data.groups.ready.filter(row => !only || row.slug === only)
  if (!chosen.length || new Set(chosen.map(row => row.slug)).size !== chosen.length) {
    throw new Error('Selección vacía o con agentes repetidos')
  }
  for (const row of chosen) {
    if (!row.sources?.length || !row.review || row.review.day !== row.judged_day ||
        row.review.version !== row.last_release_tag || !row.evidence) {
      throw new Error(row.slug + ' requiere revisión antes de publicar')
    }
  }
  const products = chosen.map(dbRow)
  const sources = chosen.reduce((n, row) => n + row.sources.length, 0)
  const params = [JSON.stringify(products), only ? null : JSON.stringify(data.meta), check]
  console.log((dry ? '[simulación] ' : '') + products.length + ' agentes · ' + sources + ' fuentes · ' + (only || 'catálogo y rúbrica'))
  if (!dry) {
    const statement = readFileSync(join(__dirname, '..', 'db', 'publish-agents.sql'), 'utf8')
    const [result] = await sql(statement, params)
    if (result?.blocked?.length) throw new Error('Fichas ocultas o posteriores al lote: ' + result.blocked.join(', '))
    if (check && result?.received === products.length && result.products === 0 && result.sources === 0) {
      console.log('InsForge validó el lote sin publicar.')
      process.exit(0)
    }
    if (result?.products !== products.length || result.sources !== sources) {
      throw new Error('Comprueba la publicación en InsForge. Los recuentos difieren.')
    }
    console.log('InsForge confirmó la publicación. Revisiones nuevas: ' + result.revisions)
  }
}
