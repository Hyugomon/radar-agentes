import { DIMENSIONS, reviewMarkdown } from './agent-review.mjs'

export function dossierFor(p, meta) {
  const PILLARS = meta.pillars
  const featureLines = PILLARS.map(pillar => {
    const on = p.pillars?.[pillar.key]
    const ev = p.evidence?.[pillar.key] || []
    const evidence = ev.length
      ? ev.map(e => `  - [${e.text}](${e.source})`).join('\n')
      : '  - Evidencia insuficiente para marcar este pilar.'
    return `### ${on ? '✅' : '❌'} ${pillar.label}\n${evidence}`
  }).join('\n\n')

  const sources = (p.sources || []).map(s => `- [${s.label}](${s.url}) · consultado ${s.accessedAt}`).join('\n')
  const dimLines = (meta.dimensions || DIMENSIONS).map(({ key, label }) => `- **${label}** · ${p.dimensions[key]}/100`).join('\n')
  const strengths = (p.strengths || []).map(s => `- ${s}`).join('\n')
  const weaknesses = (p.weaknesses || []).map(s => `- ${s}`).join('\n')
  const note = p.verificationNote ? `\n## Nota de verificación\n\n${p.verificationNote}\n` : ''
  const warningBlock = p.licenseWarning ? `\n## Aviso de licencia y uso comercial\n\n${p.licenseWarning}\n` : ''
  const releaseNote = p.release_note ? `\n> ${String(p.release_note).slice(0, 700)}\n` : ''
  const release = `## Release revisada

- **Tag**: ${p.last_release_tag ? `[${p.last_release_tag}](${p.last_release_url})` : '—'}
- **Fecha**: ${p.last_release || '—'}${p.last_release_days != null ? ` (hace ${p.last_release_days} días)` : ''}
- **Estado**: ${p.release_status || '—'} · **Releases en 90 días**: ${p.releases_90 ?? '—'}
- **Revisado**: ${p.release_checked_at || '—'} · **Fuente**: ${p.release_source || '—'}
${p.release_highlight ? `\n**Qué trae**: ${p.release_highlight}\n` : ''}${p.release_impact ? `\n**Impacto en la ficha**: ${p.release_impact}\n` : ''}${releaseNote}`
  const vLog = p.versions_since_last_review
  const versionHistoryBlock = vLog
    ? `\n## Historial de versiones revisadas (${vLog.from_date} → ${vLog.to_date})\n\n` +
      `- **Base previa**: \`${vLog.baseline_tag || '—'}\` · **Publicaciones detectadas**: ${vLog.count}\n\n` +
      (vLog.versions?.length
        ? vLog.versions.map(v => `- [\`${v.tag}\`](${v.url}) (${v.date}${v.pre ? ', pre-release' : ''})${v.summary ? ' — ' + v.summary : ''}`).join('\n')
        : `- Sin nuevas releases publicadas entre ${vLog.from_date} y ${vLog.to_date}.`) + '\n'
    : ''

  return `# ${p.name} — dossier de investigación

- **Repo**: ${p.repo}
- **Web oficial**: ${p.website || '—'}
- **Licencia**: ${p.license || '—'}
- **Tipo de licencia**: ${p.licenseType || 'Open source'} · **Uso / Precio**: ${p.priceLabel || 'Gratis'}
- **Lenguaje**: ${p.language || '—'}
- **Estrellas**: ${p.stars ?? '—'} · **Forks**: ${p.forks ?? '—'}
- **Último push**: ${p.pushed_at || '—'} · **Última release**: ${p.last_release || '—'}
- **Revisado**: ${p.judged_day} · **Confianza**: ${p.confidence}/100
- **Tipo**: ${p.kind} · **Categoría**: ${p.category || '—'}

## Qué es

${p.summary || p.description || '—'}

> ${p.tagline || ''}
${warningBlock}${note}
${release}${versionHistoryBlock}
${reviewMarkdown(p, '##', meta.rubric)}
## Evidencia por pilar

${featureLines}

## Puntuación

Grok Score: **${p.total}** · Tier **${p.tier}** · ADN **${p.agency}**

${dimLines}

## Fortalezas

${strengths || '- —'}

## Lo que le falta / riesgos

${weaknesses || '- —'}

## Perfil, rutinas y control

${p.comparison || '—'}

## Fuentes consultadas

${sources || '- —'}

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
`
}
