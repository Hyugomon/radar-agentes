# clawboo — dossier de investigación

- **Repo**: https://github.com/clawboo/clawboo
- **Web oficial**: https://www.claw.boo
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 175 · **Forks**: 44
- **Último push**: 2026-12-01T06:44:30Z · **Última release**: 2026-11-26
- **Revisado**: 2026-12-10 · **Confianza**: 62/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Estudio open source para desplegar equipos de agentes con un jefe que reparte tareas, memoria compartida, rutinas, conectores y aprobaciones; los agentes corren sobre Claude Code, Codex, Hermes, OpenClaw o el runtime propio.

> Un jefe AI para tu equipo de agentes.

## Nota de verificación

README: estudio de equipos de agentes con Boo Zero como jefe, varios runtimes, memoria compartida, rutinas, conectores y aprobaciones. La computadora es el entorno local; no hay VM aislada por agente.

## Release revisada

- **Tag**: [clawboo@0.9.2](https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2)
- **Fecha**: 2026-11-26 (hace 14 días)
- **Estado**: reciente · **Releases en 90 días**: 8
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: clawboo@0.9.2: envío idempotente en chats 1:1 (POST /api/agents/:agentId/chat) para puentes, scripts y apps externas.

**Impacto en la ficha**: Sin cambio de puntaje (81.00 S): mejora de interoperabilidad en chat API.

> Patch Changes 2d2cdc5 : A program that posts into an agent's one-to-one chat, such as a script, a bot bridge or a second app, can now send each message once and tell which rows answer it. POST /api/agents/:agentId/chat starts one turn per entryId , ever. Sending the same id to the same chat again stores nothing, starts no turn and answers 202 with "duplicate": true , so retrying after a dropped connection is safe. To try again after a turn failed, send a new id. An id another chat already holds answers 409 with "error": "entry_id_in_use" . Before, that message was dropped and its turn still ran. Every 202 now returns the message's entryId , including the one the server makes when you send no

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `clawboo@0.9.1` · **Nuevas versiones revisadas**: 1

- [`clawboo@0.9.2`](https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2) (2026-11-26) — Patch Changes 2d2cdc5 : A program that posts into an agent's one-to-one chat, such as a script, a bot bridge or a second app, can now send each message once and tell which rows answer it. POST /api/agents/:agentId/chat starts one tu...

## Evidencia de la investigación

### ✅ Identidad
  - “Ask once. Boo Zero, your team lead, splits the work into jobs on one board and hands each job to a teammate.” — https://github.com/clawboo/clawboo#readme

### ✅ Computadora propia
  - “Share the Playwright or Chrome DevTools connector with an agent, and its Browser tab shows the latest screenshot from its browser. Each of those agents gets its own browser profile, so its logins stay its own.” — https://github.com/clawboo/clawboo#readme
  - “On Linux, each agent can now run as an operating system user of its own, so agents are walled off from each other as well as from Clawboo.” — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.8.0

### ✅ Memoria
  - “Memory lives in Clawboo itself, so a fact one teammate saves can be recalled by any teammate, whatever tool it runs on.” — https://github.com/clawboo/clawboo#readme

### ✅ Rutinas
  - “Put work on a clock. A team routine posts into the group chat for Boo Zero to pick up, and an agent routine hands one agent a task.” — https://github.com/clawboo/clawboo#readme

### ✅ Apps reales
  - “A Connectors page starts or signs in to popular MCP servers for you (GitHub, Linear, Notion, Figma, Stripe, Playwright, a local folder and more; some ask for a key or token once). Gmail, Slack, Jira and 38 more apps connect through your Composio account: paste a Composio project key once, and Composio keeps those apps' sign-ins.” — https://github.com/clawboo/clawboo#readme

### ✅ Coordinación
  - “Boo Zero splits your request into jobs, hands them out, and pulls the results together in the chat.” — https://github.com/clawboo/clawboo#readme

### ✅ Aprobaciones
  - “Risky tool calls that go through Clawboo ask you first, on any runtime.” — https://github.com/clawboo/clawboo#readme

### ✅ Desatendido
  - “Every handoff is a real task on a durable board that survives restarts, and the team talks it through in one room.” — https://github.com/clawboo/clawboo#readme

## Puntuación

Grok Score: **81** · Tier **S** · ADN **100**

- **capacidad**: 78/100
- **autonomia**: 74/100
- **computadora**: 78/100
- **memoria**: 90/100
- **rutinas**: 90/100
- **equipo**: 90/100
- **confianza**: 90/100
- **producto**: 70/100

## Fortalezas

- Boo Zero reparte tareas y coordina varios runtimes
- Memoria compartida y tablero durable
- Rutinas, conectores MCP/Composio y aprobaciones
- Corre local con una sola orden

## Lo que le falta / riesgos

- Proyecto pequeño (175 estrellas) y ecosistema joven
- Aislamiento por usuario OS disponible solo en Linux (en macOS/Windows comparte entorno local)
- Depende de runtimes externos y de sus propios límites de permisos

## Comparación con el listón

Coordina agentes como un equipo real, pero su computadora es local y su ecosistema aún es pequeño frente a Grok Bot.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/clawboo/clawboo) · consultado 2026-12-10
- [Web oficial](https://www.claw.boo) · consultado 2026-12-10
- [README](https://github.com/clawboo/clawboo#readme) · consultado 2026-12-10
- [Releases](https://github.com/clawboo/clawboo/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
