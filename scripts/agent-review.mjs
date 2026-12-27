// Las claves se conservan para el historial, Versus e InsForge.
export const DIMENSIONS = [
  { key: 'capacidad', label: 'Capacidad', hint: 'Variedad de tareas completas, herramientas y resultados que se pueden entregar.', weight: .15 },
  { key: 'autonomia', label: 'Autonomía', hint: 'Avance sin supervisión, reintentos acotados y recuperación de trabajo tras un fallo.', weight: .15 },
  { key: 'computadora', label: 'Uso de PC', hint: 'Acceso efectivo a archivos, terminal, navegador y aplicaciones. Importan la persistencia y el control de pantalla.', weight: .15 },
  { key: 'memoria', label: 'Memoria', hint: 'Qué recuerda entre sesiones, cómo lo recupera y si permite editarlo y separar usuarios.', weight: .10 },
  { key: 'rutinas', label: 'Rutinas', hint: 'Horarios, eventos, ejecución en segundo plano e historial de trabajos.', weight: .10 },
  { key: 'equipo', label: 'Bots y equipo', hint: 'Identidad, roles, delegación, devolución de resultados y control de bucles entre bots.', weight: .10 },
  { key: 'confianza', label: 'Control y permisos', hint: 'Alcance de permisos, aprobación, cancelación, trazabilidad y restricciones de uso.', weight: .10 },
  { key: 'producto', label: 'Interfaz', hint: 'Facilidad de configuración, seguimiento del trabajo, decisiones, errores y continuidad entre dispositivos.', weight: .15 }
]

export const RUBRIC = [
  { key: 'autonomia', levels: ['Necesita instrucciones en cada paso', 'Encadena pasos durante una sesión', 'Reintenta y mantiene tareas de fondo', 'Recupera trabajo, verifica resultados y gestiona efectos inciertos'] },
  { key: 'equipo', levels: ['Un asistente sin delegación', 'Perfiles o ayudantes de un solo uso', 'Asigna encargos por rol y recibe respuestas', 'Controla permisos, ciclos y traspasos entre varios responsables'] },
  { key: 'producto', levels: ['Flujo opaco o difícil de configurar', 'Chat o terminal con seguimiento básico', 'Historial, estado y decisiones accesibles', 'Permite intervenir, corregir y retomar con contexto en las vistas relevantes'] },
  { key: 'computadora', levels: ['Conectores o lectura de datos', 'Archivos y terminal local', 'Opera el navegador o un entorno de trabajo persistente', 'Controla ventanas o un escritorio y comprueba el estado antes de actuar'] }
].map(row => ({ ...row, label: DIMENSIONS.find(d => d.key === row.key).label }))

export const BANDS = ['0–39', '40–59', '60–79', '80–100']

export function scoredDimensions(project, overrides) {
  const values = {}
  for (const { key } of DIMENSIONS) {
    const n = overrides.dimensions?.[key] ?? (overrides.review ? undefined : project.dimensions?.[key])
    if (!Number.isFinite(n) || n < 0 || n > 100) {
      throw new Error(`${project.slug}: falta una nota válida para ${key}`)
    }
    values[key] = n
  }
  return values
}

export function coverageFor(review) {
  const has = kind => review.reports.some(report => report.kind === kind)
  return 60 + (review.version && review.ref === review.version ? 5 : 0)
    + (has('review') ? 10 : 0) + (has('issue') ? 10 : has('contributor') ? 5 : 0)
}

export function totalFor(values) {
  const score = DIMENSIONS.reduce((sum, d) => sum + values[d.key] * d.weight, 0)
  return Math.round(score * 100) / 100
}

export function reviewMarkdown(p, heading = '##', rubric = RUBRIC) {
  const r = p.review
  if (!r) return ''
  const lines = [
    `${heading} Revisión de código y uso`, '',
    `Código examinado en [${r.ref} · ${r.sha.slice(0, 8)}](${r.commit}) del ${r.commitDate}.`,
    `La nota anterior del ${r.previous.day} fue **${r.previous.total.toFixed(2)}**. La nueva es **${p.total.toFixed(2)}**. El cambio incluye la revisión de criterios.`
  ]
  if (r.tag) lines.push(`Etiqueta de fuente [${r.tag.name}](${r.tag.url}).`)
  if (r.pre) lines.push(`Publicación preliminar. ${r.stable ? 'Última estable localizada [' + r.stable.tag + '](' + r.stable.url + ').' : 'Sin una estable identificada en el historial consultado.'}`)
  lines.push('', '| Dimensión | Antes | Ahora | Qué se comprobó |', '|---|---:|---:|---|')
  for (const { key, label } of rubric) {
    const f = r.findings[key]
    lines.push(`| ${label} | ${r.previous.dimensions[key]} | **${p.dimensions[key]}** | ${f.text} [Código · L${f.line}](${f.url}) |`)
  }
  lines.push('', `${heading} Experiencias y reportes públicos`, '')
  for (const report of r.reports) {
    const status = report.date ? ` (${report.date}, ${report.state} al corte)` : ''
    lines.push(`- [${report.label}](${report.url})${status}. ${report.note}`)
  }
  if (!r.reports.some(x => x.kind === 'review')) lines.push('', 'No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.')
  return lines.join('\n') + '\n'
}
