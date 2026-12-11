# microclaw — dossier de investigación

- **Repo**: https://github.com/microclaw/microclaw
- **Web oficial**: https://microclaw.org
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 760 · **Forks**: 144
- **Último push**: 2026-12-10T22:38:22Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 63/100
- **Tipo**: bot · **Categoría**: personal

## Qué es

MicroClaw es un asistente agéntico self-hosted escrito en Rust que vive en tus canales de chat (Discord, Telegram, web, APIs) y corre de forma continua con sesiones reanudables, memoria, skills y tareas programadas; el mismo repositorio incluye MicroClaw Code (agente de código de terminal) y un SDK embebible. Está pensado para usuarios técnicos que quieren su propio bot persistente en servidores controlados por ellos.

> Asistente self-hosted en tus canales.

## Nota de verificación

README: asistente self-hosted que vive en canales de chat, con memoria, rutinas y trabajo en segundo plano. No opera apps GUI.

## Release revisada

- **Tag**: [v1.8.7](https://github.com/microclaw/microclaw/releases/tag/v1.8.7)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v1.0.0–v1.8.7 (24 releases): lanzamiento estable 1.0 con Server + Rust SDK (/api/v1), gestión multi-agente ACP en ramas git con merges ordenados, botones y prompts de aprobación en Telegram/Discord/Slack, memoria unificada SQLite/Postgres+pgvector, agenda proactiva gobernada, nuevo setup interactivo y parches RUSTSEC.

**Impacto en la ficha**: Salta a 80.90 S (+10.05) y ADN 86 (+22): activa Coordinación (Equipo 55→84) y Aprobaciones (Confianza 55→86); suben Capacidad 70→78, Autonomía 68→76, Producto 66→74 y Computadora 75→78.

> A security patch for new serde_json advisories, with one contributed provider. Security serde_json 1.0.157 (from 1.0.151) for RUSTSEC-2026-0649, RUSTSEC-2026-0650 and RUSTSEC-2026-0659. The most serious one: parsing a JSON value from untrusted input could overflow the stack. MicroClaw parses JSON from outside (webhook channel messages, model responses, tool results). serde moves to 1.0.230 because 1.0.229 was yanked. Added AI/ML API as a provider preset ( llm_provider: aimlapi , OpenAI-compatible, AIMLAPI_API_KEY detected by setup) and as a web_search backend ( web_search.backend: aimlapi with web_search.aimlapi_api_key ). Search requests go only to tools.aimlapi.com , and redirects to any o

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.31.0` · **Nuevas versiones revisadas**: 24

- [`v1.8.7`](https://github.com/microclaw/microclaw/releases/tag/v1.8.7) (2026-12-10) — A security patch for new `serde_json` advisories, with one contributed provider. ### Security - **`serde_json` 1.0.157** (from 1.0.151) for RUSTSEC-2026-0649, RUSTSEC-2026-0650 and RUSTSEC-2026-0659. The most serious one: parsing a...
- [`v1.8.6`](https://github.com/microclaw/microclaw/releases/tag/v1.8.6) (2026-12-05) — A patch for a turn that ended with "Error: run ended without a terminal result", found in a real Telegram chat on the day 1.8.5 came out. ### Fixed - **Editing a file with Chinese text could end the whole turn.** `edit_file` looked...
- [`v1.8.5`](https://github.com/microclaw/microclaw/releases/tag/v1.8.5) (2026-12-05) — A patch for scheduled tasks that duplicated themselves, found on a daily task after one day of use. (1.8.4 was not released.) ### Fixed - **A scheduled task could schedule a second copy of itself.** While a task runs its status is `...
- [`v1.8.3`](https://github.com/microclaw/microclaw/releases/tag/v1.8.3) (2026-12-05) — A patch for replies that went missing or were shown as delivered when they were not, found while using the bot on Telegram for a day, and for the related gaps a review of the same paths turned up. ### Fixed - **A reply could be lost...
- [`v1.8.2`](https://github.com/microclaw/microclaw/releases/tag/v1.8.2) (2026-12-04) — A patch from checking every documentation page against the code: where the two disagreed and the code was wrong, the code is fixed here. ### Changed - **Slack: channel messages that do not mention the bot are stored.** They are stil...
- [`v1.8.1`](https://github.com/microclaw/microclaw/releases/tag/v1.8.1) (2026-12-04) — A patch from live tests of Telegram and Discord in a real client: private chat, first-chat onboarding, commands, approval buttons, group mentions and file sending all work on both; one bug turned up. ### Fixed - **A reply could be l...
- [`v1.8.0`](https://github.com/microclaw/microclaw/releases/tag/v1.8.0) (2026-12-04) — The Feishu / Lark channel is removed, and a live test of Slack fixed file sending, approval prompts and setup's token checks. MicroClaw now talks to Telegram, Discord, Slack, the Web console and the generic webhook channel. ### Remo...
- [`v1.7.1`](https://github.com/microclaw/microclaw/releases/tag/v1.7.1) (2026-12-04) — A patch from running the new setup against a real Discord bot. ### Added - **Setup checks a Discord bot beyond its token:** it warns when Message Content Intent is off (Discord would refuse the connection), prints the invite link wh...
- [`v1.7.0`](https://github.com/microclaw/microclaw/releases/tag/v1.7.0) (2026-12-03) — `microclaw setup` rebuilt: a few questions asked one at a time, each answer checked against the real service, and a second run that edits what is there. The full-screen form is gone. ### Changed - **`microclaw setup` is a conversati...
- [`v1.6.0`](https://github.com/microclaw/microclaw/releases/tag/v1.6.0) (2026-12-03) — External coding agents you manage from the chat: each run on its own git branch, the agent's permission mode set by MicroClaw, several agents at once, ordered merges with tests, and runs that survive a restart. Tested with Claude Co...
- [`v1.5.0`](https://github.com/microclaw/microclaw/releases/tag/v1.5.0) (2026-12-03) — Everyday use after the 1.4 live tests: notices in the chat's own language, a record of what Stop did, and two new checks for releases. ### Changed - **Message language:** `user_message_language` defaults to `auto`. Approval prompts...
- [`v1.4.1`](https://github.com/microclaw/microclaw/releases/tag/v1.4.1) (2026-12-03) — Fixes from the 1.4.0 live tests on DeepSeek, Telegram and an external Claude Code agent: ### Fixed - **Alerts:** the token burn rate is measured over at least a minute. With `alerts.interval_secs` below 60, one model call was scaled...
- [`v1.4.0`](https://github.com/microclaw/microclaw/releases/tag/v1.4.0) (2026-12-03) — A role that helps with daily life, and memory that keeps up with it: - **Memory store:** long-term memory lives in one store, SQLite by default or Postgres with pgvector, and is never silently lost or deleted. - **Linked accounts:**...
- [`v1.3.0`](https://github.com/microclaw/microclaw/releases/tag/v1.3.0) (2026-12-02) — The SDK release: budgets for embedded agents, one end-to-end example of a governed agent in a Rust program, `microclaw skill validate` for the Agent Skills spec, and a comparison with ZeroClaw as a library. It also removes the two l...
- [`v1.2.6`](https://github.com/microclaw/microclaw/releases/tag/v1.2.6) (2026-12-02) — The bot as a group admin in a real Telegram group: group interjection and watches tested live for the first time, and what that turned up. Command replies in Chinese, and a note to the model when the model behind a chat changes. No...
- [`v1.2.5`](https://github.com/microclaw/microclaw/releases/tag/v1.2.5) (2026-12-01) — A few hours of live testing on a real Telegram bot (private chat in Chinese and English, a group, DeepSeek and Claude), every suite run on Claude as well as DeepSeek, and the persona judged across model families. The live runs found...
- [`v1.2.3`](https://github.com/microclaw/microclaw/releases/tag/v1.2.3) (2026-12-01) — This release combines 1.2.2 and 1.2.3: the first live runs of the 1.2 inner life and persona against a real model (DeepSeek), the fixes they called for, and four eval suites to keep measuring them. No schema change; the SDK API and...
- [`v1.2.2`](https://github.com/microclaw/microclaw/releases/tag/v1.2.2) (2026-12-01) — The first live runs of the 1.2 inner life against a real model (DeepSeek), and the fixes they called for. Two new eval suites (`dream`, `proactive`), a 28-turn mixed smoke conversation in the replay suite, and full transcripts for r...
- [`v1.2.1`](https://github.com/microclaw/microclaw/releases/tag/v1.2.1) (2026-12-01) — A security patch that closes the three risks the 1.2.0 sweep left open, plus end-to-end tests for the proactive loop. One config key is added (`browser_allow_private_network`); the SDK API and `/api/v1` are unchanged; no schema chan...
- [`v1.2.0`](https://github.com/microclaw/microclaw/releases/tag/v1.2.0) (2026-12-01) — Inner life, governed: the bot tidies its memory while a chat is quiet, keeps an agenda and may speak first when something on it comes due, with every change logged, budgeted and undoable. Two safety rules (AI disclosure, crisis hand...
- [`v1.1.2`](https://github.com/microclaw/microclaw/releases/tag/v1.1.2) (2026-11-30) — The persona layer: the bot sounds like one particular person instead of the average assistant. No extra model calls, no schema migration; config only gains keys; the SDK API and `/api/v1` are unchanged. See `site/docs/persona.md`. #...
- [`v1.1.1`](https://github.com/microclaw/microclaw/releases/tag/v1.1.1) (2026-11-30) — A patch from live testing on Telegram, Discord, Slack, Web, the webhook channel (two bots at once) and IRC. It also removes the Weixin and IRC channels (see Removed). Apart from those two channel sections, config only gains keys; th...
- [`v1.1.0`](https://github.com/microclaw/microclaw/releases/tag/v1.1.0) (2026-11-30) — Smarter, cheaper and visible, safer to share. No breaking change: the library API, `/api/v1` and the config format only grew. Upgrading from 1.0.0 migrates the database to schema v47 after an automatic backup. ### Added - **Usage fo...
- [`v1.0.0`](https://github.com/microclaw/microclaw/releases/tag/v1.0.0) (2026-11-29) — The first stable release, and the one planned break from 0.31.0 (0.32.0 was merged but never released; its changes are part of this release). Upgrade with `microclaw upgrade --dry-run` and the guide at <https://microclaw.org/docs/up...

## Evidencia de la investigación

### ✅ Identidad
  - “Read implementation details Personal Infrastructure Agent Run one Server across chats with memory, scheduling, and shell or file tools.” — https://microclaw.org
  - “In MicroClaw Code, Ctrl+B moves a running command to the background and `/jobs` manages background work; `/rewind` takes the conversation back along with the files; sub-agents get their own model (`model.roles.subagent`) and can run as project agents with a `tools` list; and `permissions.reviewer: approve` lets the approval reviewer approve calls it rates SAFE.” — https://github.com/microclaw/microclaw#readme
  - “**MicroClaw Code** (`mccode`) is a coding agent for [Zed](https://zed.dev) and the terminal that works directly in your repository and verifies its edits with your project's own checks.” — https://github.com/microclaw/microclaw#readme

### ✅ Computadora propia
  - “Agents, Skills, events, and controls Local and authenticated remote Workers No Server, channel, or desktop UI dependency Add to your Rust project cargo add microclaw-sdk --features full Copy Start integrating → 0 2 For developers MicroClaw Code For coding in your own repositories A coding agent for Zed's Agent Panel and your terminal.” — https://microclaw.org
  - “**MicroClaw Code** (`mccode`) is a coding agent for [Zed](https://zed.dev) and the terminal that works directly in your repository and verifies its edits with your project's own checks.” — https://github.com/microclaw/microclaw#readme
  - “```json "agent_servers": { "MicroClaw Code": { "type": "custom", "command": "/path/to/mccode", "args": ["acp"] } } ``` Or run it in the terminal: `cd path/to/your/repo && mccode`.” — https://microclaw.org

### ✅ Memoria
  - “It is designed for work that lasts longer than one request: multi-step tool use, resumable sessions, durable delivery, persistent memory, scheduled tasks, and governed extensions all run in the same runtime.” — https://github.com/microclaw/microclaw#readme
  - “Resume session state and load relevant memory, skills, and runtime context.” — https://github.com/microclaw/microclaw#readme
  - “**`microclaw-sdk`** lets other Rust applications run the same channel-independent Agent Engine, tools, policy, memory, skills, and runtime events.” — https://github.com/microclaw/microclaw#readme

### ✅ Rutinas
  - “Scheduler + Background Tasks Recurring and one-shot tasks run through the same runtime.” — https://microclaw.org
  - “Download it free ↗ Get started in Zed → 0 3 Always on MicroClaw Server For services, channels, and automation Run a durable agent service for chat channels, Web and agent APIs, schedules, and background work.” — https://microclaw.org
  - “**MicroClaw Server** (`microclaw`) runs continuously for chat channels, Web, APIs, scheduling, and automation.” — https://github.com/microclaw/microclaw#readme

### ❌ Apps reales
  - “## Community and contributing Questions and ideas are welcome on [Discord](https://discord.gg/eGzEaP6TzR) and [Reddit](https://www.reddit.com/r/microclaw/).” — https://microclaw.org
  - “One embeddable Rust agent core for Server, MicroClaw Code, and your own apps.” — https://microclaw.org
  - “Embeddable Rust SDK Server, Code, and third-party apps use the same Agent Engine through stable run contracts.” — https://microclaw.org

### ✅ Coordinación
  - “Bounded Subagents A Main Agent can delegate observable, cancellable work to bounded native or ACP workers.” — https://microclaw.org
  - “Server + Code Embeddable SDK SQLite Persistence 0 1 Build with it Rust SDK For Rust product and platform teams Embed the complete Agent Engine—or only its stable lifecycle contracts—inside your own application.” — https://microclaw.org
  - “Use MicroClaw for real workloads From individual operators to platform teams, one runtime covers multiple paths.” — https://microclaw.org
  - “External coding agents you manage from the chat: each run on its own git branch, the agent's permission mode set by MicroClaw, several agents at once, ordered merges with tests, and runs that survive a restart.” — https://github.com/microclaw/microclaw/releases/tag/v1.6.0

### ✅ Aprobaciones
  - “In MicroClaw Code, Ctrl+B moves a running command to the background and `/jobs` manages background work; `/rewind` takes the conversation back along with the files; sub-agents get their own model (`model.roles.subagent`) and can run as project agents with a `tools` list; and `permissions.reviewer: approve` lets the approval reviewer approve calls it rates SAFE.” — https://github.com/microclaw/microclaw#readme
  - “Recommended in Zed: diffs, approval cards, modes, and models Full-screen terminal UI and scriptable -p mode Automatic build, lint, and test verification Install, then add it to Zed curl -fsSL https://microclaw.org/install-mccode.sh | bash && mccode setup Copy No Zed yet?” — https://microclaw.org
  - “- **A coding agent that checks its work.** MicroClaw Code edits your repository with reviewable diffs and approvals, then runs your project's build and lint checks and hands failures back to the agent.” — https://github.com/microclaw/microclaw#readme
  - “with default each file write and each command with side effects comes to the chat as a permission request.” — https://github.com/microclaw/microclaw/releases/tag/v1.6.0
  - “live tests of Telegram and Discord in a real client: private chat, first-chat onboarding, commands, approval buttons, group mentions and file sending all work on both” — https://github.com/microclaw/microclaw/releases/tag/v1.8.1

### ✅ Desatendido
  - “Use MicroClaw as an always-on Server, as a coding agent in Zed or your terminal, or as an SDK inside your own Rust product.” — https://microclaw.org
  - “Download it free ↗ Get started in Zed → 0 3 Always on MicroClaw Server For services, channels, and automation Run a durable agent service for chat channels, Web and agent APIs, schedules, and background work.” — https://microclaw.org
  - “Scheduler + Background Tasks Recurring and one-shot tasks run through the same runtime.” — https://microclaw.org

## Puntuación

Grok Score: **80.9** · Tier **S** · ADN **86**

- **capacidad**: 78/100
- **autonomia**: 76/100
- **computadora**: 78/100
- **memoria**: 90/100
- **rutinas**: 90/100
- **equipo**: 84/100
- **confianza**: 86/100
- **producto**: 74/100

## Fortalezas

- Producto completo y autocontenido: servidor persistente para chats/web/APIs, agente de código de terminal (mccode) que valida sus propios cambios y SDK sobre un mismo motor de agente.
- Persistencia real de trabajo: sesiones reanudables, entrega durable, memoria y skills, además de scheduling y automatización que se disparan sin prompt del usuario.
- Ritmo de desarrollo altísimo (32 releases en 90 días, versiones casi diarias), documentación traducida a diez idiomas, rama stable y base en Rust, lo que le da ventaja en despliegue ligero y coste por tarea.

## Lo que le falta / riesgos

- No demuestra en el expediente operar aplicaciones reales sin API (navegador/GUI) ni coordinación de subagentes con handoff, ni un sistema de aprobaciones previas a acciones irreversibles.
- Pre-1.0 con cadencia de releases vertiginosa y avisos explícitos de breaking changes en main: estabilidad y gobernanza aún por consolidar.
- Identidad difusa: es más un asistente genérico que se conecta a tus chats que un roster de bots con nombre, rol propio y entorno dedicado; parte del valor (SDK) es infraestructura para que otros construyan.

## Comparación con el listón

Frente a un Grok Bot le falta el bot con nombre e identidad propia, la computadora persistente con navegador para entrar en apps reales y las aprobaciones; frente a CLIs de código como Claude Code o Codex gana persistencia, canales y rutinas, pero queda por detrás en madurez y en operación de aplicaciones.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/microclaw/microclaw) · consultado 2026-12-10
- [Web oficial](https://microclaw.org) · consultado 2026-12-10
- [README](https://github.com/microclaw/microclaw#readme) · consultado 2026-12-10
- [Releases](https://github.com/microclaw/microclaw/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
