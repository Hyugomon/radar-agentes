/**
 * Recopila TODAS las versiones publicadas por cada uno de los 33 repositorios del Ranking 2026
 * desde la última revisión (2026-11-23) hasta hoy (2026-12-10).
 *
 * Guarda por cada repositorio en research/<slug>/:
 *   - versions-2026-11-23-to-2026-12-10.json
 *   - versions-2026-11-23-to-2026-12-10.md
 *   - releases.json (completo, sin recortar)
 *
 * Y el resumen global:
 *   - research/versions-audit-2026-12-10.md
 *
 * Uso: RADAR_DATE=2026-12-10 node scripts/collect-agent-versions.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const researchRoot = join(root, 'research')
const TO_DATE = process.env.RADAR_DATE || '2026-12-10'
const FROM_DATE = '2026-11-23'
const UA = 'radar-agentes-version-collector'

const apiHeaders = {
  'User-Agent': UA,
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
}

function loadBaselineAgents() {
  try {
    const raw = execSync('git show HEAD:data/agents.json', {
      cwd: root,
      encoding: 'utf8',
      maxBuffer: 30 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore']
    })
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed?.groups?.ready)) {
      return new Map(parsed.groups.ready.map(a => [a.slug, a]))
    }
  } catch {
    // Fallback al archivo local si aún no hay cambios o no existe HEAD
  }
  const local = JSON.parse(readFileSync(join(root, 'data', 'agents.json'), 'utf8'))
  return new Map((local.groups?.ready || []).map(a => [a.slug, a]))
}

function decode(s) {
  return String(s || '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
}

function cleanNote(raw, isHtml = false) {
  let s = String(raw || '')
  if (isHtml) {
    s = decode(s)
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  }
  s = s
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  // Si empieza con tabla enorme de descargas (p. ej. DS-Bot o Hermes), extrae desde el changelog real
  const shaMatch = s.match(/SHA256SUMS(?:\.txt)?[^A-Za-z0-9\u4e00-\u9fff]*(?:\s*\/\s*[^\s]+)?\s*/i)
  if (/^##?\s*Download/i.test(s) && shaMatch) {
    const tail = s.slice(shaMatch.index + shaMatch[0].length).trim()
    if (tail.length > 20) s = tail
  }
  const dsNotesIdx = s.search(/(?:紧急修复|Added\s+[A-Z]|What's Changed|Changes since|Release Notes|## Highlights)/)
  if (/^(?:#?\s*Hermes Agent|Download\s*\/\s*下载)/i.test(s) && dsNotesIdx > 0 && dsNotesIdx < 1600) {
    s = s.slice(dsNotesIdx).trim()
  }
  return s
}

function summarize(body) {
  const s = cleanNote(body, false)
  if (!s) return 'Sin notas de release.'
  return s.length > 235 ? `${s.slice(0, 232).trim()}...` : s
}

function parseAtom(xml) {
  const out = []
  for (const block of String(xml).split(/<entry>/i).slice(1)) {
    const title = decode((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim()
    const updated = (block.match(/<updated>([\s\S]*?)<\/updated>/i) || [])[1] || ''
    const link = decode((block.match(/<link[^>]*href="([^"]+)"/i) || [])[1] || '')
    const rawContent = (block.match(/<content[^>]*>([\s\S]*?)<\/content>/i) || [])[1] || ''
    let tag = ''
    const tagMatch = link.match(/\/releases\/tag\/([^/?#]+)/) || link.match(/\/tags\/([^/?#]+)/)
    if (tagMatch) {
      try { tag = decodeURIComponent(tagMatch[1]) } catch { tag = tagMatch[1] }
    }
    if (!tag) tag = title
    const date = updated.slice(0, 10)
    if (!tag && !date) continue
    const body = cleanNote(rawContent, true).slice(0, 2500)
    out.push({
      tag,
      title: title || tag,
      date,
      pre: /(alpha|beta|rc|canary|preview|nightly|test|dev|snapshot)/i.test(`${tag} ${title}`),
      url: link,
      summary: summarize(body),
      body
    })
  }
  return out
}

async function fetchApiReleases(canonicalRepo, prevTag, prevDate) {
  const collected = []
  for (let page = 1; page <= 2; page++) {
    const res = await fetch(`https://api.github.com/repos/${canonicalRepo}/releases?per_page=100&page=${page}`, {
      headers: apiHeaders
    })
    if (!res.ok) {
      return { ok: false, status: res.status, entries: collected }
    }
    const arr = await res.json()
    if (!Array.isArray(arr) || !arr.length) break
    for (const x of arr) {
      const tag = x.tag_name || x.name || ''
      const title = x.name || tag
      const date = String(x.published_at || x.created_at || '').slice(0, 10)
      const body = cleanNote(x.body || '', false).slice(0, 2500)
      collected.push({
        tag,
        title,
        date,
        pre: !!x.prerelease || /(alpha|beta|rc|canary|preview|nightly|test|dev|snapshot)/i.test(`${tag} ${title}`),
        url: x.html_url || `https://github.com/${canonicalRepo}/releases/tag/${encodeURIComponent(tag)}`,
        summary: summarize(body),
        body
      })
    }
    const foundPrev = prevTag && collected.some(e => e.tag === prevTag)
    const lastDate = collected[collected.length - 1]?.date || ''
    if (foundPrev || arr.length < 100 || (lastDate && lastDate < prevDate)) break
  }
  return { ok: true, status: 200, entries: collected }
}

const baselineMap = loadBaselineAgents()
const index = JSON.parse(readFileSync(join(researchRoot, 'index.json'), 'utf8'))

const auditRows = []
let totalNewVersions = 0

for (const p of index.projects) {
  const base = baselineMap.get(p.slug) || p
  const prevTag = base.last_release_tag || p.last_release_tag || ''
  const prevDate = base.last_release || p.last_release || FROM_DATE

  const m = String(p.repo || '').match(/github\.com\/([^/]+)\/([^/#?]+)/i)
  if (!m) continue
  let repo = `${m[1]}/${m[2].replace(/\.git$/, '')}`

  const atomRes = await fetch(`https://github.com/${repo}/releases.atom`, { headers: { 'User-Agent': UA } })
  const atomXml = atomRes.ok ? await atomRes.text() : ''
  const rm = String(atomRes.url || '').match(/github\.com\/([^/]+)\/([^/#?]+)\/releases\.atom/i)
  if (rm) repo = `${rm[1]}/${rm[2]}`
  const atomEntries = atomRes.ok ? parseAtom(atomXml) : []

  const prevInAtom = prevTag ? atomEntries.findIndex(e => e.tag === prevTag) : -1
  const nonRollingAtomDates = atomEntries.map(e => e.date).filter(Boolean)
  const oldestAtomDate = nonRollingAtomDates.length ? nonRollingAtomDates[nonRollingAtomDates.length - 1] : ''
  const needsApiPagination = prevInAtom === -1 && atomEntries.length >= 10 && (!oldestAtomDate || oldestAtomDate >= prevDate)

  let entries = atomEntries
  let sourceLabel = 'releases.atom'

  if (needsApiPagination) {
    const api = await fetchApiReleases(repo, prevTag, prevDate)
    if (api.ok && api.entries.length) {
      sourceLabel = 'releases.atom+api'
      const seen = new Set(api.entries.map(e => e.tag))
      const extras = atomEntries.filter(e => !seen.has(e.tag) && e.date >= prevDate)
      entries = [...extras, ...api.entries]
    } else {
      console.warn(`  ! Fallback Atom para ${p.slug} (API status ${api.status})`)
    }
  }

  const prevIdx = prevTag ? entries.findIndex(e => e.tag === prevTag) : -1
  let newVersions = prevIdx >= 0
    ? entries.slice(0, prevIdx)
    : entries.filter(e => e.date > prevDate || (e.date === prevDate && e.tag !== prevTag))

  // Excluye tags rolling antiguos (p. ej. apk 'android' actualizado de fecha previa)
  newVersions = newVersions.filter(e => !e.date || e.date >= prevDate || prevIdx === -1)

  const latest = newVersions[0] || entries[0] || null
  const slugDir = join(researchRoot, p.slug)
  mkdirSync(slugDir, { recursive: true })

  // Guardar releases.json completo
  writeFileSync(join(slugDir, 'releases.json'), JSON.stringify({
    repo,
    source: sourceLabel,
    checked_at: TO_DATE,
    entries: entries.map(e => ({
      tag: e.tag,
      title: e.title,
      date: e.date,
      pre: !!e.pre,
      url: e.url,
      note: e.body.slice(0, 900)
    }))
  }, null, 2) + '\n', 'utf8')

  const repoUrl = `https://github.com/${repo}`
  const jsonPayload = {
    slug: p.slug,
    full_name: p.full_name,
    repo: repoUrl,
    from_date: FROM_DATE,
    to_date: TO_DATE,
    baseline_tag: prevTag || null,
    baseline_date: prevDate || null,
    latest_tag: latest?.tag || prevTag || null,
    latest_date: latest?.date || prevDate || null,
    count: newVersions.length,
    source: sourceLabel,
    versions: newVersions
  }

  writeFileSync(join(slugDir, `versions-${FROM_DATE}-to-${TO_DATE}.json`), JSON.stringify(jsonPayload, null, 2) + '\n', 'utf8')

  const mdLines = [
    `# ${p.full_name} — Historial de versiones (${FROM_DATE} → ${TO_DATE})`,
    '',
    `- **Slug:** \`${p.slug}\``,
    `- **Repositorio:** ${repoUrl}`,
    `- **Última versión revisada previamente:** \`${prevTag || '—'}\` (${prevDate || '—'})`,
    `- **Última versión detectada hoy (${TO_DATE}):** \`${latest?.tag || prevTag || '—'}\` (${latest?.date || prevDate || '—'})`,
    `- **Nuevas versiones publicadas desde ${FROM_DATE}:** ${newVersions.length}`,
    `- **Fuente:** \`${sourceLabel}\``,
    ''
  ]

  if (newVersions.length) {
    mdLines.push(`## Versiones publicadas (${newVersions.length})`, '')
    for (const v of newVersions) {
      mdLines.push(`### \`${v.tag}\` (${v.date}${v.pre ? ' · pre-release' : ''})`)
      mdLines.push('')
      mdLines.push(`- **Enlace:** ${v.url}`)
      mdLines.push(`- **Resumen:** ${v.summary}`)
      mdLines.push(`- **Notas:** ${v.body || 'Sin notas detalladas.'}`)
      mdLines.push('')
    }
  } else {
    mdLines.push(
      '## Estado en el periodo',
      '',
      `No se publicaron nuevas releases entre \`${FROM_DATE}\` y \`${TO_DATE}\` (última verificada: \`${prevTag || '—'}\` del \`${prevDate || '—'}\`).`,
      ''
    )
  }

  writeFileSync(join(slugDir, `versions-${FROM_DATE}-to-${TO_DATE}.md`), mdLines.join('\n'), 'utf8')

  totalNewVersions += newVersions.length
  auditRows.push({
    slug: p.slug,
    full_name: repo,
    prevTag,
    prevDate,
    latestTag: latest?.tag || prevTag || '—',
    latestDate: latest?.date || prevDate || '—',
    count: newVersions.length,
    sourceLabel
  })
  console.log(`${p.slug.padEnd(32)} | ${prevTag.padEnd(28)} -> ${String(latest?.tag || prevTag).padEnd(28)} | +${String(newVersions.length).padStart(2)} (${sourceLabel})`)
  await new Promise(r => setTimeout(r, 120))
}

const auditMd = [
  `# Auditoría de versiones Ranking 2026 (${FROM_DATE} → ${TO_DATE})`,
  '',
  `- **Repositorios auditados:** ${auditRows.length}`,
  `- **Repos con nuevas versiones:** ${auditRows.filter(r => r.count > 0).length}`,
  `- **Repos sin nuevas releases:** ${auditRows.filter(r => r.count === 0).length}`,
  `- **Total de versiones individuales registradas:** ${totalNewVersions}`,
  '',
  '| # | Slug | Repositorio | Base previa | Última hoy | Nuevas | Fuente | Detalle |',
  '|---:|---|---|---|---|---:|---|---|',
  ...auditRows.map((r, i) => `| ${i + 1} | \`${r.slug}\` | \`${r.full_name}\` | \`${r.prevTag || '—'}\` (${r.prevDate}) | \`${r.latestTag}\` (${r.latestDate}) | ${r.count} | ${r.sourceLabel} | [versions](./${r.slug}/versions-${FROM_DATE}-to-${TO_DATE}.md) |`),
  ''
].join('\n')

writeFileSync(join(researchRoot, `versions-audit-${TO_DATE}.md`), auditMd, 'utf8')
console.log(`\nOK ${auditRows.length} repos · ${totalNewVersions} versiones guardadas -> research/versions-audit-${TO_DATE}.md`)
