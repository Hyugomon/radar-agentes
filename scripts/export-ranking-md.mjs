/**
 * Exporta el Ranking 2026 completo de agentes (33 repositorios) en un único archivo Markdown
 * determinista, estructurado y optimizado para lectura humana y de modelos de IA.
 *
 * Lee:
 *   - data/agents.json
 *   - research/index.json (para citas de evidencia documental y notas de verificación)
 *
 * Escribe:
 *   - ranking-2026-completo.md
 *
 * Uso:
 *   node scripts/export-ranking-md.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const payload = JSON.parse(readFileSync(join(root, 'data', 'agents.json'), 'utf8'))
const researchIndex = JSON.parse(readFileSync(join(root, 'research', 'index.json'), 'utf8'))
const outPath = join(root, 'ranking-2026-completo.md')

const researchBySlug = new Map((researchIndex.projects || []).map(p => [p.slug, p]))
const agents = [...(payload.groups?.ready || [])].sort(
  (a, b) => (a.rank ?? 999) - (b.rank ?? 999) || b.total - a.total || b.agency - a.agency
)

const meta = payload.meta || {}
const counts = payload.counts || {}
const dims = meta.dimensions || []
const pillars = meta.pillars || []
const tiers = meta.tiers || []

function cleanLine(v) {
  if (v === null || v === undefined) return '—'
  const s = String(v).replace(/\r?\n+/g, ' ').replace(/\s+/g, ' ').trim()
  return s || '—'
}

function cell(v) {
  const s = cleanLine(v)
  return s.replace(/\|/g, '\\|')
}

function num(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return '—'
  return new Intl.NumberFormat('en-US').format(Number(n))
}

function fixed2(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return '—'
  return Number(n).toFixed(2)
}

function padRank(r) {
  return String(r).padStart(2, '0')
}

function listVal(arr, sep = ', ') {
  if (!Array.isArray(arr) || !arr.length) return '—'
  return arr.map(x => cleanLine(x)).join(sep)
}

const tierCounts = {}
for (const t of tiers) {
  const n = agents.filter(a => a.tier === t.name).length
  if (n > 0) tierCounts[t.name] = n
}

const dataDate = String(payload.generated_iso || payload.generated_at || '').slice(0, 10)
const lines = []
const push = (...items) => lines.push(...items)

// YAML Frontmatter
push(
  '---',
  `title: "Radar de Agentes IA — Ranking 2026 Completo (${agents.length} repositorios)"`,
  `generated_at: "${cleanLine(payload.generated_iso || payload.generated_at)}"`,
  `data_date: "${dataDate}"`,
  `live_url: "https://radar-agentes.72.60.159.20.sslip.io/"`,
  `source_repo: "https://github.com/Hyugomon/radar-agentes"`,
  'counts:',
  `  total: ${agents.length}`,
  `  open_source_osi: ${counts.open ?? agents.filter(a => (a.licenseType || 'Open source') === 'Open source').length}`,
  `  source_available: ${counts.sourceAvailable ?? agents.filter(a => a.licenseType && a.licenseType !== 'Open source').length}`,
  `  personal: ${counts.personal ?? agents.filter(a => a.category === 'personal').length}`,
  `  teams: ${counts.teams ?? agents.filter(a => a.category === 'teams').length}`,
  `  general: ${counts.general ?? agents.filter(a => a.category === 'general').length}`,
  '  by_tier:',
  ...Object.entries(tierCounts).map(([t, c]) => `    ${t}: ${c}`),
  `benchmark_reference: "${cleanLine(meta.reference?.name || 'Grok Bot')} (${cleanLine(meta.reference?.maker || 'xAI')}, ${meta.reference?.score ?? 100}/100, Tier SS, cerrado — no compite)"`,
  'scoring_formula: "Grok Score = capacidad*0.15 + autonomia*0.15 + computadora*0.15 + memoria*0.10 + rutinas*0.10 + equipo*0.10 + confianza*0.10 + producto*0.15"',
  'tiebreaker: "Grok Score DESC, ADN DESC, full_name ASC"',
  '---',
  '',
  `# Radar de Agentes IA — Ranking 2026 Completo (${agents.length} repositorios)`,
  '',
  '> **Guía rápida para lectores y modelos de IA:** Este documento consolida en un solo archivo el catálogo completo del Ranking 2026 generado determinísticamente desde `data/agents.json` y `research/index.json` (fecha de corte: `' + dataDate + '`).',
  '> - **`Grok Score` (0–100):** Suma ponderada exacta de 8 dimensiones comparadas contra el listón conceptual cerrado (**Grok Bot = 100/100**).',
  '> - **`ADN Grok Bot` (0–100):** Suma de pesos de 8 pilares arquitectónicos binarios; cada pilar se marca `✅` solo con cita literal verificada en documentación oficial o notas de release (ante la duda, `❌`).',
  '> - **`Licencia` / `Tipo de licencia`:** De los `' + agents.length + '` repositorios, `' + (counts.open ?? 32) + '` son **Open source (OSI)** y `' + (counts.sourceAvailable ?? 1) + '` es **Source-available con aviso negativo explícito** (`nightly-labs/openbot`, licencia `PolyForm-Noncommercial-1.0.0`: gratuito para uso personal/no comercial y de pago para uso laboral o business).',
  ''
)

// Sección 1 · Metodología, Rúbrica y Reglas
push(
  '## 1. Metodología, Rúbrica y Reglas del Ranking 2026',
  '',
  '### 1.1 El listón (referencia conceptual fuera de ranking)',
  '',
  `- **Nombre:** ${cleanLine(meta.reference?.name)}`,
  `- **Creador:** ${cleanLine(meta.reference?.maker)}`,
  `- **Puntuación de referencia:** ${meta.reference?.score ?? 100}/100 (Tier SS)`,
  `- **Cerrado (no compite):** ${meta.reference?.closedSource ? 'Sí' : 'No'}`,
  `- **Documentación oficial:** ${cleanLine(meta.reference?.url)}`,
  `- **Definición:** ${cleanLine(meta.reference?.note)}`,
  '',
  '### 1.2 Reglas de inclusión, exclusión y excepciones',
  '',
  `- **Qué entra:** ${cleanLine(meta.included)}`,
  `- **Regla de ordenación:** ${cleanLine(meta.ranking_rule)}`,
  `- **Excluidos explícitos (frameworks, SDKs y runtimes no evaluados como agentes finales):** ${listVal(meta.excluded)}`,
  '',
  '**Límites declarados:**',
  ''
)
for (const l of meta.limits || []) {
  push(`- ${cleanLine(l)}`)
}
push('')

push(
  '### 1.3 Las 8 dimensiones del Grok Score (total 100%)',
  '',
  '| Clave | Dimensión | Peso | Definición |',
  '|---|---|---:|---|'
)
for (const d of dims) {
  push(`| \`${cell(d.key)}\` | **${cell(d.label)}** | ${Math.round(Number(d.weight || 0) * 100)}% | ${cell(d.hint)} |`)
}
push('')

push(
  `### 1.4 Los 8 pilares del ADN Grok Bot (máximo ${meta.agency_max ?? 100} puntos)`,
  '',
  'Regla metodológica: *Se marcan solo con evidencia documental literal; ante la duda, falso (`❌`). El ADN desempata entre repos con igual Grok Score.*',
  '',
  '| Clave | Pilar | Peso ADN | Criterio |',
  '|---|---|---:|---|'
)
for (const p of pillars) {
  push(`| \`${cell(p.key)}\` | **${cell(p.label)}** | ${p.weight} | ${cell(p.hint)} |`)
}
push('')

push(
  '### 1.5 Escalera de Tiers, Calibración 2026 y Generaciones',
  '',
  '| Tier | Piso Grok Score | Calibración 2026 |',
  '|---|---:|---|'
)
const calByBand = meta.calibration || []
for (const t of tiers) {
  const cal = calByBand.find(c => {
    const [lo, hi] = String(c.band || '').split('-').map(Number)
    return !Number.isNaN(lo) && Number(t.floor) >= lo && (Number.isNaN(hi) || Number(t.floor) <= hi)
  }) || calByBand.find(c => t.name === 'SS' && String(c.band).startsWith('92'))
  push(`| **${cell(t.name)}** | ≥ ${t.floor} | ${cal ? `**${cell(cal.verdict)}** — ${cell(cal.text)}` : '—'} |`)
}
push(
  '',
  '**Generaciones según puntuación ADN:**',
  ''
)
for (const g of meta.generations || []) {
  push(`- ${cleanLine(g.emoji)} **${cleanLine(g.label)}** (\`key: ${cleanLine(g.key)}\`, ADN ≥ ${g.min}): ${cleanLine(g.hint)}`)
}
push('')

// Sección 2 · Resumen Estadístico y Tablas Maestras
const maxScore = agents[0]?.total ?? 0
const minScore = agents[agents.length - 1]?.total ?? 0
const avgScore = agents.length ? (agents.reduce((s, a) => s + Number(a.total || 0), 0) / agents.length) : 0
const avgAgency = agents.length ? (agents.reduce((s, a) => s + Number(a.agency || 0), 0) / agents.length) : 0
const fullAdnCount = agents.filter(a => Number(a.agency) === Number(a.agency_max || 100)).length

push(
  `## 2. Resumen Estadístico y Tablas Maestras (${agents.length} repositorios)`,
  '',
  '### 2.1 Distribución global',
  '',
  `- **Total de repositorios en el ranking:** ${agents.length}`,
  `- **Por tipo de licencia:** ${counts.open ?? 0} Open source (OSI) · ${counts.sourceAvailable ?? 0} Source-available con aviso negativo`,
  `- **Por categoría:** ${counts.teams ?? 0} Equipos (\`teams\`) · ${counts.personal ?? 0} Bots personales (\`personal\`) · ${counts.general ?? 0} Agentes generales (\`general\`)`,
  `- **Por Tier:** ${Object.entries(tierCounts).map(([t, c]) => `${t}: ${c}`).join(' · ')}`,
  `- **Rango de Grok Score:** ${fixed2(minScore)} – ${fixed2(maxScore)} (promedio: ${fixed2(avgScore)})`,
  `- **ADN Grok Bot:** promedio ${avgAgency.toFixed(1)}/100 · ${fullAdnCount} repos con ADN completo (100/100, 8/8 pilares)`,
  '',
  '### 2.2 Tabla Maestra del Ranking (#1 a #' + agents.length + ')',
  '',
  '| # | Tier | Repositorio | Categoría | Grok Score | ADN | Licencia | Tipo | Uso / Precio | Setup | Madurez | Estrellas | Forks | Issues | Última release | Fecha release | Estado | Próximo tier |',
  '|---:|:---:|---|---|---:|---:|---|---|---|---|---|---:|---:|---:|---|---|---|---:|'
)

for (const a of agents) {
  const nextCell = a.next_tier ? `+${fixed2(a.delta_next)} → ${a.next_tier}` : '—'
  const tipoBadge = a.licenseType && a.licenseType !== 'Open source' ? `⚠️ ${cell(a.licenseType)}` : cell(a.licenseType || 'Open source')
  push(
    `| ${a.rank} | **${cell(a.tier)}** | **${cell(a.full_name)}** | ${cell(a.catLabel)} | **${fixed2(a.total)}** | ${Math.round(a.agency)} | ${cell(a.license)} | ${tipoBadge} | ${cell(a.priceLabel)} | ${cell(a.setupLabel)} | ${cell(a.maturityLabel)} | ${num(a.stars)} | ${num(a.forks)} | ${num(a.open_issues)} | ${cell(a.last_release_tag)} | ${cell(a.last_release)} | ${cell(a.release_status)} | ${cell(nextCell)} |`
  )
}
push('')

push(
  '### 2.3 Matriz Comparativa de Dimensiones (0–100) y Pilares ADN',
  '',
  '| # | Repositorio | Total | Cap | Aut | Comp | Mem | Rut | Eq | Conf | Prod | ADN | Id | PC | Mem | Rut | Apps | Coord | Aprob | 24/7 |',
  '|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|'
)

for (const a of agents) {
  const d = a.dimensions || {}
  const p = a.pillars || {}
  const mark = k => (p[k] ? '✓' : '✕')
  push(
    `| ${a.rank} | **${cell(a.full_name)}** | **${fixed2(a.total)}** | ${d.capacidad ?? '—'} | ${d.autonomia ?? '—'} | ${d.computadora ?? '—'} | ${d.memoria ?? '—'} | ${d.rutinas ?? '—'} | ${d.equipo ?? '—'} | ${d.confianza ?? '—'} | ${d.producto ?? '—'} | **${Math.round(a.agency)}** | ${mark('identidad')} | ${mark('computadora')} | ${mark('memoria')} | ${mark('rutinas')} | ${mark('apps')} | ${mark('coordinacion')} | ${mark('aprobaciones')} | ${mark('desatendido')} |`
  )
}
push('')

// Sección 3 · Fichas Detalladas Completas
push(
  `## 3. Fichas Detalladas Completas (#1 al #${agents.length})`,
  ''
)

for (const a of agents) {
  const resItem = researchBySlug.get(a.slug) || {}
  const evidence = resItem.evidence || {}
  const verificationNote = resItem.verificationNote || ''
  const nextDesc = a.next_tier ? `+${fixed2(a.delta_next)} puntos para Tier ${a.next_tier}` : 'Nivel máximo alcanzado'

  push(`### #${padRank(a.rank)} · ${cleanLine(a.full_name)} (Tier ${cleanLine(a.tier)} · ${fixed2(a.total)}/100 · ADN ${Math.round(a.agency)}/${a.agency_max ?? 100})`)
  push('')

  if (a.licenseWarning || (a.licenseType && a.licenseType !== 'Open source')) {
    push(`> **⚠️ AVISO NEGATIVO — LICENCIA Y USO COMERCIAL (${cleanLine(a.licenseType)} · ${cleanLine(a.license)}):** ${cleanLine(a.licenseWarning || a.priceNote)}`)
    push('')
  }

  push('#### Metadatos clave')
  push('')
  push(`- **Slug:** \`${cleanLine(a.slug)}\``)
  push(`- **Ranking:** #${a.rank} de ${agents.length}`)
  push(`- **Categoría:** ${cleanLine(a.catLabel)} (\`${cleanLine(a.category)}\`)`)
  push(`- **Generación:** ${cleanLine(a.generation)}`)
  push(`- **Maker:** ${cleanLine(a.maker)}`)
  push(`- **Lenguaje principal:** ${cleanLine(a.language)}`)
  push(`- **Repositorio GitHub:** ${cleanLine(a.repo)}`)
  push(`- **Web oficial:** ${cleanLine(a.website)}`)
  push(`- **Dossier en GitHub:** ${cleanLine(a.researchUrl)}`)
  push(`- **Licencia:** \`${cleanLine(a.license)}\` (**Tipo:** ${cleanLine(a.licenseType || 'Open source')})`)
  push(`- **Modelo de precio:** \`${cleanLine(a.pricing)}\` · **Uso / Precio:** ${cleanLine(a.priceLabel)}`)
  push(`- **Detalle de uso (personal vs. business / costos):** ${cleanLine(a.priceNote)}`)
  push(`- **Dificultad de setup:** ${cleanLine(a.setupLabel)} (\`${cleanLine(a.setup)}\`)`)
  push(`- **Madurez:** ${cleanLine(a.maturityLabel)} (\`${cleanLine(a.maturity)}\`)`)
  push(`- **Plataformas:** ${listVal(a.platforms, ' · ')}`)
  push(`- **Canales:** ${listVal(a.channels, ' · ')}`)
  push(`- **Modelos compatibles:** ${cleanLine(a.models)}`)
  push(`- **Estadísticas GitHub:** ${num(a.stars)} estrellas · ${num(a.forks)} forks · ${num(a.open_issues)} issues abiertos · creado \`${cleanLine(a.created_day)}\` · último push \`${cleanLine(a.pushed_at)}\``)
  push(`- **Topics GitHub:** ${listVal(a.topics, ', ')}`)
  push(`- **Revisión editorial:** fecha \`${cleanLine(a.judged_day)}\` · confianza **${a.confidence ?? '—'}/100**`)
  push('')

  push('#### Descripción, Veredicto y Comparación con Grok Bot')
  push('')
  push(`- **Tagline:** ${cleanLine(a.tagline)}`)
  push(`- **Resumen:** ${cleanLine(a.summary)}`)
  push(`- **Frente a Grok Bot:** ${cleanLine(a.comparison)}`)
  if (verificationNote) {
    push(`- **Nota de verificación:** ${cleanLine(verificationNote)}`)
  }
  push('')

  push('#### Desglose de Puntuación (8 Dimensiones)')
  push('')
  push('| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |')
  push('|---|---|---:|---:|---:|')
  for (const d of dims) {
    const val = Number(a.dimensions?.[d.key] ?? 0)
    const contrib = val * Number(d.weight || 0)
    push(`| **${cell(d.label)}** | \`${cell(d.key)}\` | ${val} | ${Math.round(Number(d.weight || 0) * 100)}% | ${contrib.toFixed(2)} |`)
  }
  push(`| **Grok Score Total** | ` + '`total`' + ` | **${fixed2(a.total)}** | **100%** | **Tier ${cell(a.tier)}** (${cell(nextDesc)}) |`)
  push('')

  push(`#### ADN Grok Bot (${Math.round(a.agency)}/${a.agency_max ?? 100}) y Evidencia Documental Verificada`)
  push('')
  for (const p of pillars) {
    const on = !!a.pillars?.[p.key]
    const evList = Array.isArray(evidence[p.key]) ? evidence[p.key] : []
    push(`- ${on ? '✅' : '❌'} **${cleanLine(p.label)}** (\`${cleanLine(p.key)}\`, peso ${p.weight}):`)
    if (evList.length) {
      for (const e of evList) {
        push(`  - “${cleanLine(e.text)}” — ${cleanLine(e.source)}`)
      }
    } else {
      push('  - Sin evidencia documental directa en las fuentes revisadas.')
    }
  }
  push('')

  push('#### Fortalezas')
  push('')
  if (Array.isArray(a.strengths) && a.strengths.length) {
    for (const s of a.strengths) push(`- ${cleanLine(s)}`)
  } else {
    push('- —')
  }
  push('')

  push('#### Carencias y Riesgos')
  push('')
  if (Array.isArray(a.weaknesses) && a.weaknesses.length) {
    for (const w of a.weaknesses) push(`- ${cleanLine(w)}`)
  } else {
    push('- —')
  }
  push('')

  push('#### Última Release Revisada y Actividad Reciente')
  push('')
  const tagText = a.last_release_tag
    ? (a.last_release_url ? `[${cleanLine(a.last_release_tag)}](${cleanLine(a.last_release_url)})` : cleanLine(a.last_release_tag))
    : '—'
  const relDays = a.last_release_days !== null && a.last_release_days !== undefined ? `${a.last_release_days} días` : '—'
  push(`- **Último tag:** ${tagText} · **Fecha:** ${cleanLine(a.last_release)} (hace ${relDays})`)
  push(`- **Estado:** ${cleanLine(a.release_status)} · **Releases en 90 días:** ${a.releases_90 ?? '—'} · **Fuente:** \`${cleanLine(a.release_source)}\` · **Revisado:** \`${cleanLine(a.release_checked_at)}\``)
  if (a.release_highlight) push(`- **Qué trae:** ${cleanLine(a.release_highlight)}`)
  if (a.release_impact) push(`- **Impacto en la ficha:** ${cleanLine(a.release_impact)}`)
  if (a.release_note) push(`- **Extracto de notas de release:** ${cleanLine(a.release_note)}`)
  if (Array.isArray(a.releases_recent) && a.releases_recent.length) {
    push('- **Historial reciente de releases:**')
    for (const r of a.releases_recent) {
      const preLabel = r.pre ? ' _(pre-release)_' : ''
      const rUrl = r.url ? ` — ${cleanLine(r.url)}` : ''
      push(`  - \`${cleanLine(r.tag)}\` (${cleanLine(r.date)})${preLabel}${rUrl}`)
    }
  }
  push('')

  push('#### Fuentes Oficiales Consultadas')
  push('')
  if (Array.isArray(a.sources) && a.sources.length) {
    for (const s of a.sources) {
      const acc = s.accessedAt ? ` · consultado ${cleanLine(s.accessedAt)}` : ''
      push(`- [${cleanLine(s.label)}](${cleanLine(s.url)})${acc}`)
    }
  } else {
    push('- —')
  }
  push('')
  push('---')
  push('')
}

// Sección 4 · Índices Rápidos para Consulta
push('## 4. Índices Rápidos para Consulta', '')

push('### 4.1 Agrupación por Tier', '')
for (const t of tiers) {
  const group = agents.filter(a => a.tier === t.name)
  if (!group.length) continue
  push(`- **Tier ${cleanLine(t.name)} (≥ ${t.floor} pts · ${group.length} repos):**`)
  for (const a of group) {
    const warn = a.licenseType && a.licenseType !== 'Open source' ? ` · ⚠️ ${cleanLine(a.licenseType)} (${cleanLine(a.priceLabel)})` : ''
    push(`  - #${a.rank} **${cleanLine(a.full_name)}** — ${fixed2(a.total)} pts · ADN ${Math.round(a.agency)}${warn}`)
  }
}
push('')

push('### 4.2 Agrupación por Categoría', '')
const cats = [
  { key: 'teams', label: 'Equipos (`teams`)' },
  { key: 'personal', label: 'Bots personales (`personal`)' },
  { key: 'general', label: 'Agentes generales (`general`)' }
]
for (const c of cats) {
  const group = agents.filter(a => a.category === c.key)
  push(`- **${c.label} (${group.length} repos):**`)
  for (const a of group) {
    push(`  - #${a.rank} **${cleanLine(a.full_name)}** (${cleanLine(a.tier)}, ${fixed2(a.total)} pts, ADN ${Math.round(a.agency)})`)
  }
}
push('')

const fullAdn = agents.filter(a => Number(a.agency) === Number(a.agency_max || 100))
push(`### 4.3 Repositorios con ADN Grok Bot completo (${fullAdn.length} repos con 100/100 · 8/8 pilares)`, '')
for (const a of fullAdn) {
  push(`- #${a.rank} **${cleanLine(a.full_name)}** — ${fixed2(a.total)} pts (Tier ${cleanLine(a.tier)}, \`${cleanLine(a.license)}\`)`)
}
push('')

const withLicenseWarning = agents.filter(a => a.licenseWarning || (a.licenseType && a.licenseType !== 'Open source'))
push(`### 4.4 Repositorios con aviso negativo de licencia / uso comercial (${withLicenseWarning.length} repos)`, '')
for (const a of withLicenseWarning) {
  push(`- #${a.rank} **${cleanLine(a.full_name)}** — ${fixed2(a.total)} pts (Tier ${cleanLine(a.tier)}) · Licencia \`${cleanLine(a.license)}\` (${cleanLine(a.licenseType)}) · **${cleanLine(a.priceLabel)}**: ${cleanLine(a.licenseWarning || a.priceNote)}`)
}
push('')

const output = lines.join('\n')
writeFileSync(outPath, output, 'utf8')
console.log(`OK ${outPath} (${lines.length} líneas, ${Buffer.byteLength(output, 'utf8')} bytes, ${agents.length} repos)`)
