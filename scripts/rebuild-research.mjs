/**
 * Aplica las correcciones de research/overrides.json y reescribe los dossiers.
 * No hace llamadas a red: usa lo que ya está en research/<slug>/.
 *
 * Uso: node scripts/rebuild-research.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { coverageFor, scoredDimensions, totalFor } from './agent-review.mjs'
import { dossierFor } from './agent-dossier.mjs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const researchRoot = join(root, 'research')
const indexPath = join(researchRoot, 'index.json')
const overrides = JSON.parse(readFileSync(join(researchRoot, 'overrides.json'), 'utf8'))
const index = JSON.parse(readFileSync(indexPath, 'utf8'))

const PILLARS = [
  { key: 'identidad', label: 'Identidad', weight: 10, hint: 'El bot tiene nombre y rol propio; no es solo un chat.' },
  { key: 'computadora', label: 'Computadora propia', weight: 18, hint: 'Navegador, terminal, archivos y sesiones que sobreviven a la tarea.' },
  { key: 'memoria', label: 'Memoria', weight: 10, hint: 'Recuerda y acumula contexto por bot.' },
  { key: 'rutinas', label: 'Rutinas', weight: 16, hint: 'Ejecuta trabajo programado o por evento sin prompt.' },
  { key: 'apps', label: 'Apps reales', weight: 14, hint: 'Opera sitios y programas reales, no solo APIs.' },
  { key: 'coordinacion', label: 'Coordinación', weight: 12, hint: 'Varios bots se reparten el trabajo y lo entregan juntos.' },
  { key: 'aprobaciones', label: 'Aprobaciones', weight: 10, hint: 'Pide permiso antes de publicar, pagar o borrar.' },
  { key: 'desatendido', label: 'Desatendido', weight: 10, hint: 'Sigue trabajando mientras no estás conectado.' }
]


function cleanStars(text, stars) {
  if (!text) return text
  const current = new Intl.NumberFormat('es-PE').format(Number(stars || 0))
  return String(text).replace(/\b\d[\d.,]*k?\s*(?:estrellas|stars)\b/gi, `${current} estrellas`)
}

function tierFor(total) {
  if (total >= 92) return 'SS'
  if (total >= 80) return 'S'
  if (total >= 70) return 'A'
  if (total >= 60) return 'B'
  if (total >= 50) return 'C'
  if (total >= 40) return 'D'
  if (total >= 30) return 'E'
  return 'F'
}

for (const p of index.projects) {
  if (p.manualDossier && !overrides[p.slug]?.review) continue
  const o = overrides[p.slug] || {}
  p.pillars = { ...(p.pillars || {}), ...(o.pillars || {}) }
  p.category = o.category || p.category || (p.pillars.coordinacion ? 'teams' : 'personal')
  if (o.license) p.license = o.license
  p.licenseType = o.licenseType || p.licenseType || 'Open source'
  p.pricing = o.pricing || p.pricing || 'free'
  p.priceLabel = o.priceLabel || p.priceLabel || 'Gratis'
  p.priceNote = o.priceNote || p.priceNote || 'Código abierto + tus modelos'
  p.licenseWarning = o.licenseWarning !== undefined ? o.licenseWarning : (p.licenseWarning || '')
  if (o.models) p.models = o.models
  if (Array.isArray(o.extraSources) && o.extraSources.length) {
    const byUrl = new Map((p.sources || []).map(s => [s.url, s]))
    for (const s of o.extraSources) byUrl.set(s.url, s)
    p.sources = [...byUrl.values()]
  }
  p.tagline = o.tagline || p.tagline
  p.summary = o.summary || p.summary
  p.strengths = o.strengths || p.strengths
  p.weaknesses = o.weaknesses || p.weaknesses
  p.comparison = o.comparison || p.comparison
  p.release_highlight = o.release_highlight !== undefined ? o.release_highlight : (p.release_highlight || '')
  p.release_impact = o.release_impact !== undefined ? o.release_impact : (p.release_impact || '')
  p.setup = o.setup || p.setup || 'moderate'
  p.platforms = o.platforms || p.platforms || ['Desktop']
  p.channels = o.channels || p.channels || ['Chat']
  p.verificationNote = o.note || ''
  if (o.evidence) p.evidence = { ...(p.evidence || {}), ...o.evidence }

  p.dimensions = scoredDimensions(p, o)
  p.total = totalFor(p.dimensions)
  if (o.review) {
    p.review = o.review
    p.confidence = coverageFor(p.review)
    const change = p.total - p.review.previous.total
    const sameVersion = p.review.version === p.last_release_tag
    p.release_impact = sameVersion
      ? `Recalificación de ${p.review.previous.total.toFixed(2)} a ${p.total.toFixed(2)} (${change > 0 ? '+' : ''}${change.toFixed(2)}). Incluye el cambio de criterio y la evidencia disponible.`
      : 'La publicación más reciente todavía no se ha evaluado. La nota corresponde al código enlazado.'
    if (!sameVersion) p.release_highlight = ''
  }
  p.tier = tierFor(p.total)
  p.agency = PILLARS.reduce((sum, pillar) => sum + (p.pillars[pillar.key] ? pillar.weight : 0), 0)
  p.judged_day = o.review?.day || o.judged_day || p.release_checked_at || p.judged_day || new Date().toISOString().slice(0, 10)
  p.summary = cleanStars(p.summary, p.stars)
  p.strengths = (p.strengths || []).map(s => cleanStars(s, p.stars))
  p.weaknesses = (p.weaknesses || []).map(s => cleanStars(s, p.stars))
  p.comparison = cleanStars(p.comparison, p.stars)

  const dir = join(researchRoot, p.slug)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'dossier.md'), dossierFor(p, { pillars: PILLARS }), 'utf8')
}

index.projects.sort((a, b) => b.total - a.total || b.agency - a.agency || a.full_name.localeCompare(b.full_name))
index.generated_at = new Date().toISOString().slice(0, 10)
index.count = index.projects.length
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n', 'utf8')
console.log(`OK ${index.projects.length} dossiers actualizados`)
for (const p of index.projects.slice(0, 12)) console.log(`${p.total} | ${p.tier} | ADN ${p.agency} | ${p.name}`)
