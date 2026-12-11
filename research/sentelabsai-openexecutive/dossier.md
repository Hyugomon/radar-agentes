# OpenExecutive — dossier de investigación

- **Repo**: https://github.com/ForeactLabs/OpenExecutive
- **Web oficial**: https://openexecutive.ai
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Python
- **Estrellas**: 5883 · **Forks**: 643
- **Último push**: 2026-12-10T19:15:59Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 76/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Equipo ejecutivo open source (ahora bajo ForeactLabs) con una voz unificada, memoria episódica en SQLite, scheduler integrado, aprobaciones por montos/reglas, extensión de Chrome para operar webs e integraciones con Slack, Google Chat, Email, Google Workspace, Microsoft 365 y MCP.

> Un equipo ejecutivo de agentes.

## Nota de verificación

Revisión v0.7.4–v0.7.7 y README actual (ForeactLabs/OpenExecutive): documenta memoria episódica en SQLite, scheduler propio con página Schedule, control de navegador Chrome por extensión, canales corporativos y workflows en segundo plano. Computadora propia sigue en falso (usa el Chrome del usuario, no una VM/terminal propia).

## Release revisada

- **Tag**: [v0.8.5](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.5)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.7.8–v0.8.5 (7 releases): puerta única de delegación con entrenamiento, tarjetas de alerta con Undo y conversación directa, hand-over de navegador en segundo plano, compartición de artefactos, páginas de memoria por tema, resúmenes semanales y respuestas en tópicos de Telegram.

**Impacto en la ficha**: Sube a 80.35 S (+1.95): Computadora 62→66, Producto 70→73, Capacidad 82→84, Autonomía 78→80 y Memoria 84→86.

> 0.8.5 (2026-12-10) Fixed integrations: answer Telegram topic messages in their topic ( #1266 ) ( c02b2df )

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.7.7` · **Nuevas versiones revisadas**: 7

- [`v0.8.5`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.5) (2026-12-10) — 0.8.5 (2026-12-10) Fixed integrations: answer Telegram topic messages in their topic ( #1266 ) ( c02b2df )
- [`v0.8.4`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.4) (2026-12-09) — 0.8.4 (2026-12-09) Added briefing: let people choose weekly summaries instead of daily ( #1264 ) ( ade812a ) browser: set a slider, date or time field in one step ( #1223 ) ( fffa724 ) memory: make topic pages the way into what it k...
- [`v0.8.3`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.3) (2026-12-05) — 0.8.3 (2026-12-05) Added artifacts: share a document with a teammate ( #1208 ) ( 70fc5e0 ) browser: leave a chat's hand-over in the background, open it on request ( #1183 ) ( 9255fea ) browser: let a follow-up someone set for themse...
- [`v0.8.2`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.2) (2026-12-03) — 0.8.2 (2026-12-03) Added alerts: cards say what they are for, clear once read and carry on in their chat ( #1118 ) ( 6b56203 ) alerts: say why a card is there and clear a document card once opened ( #1114 ) ( 318beac ) alerts: title...
- [`v0.8.1`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.1) (2026-12-01) — 0.8.1 (2026-12-01) Added alerts: talk with the Executive on a card ( #1052 ) ( ad834c3 ) briefing: learn from a person's own mail once, when they connect it ( #1041 ) ( b03891d ) briefing: retell only what moved and send teammates a...
- [`v0.8.0`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.0) (2026-11-27) — 0.8.0 (2026-11-26) ⚠ BREAKING CHANGES delegation: send as you through the one gate, with one In training ( #986 ) Added briefing: offer a few real steps on Home with I can also take on ( #985 ) ( aa4627d ) briefing: tidy waiting ste...
- [`v0.7.8`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.8) (2026-11-24) — 0.7.8 (2026-11-24) Added alerts: tidy up Needs you on its own, each with why and Undo ( #969 ) ( 663881a ) chat: give a chat turn one web search budget ( #963 ) ( da12e5a ) delegation: let every email card go from the Executive, and...

## Evidencia de la investigación

### ✅ Identidad
  - “**Prompt caching** — The system prompt is structured so the Executive persona, company profile, and knowledge index are cached separately (up to 85% cache hit rate after the first few turns).” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Invite the bot with `bot` + `applications.commands` scopes 4.” — https://openexecutive.ai
  - “Five scoring dimensions (persona coherence, domain accuracy, company context utilization, routing quality, actionability) are each rated 1–5.” — https://github.com/SenteLabsAI/OpenExecutive#readme

### ❌ Computadora propia
  - “# Start everything make dev ``` **Trying it on your own computer needs no sign-in setup.** While `AUTH_GOOGLE_ID` and `AUTH_OIDC_ISSUER` are blank, `make dev` uses local login: the web app only accepts connections from this computer, you click **Open**, and you are the owner.” — https://openexecutive.ai
  - “Note that > `make stop` uses `lsof` and has no Windows equivalent; stop the two dev > servers from their own terminals instead.” — https://openexecutive.ai
  - “**For contributors not using `make`:** ```bash cd packages/core uv sync uv run uvicorn openexecutive.api.main:app --reload --port 8000 # In a second terminal cd packages/ui npm install npm run dev ``` `uv run` executes inside the project's virtualenv without activating it, so these commands are the same on macOS, Linux and Windows.” — https://openexecutive.ai

### ✅ Memoria
  - “The next session opens with a `<past_decisions>` block so the Executive remembers what it recommended last month.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Then it makes the person's own changes inside Open Executive (alerts, open loops, follow-ups, the watch list, goals, decision outcomes, remembered facts and the company profile), each under the same permissions as in the web app.” — https://openexecutive.ai
  - “Out of the box it supports spend approval thresholds, integration with corporate knowledge systems, and defined governance for how it interacts with human colleagues and other AI systems.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Episodic memory — After every response, a background claude-haiku-5-5 pass extracts key decisions, initiatives, and advice into SQLite.” — https://github.com/ForeactLabs/OpenExecutive#readme

### ✅ Rutinas
  - “Beyond Q&A, the system maintains episodic memory of past decisions and initiatives across sessions, and a built-in scheduler can proactively surface follow-ups and time-sensitive actions.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “**Scheduler** — A built-in job runner claims due actions via `UPDATE … RETURNING` to prevent double-firing.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “The API must run as a single instance; do not horizontally scale it without gating the scheduler first.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Scheduler — A built-in job runner claims due actions via UPDATE … RETURNING to prevent double-firing.” — https://github.com/ForeactLabs/OpenExecutive#readme

### ✅ Apps reales
  - “It meets people where they already work, with integrations for Slack, Discord, Telegram, Google Chat, email, Google Workspace, Microsoft 365 (Outlook mail and calendar, OneDrive), Notion, Confluence and any MCP-compatible AI tool, with more on the roadmap.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Google Workspace Microsoft 365 Slack Microsoft Teams Google Chat Discord Telegram Confluence Use it from your AI apps Ask your Executive from Claude, ChatGPT and other apps that support MCP.” — https://openexecutive.ai
  - “The Executive then keeps private, dated notes of what they said, in chat where it can confirm it's them (the web app signed in, their own Slack or Discord, Telegram with a webhook secret) and in Act as me replies they send.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “With the Open Executive extension in Chrome, it looks at the page you're on, clicks, types, fills in forms and opens pages until the job is done.” — https://github.com/ForeactLabs/OpenExecutive#readme

### ✅ Coordinación
  - “Multi-agent routing leans heavily on tool use, so pick a model that's strong at it (e.g.” — https://openexecutive.ai
  - “To invite your team, or to run it on a server or with `make docker`, set up Google or SSO sign-in by filling in the `AUTH_*` block (see [docs/auth.md](docs/auth.md) for the Google Cloud Console and SSO steps).” — https://openexecutive.ai
  - “Needs you: approve the $4,200 vendor invoice from Northwind Over the $2,000 limit you set for Operations Approve Ask why Works where your team already works Autonomy You choose how much it does on its own Two ways it works.” — https://openexecutive.ai

### ✅ Aprobaciones
  - “While a domain is being reviewed its content is withheld from the Executive, so the UI confirms the count before it starts.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Out of the box it supports spend approval thresholds, integration with corporate knowledge systems, and defined governance for how it interacts with human colleagues and other AI systems.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “The Executive then keeps private, dated notes of what they said, in chat where it can confirm it's them (the web app signed in, their own Slack or Discord, Telegram with a webhook secret) and in Act as me replies they send.” — https://github.com/SenteLabsAI/OpenExecutive#readme

### ✅ Desatendido
  - “**Episodic memory** — After every response, a background `claude-haiku-5-5` pass extracts key decisions, initiatives, and advice into SQLite.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “workflows: run background passes in one loop with no step count (#923)” — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.7

## Puntuación

Grok Score: **80.25** · Tier **S** · ADN **82**

- **capacidad**: 84/100
- **autonomia**: 80/100
- **computadora**: 66/100
- **memoria**: 86/100
- **rutinas**: 82/100
- **equipo**: 90/100
- **confianza**: 90/100
- **producto**: 73/100

## Fortalezas

- Ocho agentes especialistas coordinados bajo una única persona ejecutiva, con roles y gobernanza definidos
- Integraciones amplias con suites corporativas y herramientas MCP, poco habituales en proyectos abiertos
- Modo 'Act as me' con revisión humana y umbrales de gasto antes de acciones sensibles

## Lo que le falta / riesgos

- Arquitectura FastAPI + Next.js pesada para el trabajo que realiza, con sobrecoste de orquestación
- Depende de la extensión Chrome abierta en el navegador de la persona; no tiene máquina/VM propia
- Proyecto de pocos meses, sin despliegues empresariales públicos que validen la gobernanza

## Comparación con el listón

Se posiciona frente a asistentes ejecutivos como Lindy o agentes multi-rol tipo CrewAI montados a mano, pero le falta la computadora persistente y la autonomía de Grok Bot.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/ForeactLabs/OpenExecutive) · consultado 2026-12-10
- [Web oficial](https://openexecutive.ai) · consultado 2026-12-10
- [README](https://github.com/ForeactLabs/OpenExecutive#readme) · consultado 2026-12-10
- [Releases](https://github.com/ForeactLabs/OpenExecutive/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
