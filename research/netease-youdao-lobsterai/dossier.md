# LobsterAI — dossier de investigación

- **Repo**: https://github.com/netease-youdao/LobsterAI
- **Web oficial**: https://lobsterai.youdao.com
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 6460 · **Forks**: 1022
- **Último push**: 2026-12-10T15:03:50Z · **Última release**: 2026-12-04
- **Revisado**: 2026-12-10 · **Confianza**: 68/100
- **Tipo**: agent · **Categoría**: general

## Qué es

Agente de escritorio open source construido sobre OpenClaw que ejecuta tareas reales en tu ordenador (archivos, navegador, documentos de Office, análisis de datos y presentaciones) y acepta órdenes desde el móvil vía WeChat, Feishu, DingTalk y Telegram. Orientado a profesionales de oficina que quieren delegar trabajo sin programar.

> Agente de escritorio sobre OpenClaw.

## Nota de verificación

Revisión previa + README: agente de escritorio construido sobre OpenClaw que ejecuta tareas reales en tu computadora. Sin evidencia de equipo o rutinas.

## Release revisada

- **Tag**: [2026.12.3](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3)
- **Fecha**: 2026-12-04 (hace 6 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: 2026.11.27–2026.12.3 (3 releases): migración completa de motor desde OpenClaw a DeepSeek Harness (DSH, 106 PRs), colaboración y delegación entre agentes especialistas, control remoto móvil con aprobaciones, marketplace de conectores y restauración de todos los canales IM (WeCom/Weixin/Feishu/DingTalk/QQ/Telegram/Discord/POPO).

**Impacto en la ficha**: Salta a 71.85 A (+9.15) y ADN 46 (+32): activa Memoria, Coordinación y Aprobaciones tras la migración a DSH; suben Equipo 55→78, Memoria 60→78, Confianza 55→74, Producto 61→68, Computadora 55→60 y Capacidad 78→82.

> What's Changed Remote control goes mobile, the connector marketplace gets real, and cloud sync stops dragging your account along. Highlights Your desktop, now in your pocket. Mobile remote control runs on the DSH runtime, so phone sessions behave like desktop ones — subagent activations, job settlement, and approvals for paid media generation all survive the trip. A bigger, sturdier connector marketplace. New connectors, an authorization flow that recovers instead of dead-ending, and clean Windows sign-in with no stray console windows. Cloud sync, minus the account lock-in. Account sync is now decoupled, the console is consolidated under one default policy, and older clients keep working thr

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `2026.11.20` · **Nuevas versiones revisadas**: 3

- [`2026.12.3`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3) (2026-12-04) — What's Changed Remote control goes mobile, the connector marketplace gets real, and cloud sync stops dragging your account along. Highlights Your desktop, now in your pocket. Mobile remote control runs on the DSH runtime, so phone s...
- [`2026.11.30`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.30) (2026-11-30) — What's Changed This release builds on the new DeepSeek Harness (DSH) engine with deeper plugin ecosystem compatibility, native binary attachment handling, resilient context-overflow compaction, live session telemetry, and full IM ch...
- [`2026.11.27`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27) (2026-11-27) — What's Changed This release moves the agent engine from OpenClaw to DeepSeek Harness (DSH) — 106 PRs, the largest architectural migration in LobsterAI's history. Sessions, experts, memory, IM channels, media generation, office editi...

## Evidencia de la investigación

### ❌ Identidad
  - “Multi-instance platforms can route each bot to a different agent.” — https://github.com/netease-youdao/LobsterAI#readme
  - “| | **Library** | Every file your agents create, collected in one place across sessions, both local and shared.” — https://lobsterai.youdao.com
  - “<div align="center"> <img src="public/logo.png" alt="LobsterAI logo" width="88" /> # LobsterAI **The open-source desktop AI agent that does real work on your computer.** Describe a task in plain language.” — https://lobsterai.youdao.com

### ❌ Computadora propia
  - “<div align="center"> <img src="public/logo.png" alt="LobsterAI logo" width="88" /> # LobsterAI **The open-source desktop AI agent that does real work on your computer.** Describe a task in plain language.” — https://lobsterai.youdao.com
  - “| | **Computer use** | Let the agent operate desktop apps on Windows x64 and macOS 13 or later.” — https://lobsterai.youdao.com
  - “LobsterAI reads your files, runs tools, drives a browser,<br/> edits Office documents, and hands back finished work — at your desk or from your phone.” — https://lobsterai.youdao.com

### ✅ Memoria
  - “| | **Memory and Dreaming** | Durable memory files, plus optional scheduled "Dreaming" runs that consolidate what the agent learned, so preferences carry across sessions.” — https://lobsterai.youdao.com
  - “- The renderer is sandboxed with context isolation and talks to the main process only through the preload IPC bridge.” — https://github.com/netease-youdao/LobsterAI#readme
  - “Agent memory and runtime state live alongside it under `openclaw/`.” — https://github.com/netease-youdao/LobsterAI#readme
  - “This release moves the agent engine from OpenClaw to DeepSeek Harness (DSH) — 106 PRs... Sessions, experts, memory, IM channels, media generation, office editing and plugins were all rebuilt on the new engine.” — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27

### ❌ Rutinas
  - “**Go further.** Install kits from **Kits · Skills · Connectors**, set up recurring work in **Scheduled Tasks**, or connect a chat app under **Settings → IM Bot**.” — https://github.com/netease-youdao/LobsterAI#readme
  - “- **It keeps working when you step away.** Schedule recurring jobs, or message your desktop agent from WeChat, Feishu, DingTalk, Telegram, and more.” — https://github.com/netease-youdao/LobsterAI#readme
  - “| | **Skills** | Built-in skills for documents, spreadsheets, slides, PDFs, web search, browser automation, image and video generation, stock research, writing, email, and more.” — https://lobsterai.youdao.com

### ✅ Apps reales
  - “| | **IM channels** | WeChat, WeCom, DingTalk, Feishu/Lark, QQ, NetEase IM, NetEase Bee, POPO, Telegram, Discord, and email.” — https://lobsterai.youdao.com
  - “- **It keeps working when you step away.** Schedule recurring jobs, or message your desktop agent from WeChat, Feishu, DingTalk, Telegram, and more.” — https://github.com/netease-youdao/LobsterAI#readme
  - “| | **Computer use** | Let the agent operate desktop apps on Windows x64 and macOS 13 or later.” — https://lobsterai.youdao.com

### ✅ Coordinación
  - “Agents that work together — cross-agent collaboration and specialist delegation let the main agent hand off subtasks to dedicated specialists (#3137)” — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27

### ✅ Aprobaciones
  - “**Give it a task.** Pick a working folder, describe what you want, and approve actions as it works.” — https://github.com/netease-youdao/LobsterAI#readme
  - “It owns sessions, messages, permissions, artifacts, agents, and IM bindings, and stores them locally in SQLite.” — https://github.com/netease-youdao/LobsterAI#readme
  - “- File operations, shell commands, and network access are permission-gated, and the agent asks before it acts.” — https://github.com/netease-youdao/LobsterAI#readme
  - “Mobile remote control runs on the DSH runtime, so phone sessions behave like desktop ones — subagent activations, job settlement, and approvals for paid media generation all survive the trip.” — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3

### ❌ Desatendido
  - Sin evidencia directa en el README/web revisada.

## Puntuación

Grok Score: **71.85** · Tier **A** · ADN **46**

- **capacidad**: 82/100
- **autonomia**: 77/100
- **computadora**: 60/100
- **memoria**: 78/100
- **rutinas**: 58/100
- **equipo**: 78/100
- **confianza**: 74/100
- **producto**: 68/100

## Fortalezas

- Opera el escritorio real (archivos, navegador, Office) y devuelve entregables, no solo chat
- Control remoto desde apps de mensajería, lo que permite delegar desde el móvil
- Respaldo corporativo de NetEase Youdao, licencia MIT y releases activos

## Lo que le falta / riesgos

- Depende de OpenClaw y de una app Electron pesada; no tiene computadora en la nube ni sesiones propias
- No se evidencian rutinas aprendidas, subagentes ni aprobaciones antes de acciones irreversibles
- Nueve meses de vida y poca documentación pública sobre tests y casos empresariales

## Comparación con el listón

Está un escalón por debajo de Grok Bot: hace trabajo real en el escritorio y se controla desde el móvil, pero carece de computadora persistente en la nube, rutinas y aprobaciones explícitas.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/netease-youdao/LobsterAI) · consultado 2026-12-10
- [Web oficial](https://lobsterai.youdao.com) · consultado 2026-12-10
- [README](https://github.com/netease-youdao/LobsterAI#readme) · consultado 2026-12-10
- [Releases](https://github.com/netease-youdao/LobsterAI/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
