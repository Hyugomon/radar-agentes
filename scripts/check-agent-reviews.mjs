import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DIMENSIONS, RUBRIC, coverageFor, scoredDimensions, totalFor } from './agent-review.mjs'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const json = path => JSON.parse(read(path))
const { projects } = json('research/index.json')
const overrides = json('research/overrides.json')
const { groups: { ready }, meta, counts } = json('data/agents.json')
const server = process.argv.find(arg => arg.startsWith('--url='))?.slice(6)

async function request(path) {
  const response = await fetch(new URL(path, server))
  assert.equal(response.status, 200, path)
  return response
}

assert.equal(ready.length, projects.length)
assert.equal(new Set(ready.map(p => p.slug)).size, ready.length)
assert.equal(ready.length, counts.ready)
assert.deepEqual(meta.dimensions, DIMENSIONS)
assert.equal(DIMENSIONS.reduce((sum, d) => sum + Math.round(100 * d.weight), 0), 100)
assert.deepEqual(meta.rubric, RUBRIC)
const list = server && (await (await request('/api/agents')).json()).groups.ready
if (server) assert.deepEqual(list.map(p => p.slug), ready.map(p => p.slug))
let codeLinks = 0

for (const [i, p] of ready.entries()) {
  const { slug, review, dimensions } = p
  const project = projects[i]
  const folder = 'research/' + slug
  const dossier = read(folder + '/dossier.md')
  assert.equal(project.slug, slug)
  assert.equal(p.rank, i + 1, slug)
  assert.deepEqual(dimensions, scoredDimensions(project, overrides[slug]), slug)
  assert.deepEqual(review, project.review, slug)
  assert.deepEqual(review, overrides[slug].review, slug)
  assert.equal(p.confidence, coverageFor(review), slug)
  assert.equal(p.total, totalFor(dimensions), slug)
  assert.equal(p.total, project.total, slug)
  assert.equal(p.agency, meta.pillars.reduce((sum, d) => sum + (p.pillars[d.key] ? d.weight : 0), 0), slug)
  assert.equal(p.tier, meta.tiers.find(t => p.total >= t.floor).name, slug)
  assert.ok(!i || ready[i - 1].total >= p.total, slug)
  assert.equal(p.judged_day, review.day, slug)
  assert.match(review.sha, /^[a-f0-9]{40}$/)
  assert.ok(dossier.includes(review.sha), slug)
  const urls = new Set(p.sources.map(s => s.url))
  assert.equal(urls.size, p.sources.length, slug)
  assert.deepEqual(p.sources, json(folder + '/sources.json'), slug)
  for (const source of p.sources.filter(s => s.kind === 'code')) {
    assert.ok(source.url.startsWith(p.repo + '/blob/' + review.sha + '/'), source.url)
    assert.match(source.url, /#L[1-9]\d*$/)
    codeLinks++
  }
  for (const { key } of meta.pillars) {
    const evidence = project.evidence[key] || []
    assert.equal(evidence.length > 0, p.pillars[key], slug + ' ' + key)
    for (const item of evidence) assert.ok(item.text && urls.has(item.source), slug + ' ' + key)
  }
  for (const { key } of RUBRIC) {
    const f = review.findings[key]
    assert.ok(f.text && f.url.startsWith(p.repo + '/blob/' + review.sha + '/'), slug + ' ' + key)
    assert.ok(f.url.endsWith('#L' + f.line) && urls.has(f.url) && dossier.includes(f.url), f.url)
    assert.ok(Number.isFinite(review.previous.dimensions[key]), slug + ' ' + key)
  }
  for (const report of review.reports) {
    assert.ok(urls.has(report.url) && report.note && dossier.includes(report.url), report.url)
  }
  const releases = json(folder + '/releases.json')
  assert.equal(releases.checked_at, p.release_checked_at, slug)
  if (p.last_release_tag) {
    assert.ok(releases.entries.some(v => v.tag === p.last_release_tag && v.date === p.last_release), slug)
  } else assert.equal(p.last_release, null, slug)
  if (review.stable) assert.equal(review.stable.pre, false, slug)
  const history = p.versions_since_last_review
  assert.equal(history.count, history.versions.length, slug)
  assert.equal(history.to_date, review.day, slug)
  assert.ok(history.versions.every(v => v.date > history.from_date && v.date <= history.to_date), slug)
  if (server) {
    const detail = (await (await request('/api/agent/' + slug)).json()).agent
    assert.deepEqual(detail.review, review, slug)
    assert.equal(list[i].previous_total, review.previous.total, slug)
    assert.equal(list[i].judged_day, review.day, slug)
    assert.equal(list[i].total, detail.total, slug)
    const doc = await request(p.researchUrl)
    assert.match(doc.headers.get('content-type'), /text\/markdown/)
    assert.equal((await doc.text()).replaceAll('\r\n', '\n'), dossier.replaceAll('\r\n', '\n'), slug)
    const html = await (await request('/agente/' + slug)).text()
    assert.ok(html.includes('Por qué recibe estas notas') && html.includes(review.sha), slug)
  }
}
console.log(`OK · ${ready.length} agentes · ${ready.length * RUBRIC.length} valoraciones enlazadas · ${codeLinks} referencias de código${server ? ' · API, fichas y dossiers' : ''}`)
