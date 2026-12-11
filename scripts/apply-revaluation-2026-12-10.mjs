/**
 * Revaluación post-revisión de versiones reales y metadata actual (2026-12-10)
 * para los 33 repositorios del Ranking 2026.
 * Actualiza research/overrides.json de forma reproducible conservando evidencia previa.
 *
 * Uso: node scripts/apply-revaluation-2026-12-10.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const ovPath = join(root, 'research', 'overrides.json')
const idxPath = join(root, 'research', 'index.json')

const overrides = JSON.parse(readFileSync(ovPath, 'utf8'))
const idxMap = new Map(JSON.parse(readFileSync(idxPath, 'utf8')).projects.map(p => [p.slug, p]))
const TODAY = process.env.RADAR_DATE || '2026-12-10'

function mergeEvidence(existingOv, existingIdx, updates) {
  const base = { ...(existingIdx || {}), ...(existingOv || {}) }
  for (const [k, quotes] of Object.entries(updates)) {
    const prev = Array.isArray(base[k]) ? [...base[k]] : []
    for (const q of quotes) {
      if (!prev.some(x => x.text === q.text && x.source === q.source)) prev.push(q)
    }
    base[k] = prev
  }
  return base
}

function updateAgent(slug, patch) {
  const cur = overrides[slug] || {}
  const idx = idxMap.get(slug) || {}
  const next = { ...cur, ...patch, judged_day: TODAY }
  if (patch.pillars) {
    next.pillars = { ...(idx.pillars || {}), ...(cur.pillars || {}), ...patch.pillars }
  }
  if (patch.dimensions) {
    next.dimensions = { ...(idx.dimensions || {}), ...(cur.dimensions || {}), ...patch.dimensions }
  }
  overrides[slug] = next
}

// 1. rakazo (86.00 S -> 87.80 S)
updateAgent('rakazo', {
  dimensions: { capacidad: 86, autonomia: 82, computadora: 88, memoria: 92, rutinas: 90, equipo: 90, confianza: 96, producto: 84 },
  release_highlight: 'v0.16.0–v0.25.0 (12 releases, +Rakazo Exact macOS alpha): 10 releases consecutivas de endurecimiento de seguridad (redacción de secretos en memoria, bloqueo SSRF, Postgres post-cuántico X25519MLKEM768 + age 1.3.2, parches Vite/DOMPurify/Engine.IO, validación MCP y ownership de tickets) + anotación visual sobre imágenes en lightbox.',
  release_impact: 'Sube a 87.80 S (+1.80): Confianza 94→96, Capacidad 84→86, Autonomía 80→82, Computadora 87→88, Memoria 90→92, Equipo 88→90 y Producto 81→84.'
})

// 2. rerun-build (85.35 S -> 87.30 S)
updateAgent('rerun-build', {
  dimensions: { capacidad: 85, autonomia: 83, computadora: 89, memoria: 90, rutinas: 90, equipo: 92, confianza: 94, producto: 81 },
  release_highlight: 'v0.23.0–v0.36.0 (33 releases): audit log de workspace para acciones sensibles, presets de capacidades y modo readOnly por coworker, passkeys, organizaciones y white-label de dominios, navegador in-app, edición MCP in-place, Responses API e instrucciones propias al Chief of Staff.',
  release_impact: 'Sube a 87.30 S (+1.95): Confianza 90→94, Producto 76→81, Capacidad 83→85, Equipo 90→92, Autonomía 82→83 y Computadora 88→89.'
})

// 3. agentes-chat (84.60 S -> 86.90 S)
updateAgent('agentes-chat', {
  dimensions: { capacidad: 86, autonomia: 82, computadora: 88, memoria: 90, rutinas: 90, equipo: 92, confianza: 93, producto: 80 },
  release_highlight: 'v0.1.11–v0.1.29, desktop-v0.8.15–v0.9.12 e ios-v0.1.24 (38+ releases): confirmaciones por PIN en WhatsApp, permisos por cuenta AI y allowlist MCP por agente, modo read-only de Lodi, slides/canvases/documentos nativos, Tailscale integrado en una sola ventana, speech-helper local, cuadernos de agente y tarjetas de ubicación.',
  release_impact: 'Sube a 86.90 S (+2.30): Producto 74→80, Capacidad 83→86, Confianza 90→93, Autonomía 80→82, Equipo 90→92 y Computadora 87→88.'
})

// 4. nousresearch-hermes-agent (83.85 S -> 85.50 S)
updateAgent('nousresearch-hermes-agent', {
  dimensions: { capacidad: 83, autonomia: 78, computadora: 86, memoria: 90, rutinas: 90, equipo: 90, confianza: 90, producto: 83 },
  release_highlight: 'v0.23.4–v0.23.6 → v1.0.0 estable (y RCs v1.0.1): hito 1.0 con >1.150 PRs acumulados, instaladores nativos Hermes Desktop (Windows/macOS/Linux + Microsoft Store) y arquitectura de plugins desacoplada.',
  release_impact: 'Sube a 85.50 S (+1.65): Producto 79→83, Capacidad 80→83, Autonomía 75→78 y Computadora 85→86 al consolidar la versión estable v1.0.0.'
})

// 5. cubebot (83.85 S -> 85.50 S)
updateAgent('cubebot', {
  dimensions: { capacidad: 86, autonomia: 80, computadora: 92, memoria: 90, rutinas: 90, equipo: 90, confianza: 93, producto: 70 },
  release_highlight: 'v0.5.4–v0.8.0 (12 releases): watchdog administrativo para trabajo riesgoso, monitoreo de sandboxes/pods, roles/grupos RBAC y seguridad de cuenta, 9 conectores nuevos + Ollama/OpenAI-compatible y estabilidad en ejecuciones largas con telemetría de caché.',
  release_impact: 'Sube a 85.50 S (+1.65): Producto 65→70, Confianza 90→93, Capacidad 84→86 y Autonomía 78→80.'
})

// 6. leepokai-codync (83.60 S -> 85.50 S)
updateAgent('leepokai-codync', {
  dimensions: { capacidad: 82, autonomia: 81, computadora: 87, memoria: 92, rutinas: 88, equipo: 90, confianza: 90, producto: 80 },
  release_highlight: 'v2.54.0–v2.60.0 (8 releases): carpetas y multiproyecto por bot, tareas en segundo plano que sobreviven reinicios del host, fallback automático por límite de cuota, hilos /plan con historial de versiones, editor visual de MEMORY.md, Stop instantáneo y servidores MCP por perfil de login.',
  release_impact: 'Sube a 85.50 S (+1.90): Producto 76→80, Autonomía 78→81, Capacidad 80→82, Memoria 90→92, Rutinas 86→88 y Computadora 86→87.'
})

// 7. milind-soni-openmausbot (82.80 S -> 85.15 S, ADN 90 -> 100)
updateAgent('milind-soni-openmausbot', {
  pillars: { desatendido: true },
  dimensions: { capacidad: 83, autonomia: 80, computadora: 85, memoria: 90, rutinas: 92, equipo: 90, confianza: 92, producto: 77 },
  evidence: mergeEvidence(overrides['milind-soni-openmausbot']?.evidence, idxMap.get('milind-soni-openmausbot')?.evidence, {
    desatendido: [
      {
        text: 'A fix release for servers of your own. A Cloud with many routines no longer freezes.',
        source: 'https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.197'
      },
      {
        text: 'This computer and My Cloud, together. If you have a personal Cloud, bots on this computer and on your Cloud show in one list, know about each other and can hand each other work.',
        source: 'https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.182'
      }
    ]
  }),
  release_highlight: 'v0.1.178–v0.1.201 (18 releases): Script Skill Burgers y rutinas en script, modo unificado equipo local + My Cloud en servidores propios, Local Apps instalables, Claude Agent SDK oficial, Grok Build + SuperGrok y fix de seguridad en conectores de red.',
  release_impact: 'Sube a 85.15 S (+2.35) y completa ADN 100/100 (8/8): activa Desatendido al confirmar servidores Cloud propios con rutinas; Producto 72→77, Capacidad 80→83, Autonomía 77→80, Computadora 83→85, Rutinas 90→92 y Confianza 90→92.'
})

// 8. anil-matcha-open-duet (82.65 S -> 85.10 S)
updateAgent('anil-matcha-open-duet', {
  dimensions: { capacidad: 86, autonomia: 81, computadora: 88, memoria: 90, rutinas: 90, equipo: 90, confianza: 92, producto: 71 },
  release_highlight: 'v0.8.8–v0.8.14 (7 releases): email y teléfono propios por agente (AgentMail/AgentPhone) con aprobaciones y auditoría, síntesis y perfiles de voz, workspace de datos DuckDB, runtime cloud 24/7, control nativo de escritorio, inbox/automatizaciones y auto-updater.',
  release_impact: 'Sube a 85.10 S (+2.45): Producto 65→71, Capacidad 83→86, Autonomía 78→81, Computadora 85→88 y Confianza 90→92.'
})

// 9. makecindy-cindy (75.90 A -> 82.05 S, ADN 90 -> 100)
updateAgent('makecindy-cindy', {
  pillars: { aprobaciones: true },
  dimensions: { capacidad: 82, autonomia: 78, computadora: 84, memoria: 88, rutinas: 86, equipo: 88, confianza: 80, producto: 75 },
  evidence: mergeEvidence(overrides['makecindy-cindy']?.evidence, idxMap.get('makecindy-cindy')?.evidence, {
    aprobaciones: [
      {
        text: '记忆改为账号级… 访客轮次写入记忆前会先征求你的确认… 跨电脑任务改为本机直接校验授权',
        source: 'https://github.com/makecindy/cindy/releases/tag/v0.1.170'
      },
      {
        text: '语音审批摘要不再把直连工具参数发送给外部语音服务',
        source: 'https://github.com/makecindy/cindy/releases/tag/v0.1.163-beta'
      }
    ]
  }),
  release_highlight: 'v0.1.145–v0.1.173-beta (28 releases): vista de orquestación de equipos, memoria a nivel de cuenta con recibos editables y confirmación antes de escritura de invitados, bots IM (Feishu/Lark/Discord/Telegram) y Cloud Cindy con rutinas, voz en tiempo real + CarPlay, pools de cuentas OpenAI/enrutamiento inteligente y escritorio Linux completo.',
  release_impact: 'Sube a 82.05 S (+6.15) y completa ADN 100/100 (8/8): activa Aprobaciones (Confianza 60→80), Producto 68→75, Memoria 82→88, Equipo 82→88, Capacidad 78→82, Autonomía 74→78 y Rutinas 82→86.'
})

// 10. microclaw-microclaw (70.85 A -> 80.90 S, ADN 64 -> 86)
updateAgent('microclaw-microclaw', {
  pillars: { coordinacion: true, aprobaciones: true },
  dimensions: { capacidad: 78, autonomia: 76, computadora: 78, memoria: 90, rutinas: 90, equipo: 84, confianza: 86, producto: 74 },
  evidence: mergeEvidence(overrides['microclaw-microclaw']?.evidence, idxMap.get('microclaw-microclaw')?.evidence, {
    coordinacion: [
      {
        text: "External coding agents you manage from the chat: each run on its own git branch, the agent's permission mode set by MicroClaw, several agents at once, ordered merges with tests, and runs that survive a restart.",
        source: 'https://github.com/microclaw/microclaw/releases/tag/v1.6.0'
      }
    ],
    aprobaciones: [
      {
        text: 'with default each file write and each command with side effects comes to the chat as a permission request.',
        source: 'https://github.com/microclaw/microclaw/releases/tag/v1.6.0'
      },
      {
        text: 'live tests of Telegram and Discord in a real client: private chat, first-chat onboarding, commands, approval buttons, group mentions and file sending all work on both',
        source: 'https://github.com/microclaw/microclaw/releases/tag/v1.8.1'
      }
    ]
  }),
  release_highlight: 'v1.0.0–v1.8.7 (24 releases): lanzamiento estable 1.0 con Server + Rust SDK (/api/v1), gestión multi-agente ACP en ramas git con merges ordenados, botones y prompts de aprobación en Telegram/Discord/Slack, memoria unificada SQLite/Postgres+pgvector, agenda proactiva gobernada, nuevo setup interactivo y parches RUSTSEC.',
  release_impact: 'Salta a 80.90 S (+10.05) y ADN 86 (+22): activa Coordinación (Equipo 55→84) y Aprobaciones (Confianza 55→86); suben Capacidad 70→78, Autonomía 68→76, Producto 66→74 y Computadora 75→78.'
})

// 11. modelflare-ai-anymodelbot (79.35 A -> 80.40 S)
updateAgent('modelflare-ai-anymodelbot', {
  dimensions: { capacidad: 86, autonomia: 78, computadora: 89, memoria: 90, rutinas: 90, equipo: 55, confianza: 92, producto: 65 },
  release_highlight: 'v0.1.48–v0.1.53 (6 releases): canal WhatsApp nativo por QR sin servidor público, lectura de PDF/Word/Excel/PowerPoint y generación de Word/Excel, importación local de skills desde Claude Code/Codex/Cursor, LaTeX/Mermaid, chino tradicional y recarga in-app.',
  release_impact: 'Sube a 80.40 S (+1.05): Capacidad 84→86 y Producto 60→65 al sumar WhatsApp y suite documental Office/PDF.'
})

// 12. sentelabsai-openexecutive (78.40 A -> 80.35 S)
updateAgent('sentelabsai-openexecutive', {
  dimensions: { capacidad: 84, autonomia: 80, computadora: 66, memoria: 86, rutinas: 82, equipo: 90, confianza: 90, producto: 73 },
  release_highlight: 'v0.7.8–v0.8.5 (7 releases): puerta única de delegación con entrenamiento, tarjetas de alerta con Undo y conversación directa, hand-over de navegador en segundo plano, compartición de artefactos, páginas de memoria por tema, resúmenes semanales y respuestas en tópicos de Telegram.',
  release_impact: 'Sube a 80.35 S (+1.95): Computadora 62→66, Producto 70→73, Capacidad 82→84, Autonomía 78→80 y Memoria 84→86.'
})

// 13. orkas-ai-orkas (79.60 A -> 79.90 A)
updateAgent('orkas-ai-orkas', {
  dimensions: { capacidad: 85, autonomia: 82, computadora: 89, memoria: 90, rutinas: 90, equipo: 90, confianza: 55, producto: 60 },
  release_highlight: 'v2026.11.26–v2026.12.11 (3 releases): gestión local de conectores y agentes CLI reanudables, mejoras de timeline de video/audio local y estabilidad de agentes del Marketplace.',
  release_impact: 'Sube a 79.90 A (+0.30): Capacidad 84→85 y Producto 59→60; sigue en Tier A al faltar aprobaciones y ejecución desatendida.'
})

// 14. nightly-labs-openbot (78.85 A -> 79.30 A, promo del 1 dic vencida)
updateAgent('nightly-labs-openbot', {
  priceNote: 'Uso personal / no comercial: €0 en tu equipo o servidor (+ tus modelos). Uso laboral / business: licencia comercial activa de pago — Starter €10/mes (1 usuario, 50 créditos/mes; €7.20 anual con servidor), Team €25/mes (2 usuarios, +€10.80/extra hasta 25, 150 créditos/mes) o Enterprise (>25 usuarios). Servidor gestionado opcional: €30–€100/mes.',
  licenseWarning: 'Punto negativo — Licencia source-available (PolyForm Noncommercial 1.0.0, no es open source OSI): gratuito (€0) solo para uso personal, estudio o fines no comerciales. La promoción gratuita laboral venció el 2026-12-01: usar OpenBot en el trabajo o en empresa exige licencia comercial de pago activa (Starter €10/mes 1 usuario, Team €25/mes 2 usuarios + €10.80/extra, o Enterprise >25). Solo versiones ≤ 0.1.11 siguen bajo Apache-2.0.',
  weaknesses: [
    'Licencia restrictiva (PolyForm Noncommercial 1.0.0, source-available — no open source OSI): es gratis (€0) únicamente para uso personal o sin ánimo de lucro; vencida la promoción del 2026-12-01, su uso en el trabajo o empresas exige licencia comercial activa (Starter €10/mes 1 usuario, Team €25/mes 2 usuarios + €10.80/extra hasta 25, o Enterprise) y exige CLA para contribuir.',
    "Sin aprobaciones previas por decisión explícita de diseño: los agentes ejecutan con danger-full-access y approvalPolicy: never sin pedir confirmación por acción irreversible ('Full local access is an explicit current product decision, not a security boundary').",
    'Volumen muy alto de issues abiertos y cadencia de cambios casi diaria, lo que incrementa la fricción operativa.',
    'Los planes/APIs de modelos corren aparte y el servidor gestionado cuesta €30–€100/mes si no lo autoalojas.'
  ],
  dimensions: { capacidad: 85, autonomia: 81, computadora: 87, memoria: 86, rutinas: 86, equipo: 90, confianza: 48, producto: 69 },
  release_highlight: 'v0.78.0–v0.88.0 (18 releases, +Android 1.4.14–1.4.15 y runtime Sunshine/Moonlight): agentes WhatsApp con API key, cuentas Codex por API key, integración Bitwarden CLI y mayor estabilidad multi-host.',
  release_impact: 'Sube a 79.30 A (+0.45 neto): Capacidad 83→85, Autonomía 80→81 y Computadora 86→87, pero baja Producto 70→69 al vencer la promo laboral del 1 dic 2026 (licencia business ya de pago) y mantiene Confianza 48 por approvalPolicy: never.'
})

// 15. rokaswk-threebot -> swk-tools/threebot (73.35 A -> 78.30 A)
updateAgent('rokaswk-threebot', {
  dimensions: { capacidad: 72, autonomia: 72, computadora: 72, memoria: 90, rutinas: 90, equipo: 90, confianza: 90, producto: 66 },
  release_highlight: 'v0.1.16–v0.1.45 (30 releases, repo migrado a swk-tools/threebot): máquinas enlazadas con failover automático, servidores MCP con OAuth, sincronización canónica .bot/skills/ entre Claude/Codex/Antigravity/Pi, parches de seguridad (GHSA-qm7q-q8h9-jg8q, GHSA-37g9-w4hg-h9qr, bloqueo de login), motor de temas, 8 idiomas y auto-update Windows con SHA-256.',
  release_impact: 'Sube a 78.30 A (+4.95): Producto 54→66, Capacidad 64→72, Computadora 65→72 y Autonomía 66→72 tras un ciclo intenso de 30 releases.'
})

// 16. ai-timon-timon (72.70 A -> 77.80 A)
updateAgent('ai-timon-timon', {
  dimensions: { capacidad: 76, autonomia: 74, computadora: 82, memoria: 82, rutinas: 84, equipo: 90, confianza: 90, producto: 56 },
  release_highlight: 'v0.1.10–v0.1.15 (6 releases): Computer Use nativo en escritorio con control visible y parada inmediata, Remote Computer Use + panel lateral en Chrome, lienzo visual de agentes (organigrama/círculo/línea), diálogo de permisos de carpetas y arranque/updates mucho más rápidos en Windows.',
  release_impact: 'Sube a 77.80 A (+5.10): Computadora 72→82, Producto 46→56, Capacidad 68→76 y Autonomía 68→74 al incorporar Computer Use local/remoto y extensión Chrome.'
})

// 17. rowboatlabs-rowboat (73.60 A -> 77.30 A, ADN 42 -> 58)
updateAgent('rowboatlabs-rowboat', {
  pillars: { rutinas: true },
  dimensions: { capacidad: 82, autonomia: 74, computadora: 60, memoria: 90, rutinas: 78, equipo: 86, confianza: 78, producto: 78 },
  evidence: mergeEvidence(overrides['rowboatlabs-rowboat']?.evidence, idxMap.get('rowboatlabs-rowboat')?.evidence, {
    rutinas: [
      {
        text: 'Agents that run the space: every space gets its own agent. Spaces gain tasks, an org chart with teams, autonomous mode, and a calendar. Super agents can set up new agents end to end in chat. Connections: connect an app to a space and get its updates there.',
        source: 'https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4'
      }
    ]
  }),
  release_highlight: 'v1.1.0–v1.1.4 (5 releases): regreso de organizaciones, Spaces operados por agentes con tareas, organigrama de equipos, modo autónomo, calendario y conexiones de apps con eventos en vivo.',
  release_impact: 'Sube a 77.30 A (+3.70) y ADN 58 (+16): activa Rutinas (60→78), Autonomía 68→74, Equipo 82→86, Capacidad 80→82 y Producto 76→78.'
})

// 18. opencrabs-opencrabs (68.30 B -> 77.05 A, ADN 54 -> 76)
updateAgent('opencrabs-opencrabs', {
  pillars: { coordinacion: true, aprobaciones: true },
  dimensions: { capacidad: 78, autonomia: 77, computadora: 80, memoria: 60, rutinas: 90, equipo: 82, confianza: 84, producto: 68 },
  evidence: mergeEvidence(overrides['opencrabs-opencrabs']?.evidence, idxMap.get('opencrabs-opencrabs')?.evidence, {
    coordinacion: [
      {
        text: "This release wires crabs to crabs end to end: the desktop app switches between the local crab and a paired one, streams a session's live events over WebSocket and SSE, writes sessions remotely behind a2a:manage",
        source: 'https://github.com/opencrabs/opencrabs/releases/tag/v0.6.2'
      }
    ],
    aprobaciones: [
      {
        text: 'and answers remote tool approvals on a card above the composer.',
        source: 'https://github.com/opencrabs/opencrabs/releases/tag/v0.6.2'
      }
    ]
  }),
  release_highlight: 'v0.6.1 y v0.6.2 (1.029 commits): comunicación crab-a-crab end-to-end (a2a:manage, WebSocket/SSE), tarjetas de aprobación remota de herramientas, mensajes de voz end-to-end con Kokoro-82M local, tareas en segundo plano detenibles y parches RustSec.',
  release_impact: 'Salta a 77.05 A (+8.75) y ADN 76 (+22): activa Coordinación (Equipo 55→82) y Aprobaciones (Confianza 55→84); suben Producto 59→68, Capacidad 72→78, Autonomía 74→77 y Computadora 77→80.'
})

// 19. fei2411-ds-bot (72.40 A -> 74.85 A)
updateAgent('fei2411-ds-bot', {
  dimensions: { capacidad: 76, autonomia: 70, computadora: 79, memoria: 86, rutinas: 55, equipo: 90, confianza: 78, producto: 68 },
  release_highlight: 'v0.4.0–v0.4.9 (+alphas 0.4.10): selector unificado de modelos y CLI locales con chequeo de cuotas, acceso remoto vía Tailscale/SSH/relay, archivo estructurado de historial (read_own_chat), múltiples carpetas de proyecto por bot/grupo y acciones rápidas en bandeja del sistema.',
  release_impact: 'Sube a 74.85 A (+2.45): Capacidad 72→76, Autonomía 66→70, Producto 64→68, Computadora 76→79 y Memoria 84→86.'
})

// 20. nano-muse-nanomuse (73.40 A -> 74.65 A)
updateAgent('nano-muse-nanomuse', {
  dimensions: { capacidad: 80, autonomia: 80, computadora: 85, memoria: 92, rutinas: 55, equipo: 55, confianza: 90, producto: 58 },
  release_highlight: "v1.0.10 y v1.0.11 'Lantern': sincronización multidispositivo de SOUL.md/USER.md/MEMORY.md/IDENTITY.md/AGENTS.md, sincronización cifrada de proveedores BYOK y niveles locales de seguridad configurables (Cautious/Balanced/Unattended) en Android, iOS y escritorio.",
  release_impact: 'Sube a 74.65 A (+1.25): Producto 51→58 y Memoria 90→92.'
})

// 21. gcwing-openbitfun (73.15 A -> 73.90 A)
updateAgent('gcwing-openbitfun', {
  dimensions: { capacidad: 80, autonomia: 72, computadora: 81, memoria: 80, rutinas: 76, equipo: 55, confianza: 78, producto: 67 },
  release_highlight: 'v1.0.13 y beta pública v2.0.0-beta.1–beta.3: nueva generación 2.0 con superficies UI unificadas e instalador firmado para Windows.',
  release_impact: 'Sube a 73.90 A (+0.75): Capacidad 78→80 y Producto 64→67 por el inicio de la beta pública 2.0.'
})

// 22. rome-os-rome (66.15 B -> 73.35 A, ADN 38 -> 62)
updateAgent('rome-os-rome', {
  pillars: { apps: true, aprobaciones: true },
  dimensions: { capacidad: 80, autonomia: 73, computadora: 82, memoria: 90, rutinas: 55, equipo: 55, confianza: 82, producto: 66 },
  evidence: mergeEvidence(overrides['rome-os-rome']?.evidence, idxMap.get('rome-os-rome')?.evidence, {
    apps: [
      {
        text: "desktop: run Computer Use inside the Mac app (#3233) · connector: follow new Gmail through Rome's Google connection (#3232)",
        source: 'https://github.com/rome-os/rome/releases/tag/v1.1.259'
      }
    ],
    aprobaciones: [
      {
        text: 'feat(computer-use): enforce per-chat Mac approvals in Core (#3100) · scope a Mac approval to the asking chat (#3073)',
        source: 'https://github.com/rome-os/rome/releases/tag/desktop-v1.2.3'
      }
    ]
  }),
  release_highlight: 'v1.1.223–v1.1.259, desktop-v1.2.0–v1.2.3 y builds iOS 1.0 RC (83 releases): Computer Use nativo en la app de Mac con aprobaciones por chat en Core, voz continua entre páginas y pantalla bloqueada en iOS, conector Gmail y App Store RC.',
  release_impact: 'Salta a 73.35 A (+7.20) y ADN 62 (+24): activa Apps reales y Aprobaciones (Confianza 55→82), Producto 56→66, Capacidad 73→80, Computadora 75→82 y Autonomía 67→73.'
})

// 23. netease-youdao-lobsterai (62.70 B -> 71.85 A, ADN 14 -> 46)
updateAgent('netease-youdao-lobsterai', {
  pillars: { memoria: true, coordinacion: true, aprobaciones: true },
  dimensions: { capacidad: 82, autonomia: 77, computadora: 60, memoria: 78, rutinas: 58, equipo: 78, confianza: 74, producto: 68 },
  evidence: mergeEvidence(overrides['netease-youdao-lobsterai']?.evidence, idxMap.get('netease-youdao-lobsterai')?.evidence, {
    memoria: [
      {
        text: 'This release moves the agent engine from OpenClaw to DeepSeek Harness (DSH) — 106 PRs... Sessions, experts, memory, IM channels, media generation, office editing and plugins were all rebuilt on the new engine.',
        source: 'https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27'
      }
    ],
    coordinacion: [
      {
        text: 'Agents that work together — cross-agent collaboration and specialist delegation let the main agent hand off subtasks to dedicated specialists (#3137)',
        source: 'https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27'
      }
    ],
    aprobaciones: [
      {
        text: 'Mobile remote control runs on the DSH runtime, so phone sessions behave like desktop ones — subagent activations, job settlement, and approvals for paid media generation all survive the trip.',
        source: 'https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3'
      }
    ]
  }),
  release_highlight: '2026.11.27–2026.12.3 (3 releases): migración completa de motor desde OpenClaw a DeepSeek Harness (DSH, 106 PRs), colaboración y delegación entre agentes especialistas, control remoto móvil con aprobaciones, marketplace de conectores y restauración de todos los canales IM (WeCom/Weixin/Feishu/DingTalk/QQ/Telegram/Discord/POPO).',
  release_impact: 'Salta a 71.85 A (+9.15) y ADN 46 (+32): activa Memoria, Coordinación y Aprobaciones tras la migración a DSH; suben Equipo 55→78, Memoria 60→78, Confianza 55→74, Producto 61→68, Computadora 55→60 y Capacidad 78→82.'
})

// 24. agentvivekkumar-dontbemichael (67.60 B -> 70.15 A)
updateAgent('agentvivekkumar-dontbemichael', {
  dimensions: { capacidad: 67, autonomia: 60, computadora: 67, memoria: 90, rutinas: 55, equipo: 90, confianza: 90, producto: 57 },
  release_highlight: 'v0.4.4–v0.5.8 (15 releases): Google Calendar y Drive con permisos granulares por miembro (Off/Read-only/Can change), enlaces Google Meet, control de aprobación para invitados externos, nuevos modelos y mayor resiliencia en Windows.',
  release_impact: 'Sube a 70.15 A (+2.55): Producto 50→57, Capacidad 62→67 y Autonomía 55→60; asciende a Tier A.'
})

// 25. zhayujie-cowagent (68.00 B -> 68.45 B)
updateAgent('zhayujie-cowagent', {
  dimensions: { capacidad: 70, autonomia: 58, computadora: 55, memoria: 90, rutinas: 55, equipo: 90, confianza: 55, producto: 80 },
  release_highlight: '2.3.0: nueva app móvil nativa para iOS, Android y HarmonyOS (ejecución local en el teléfono o conexión remota a CowAgent en escritorio/servidor).',
  release_impact: 'Sube a 68.45 B (+0.45): Producto 77→80 por la llegada de la app móvil nativa.'
})

// 26. 777genius-agent-teams-ai (63.05 B -> 63.35 B)
updateAgent('777genius-agent-teams-ai', {
  dimensions: { capacidad: 73, autonomia: 60, computadora: 55, memoria: 60, rutinas: 55, equipo: 90, confianza: 55, producto: 61 },
  release_highlight: 'v2.19.0: nueva página Attention para ver tareas y mensajes sin leer de todos los equipos + plantillas de equipo importables/exportables.',
  release_impact: 'Sube a 63.35 B (+0.30): Producto 59→61.'
})

// 27. Releases menores / parches / instaladores sin cambio de puntaje
updateAgent('clawboo', {
  release_highlight: 'clawboo@0.9.2: envío idempotente en chats 1:1 (POST /api/agents/:agentId/chat) para puentes, scripts y apps externas.',
  release_impact: 'Sin cambio de puntaje (81.00 S): mejora de interoperabilidad en chat API.'
})

updateAgent('agentscope-ai-qwenpaw', {
  release_highlight: 'v2.3.1-beta.2: correcciones de manejo de errores RPC en plugins, consola y coroutines en rama beta.',
  release_impact: 'Sin cambio de puntaje (78.05 A): parche de estabilidad sobre la línea 2.3.1-beta.'
})

updateAgent('androoagi-starnet', {
  release_highlight: 'v0.15.5 y v0.16.0: nuevos instaladores publicados para Windows (x64) y macOS (ARM64/x64) sin changelog funcional en la release.',
  release_impact: 'Sin cambio de puntaje (77.45 A): mantiene ritmo de lanzamientos binarios.'
})

// 28. Sin nuevas releases entre 2026-11-23 y 2026-12-10
for (const slug of ['cosmicstack-labs-mercury-agent', 'nanocoai-nanoclaw', 'cludegods', 'ryder-sun-meldwork']) {
  const prev = idxMap.get(slug)
  updateAgent(slug, {
    release_impact: `Revisión 2026-12-10: sin nuevas releases desde ${prev?.last_release_tag || 'la última versión'} (${prev?.last_release || '—'}); se mantiene sin cambios.`
  })
}

writeFileSync(ovPath, JSON.stringify(overrides, null, 2) + '\n', 'utf8')
console.log(`OK overrides actualizado (${Object.keys(overrides).length} agentes, fecha ${TODAY})`)
