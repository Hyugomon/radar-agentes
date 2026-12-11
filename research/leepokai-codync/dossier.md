# Codync — dossier de investigación

- **Repo**: https://github.com/leepokai/Codync
- **Web oficial**: https://www.codync.dev
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 2676 · **Forks**: 298
- **Último push**: 2026-12-10T23:55:16Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 62/100
- **Tipo**: bot · **Categoría**: teams

## Qué es

Convierte más de 40 agentes CLI (Claude Code, Codex, Gemini, Hermes, OpenCode…) en bots persistentes con memoria, rutinas, trabajo en segundo plano, aprobaciones, pantalla remota, Codync Cloud y apps nativas para macOS, Windows, Linux, iOS y Android.

> Tus agentes CLI, convertidos en bots.

## Nota de verificación

Revisión v2.49.1–v2.53.0 (2026-11-22): añade trabajo en segundo plano con event box, rutinas y webhooks, Codync Cloud desde iOS/Android/escritorio, modo Advisor, ACP elicitation y app en Google Play. Rutinas y Desatendido pasan a ON (ADN 100).

## Release revisada

- **Tag**: [v2.60.0](https://github.com/leepokai/Codync/releases/tag/v2.60.0)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v2.54.0–v2.60.0 (8 releases): carpetas y multiproyecto por bot, tareas en segundo plano que sobreviven reinicios del host, fallback automático por límite de cuota, hilos /plan con historial de versiones, editor visual de MEMORY.md, Stop instantáneo y servidores MCP por perfil de login.

**Impacto en la ficha**: Sube a 85.50 S (+1.90): Producto 76→80, Autonomía 78→81, Capacidad 80→82, Memoria 90→92, Rutinas 86→88 y Computadora 86→87.

> Release 2.60.0 (main is at 2.59.1). MCP servers per login : Extensions › Login profiles gets a read-only MCP servers card for Claude Code and Codex. Pick a login to see the account connectors it brings and how the shared setup stands (connected, needs auth, failed), on iPhone, Android, desktop and the terminal UI. /side on more agents : side questions no longer need a Claude Code bot. Any agent that can be held read only answers without changing anything; one that can't says so. Summarize long chats for more agents : the setting now shows for every agent that reports its context window, not only Claude Code and Codex. While a fallback runs, the model panel on desktop, iPhone and Android show

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v2.53.0` · **Nuevas versiones revisadas**: 8

- [`v2.60.0`](https://github.com/leepokai/Codync/releases/tag/v2.60.0) (2026-12-10) — Release 2.60.0 (main is at 2.59.1). MCP servers per login : Extensions › Login profiles gets a read-only MCP servers card for Claude Code and Codex. Pick a login to see the account connectors it brings and how the shared setup stand...
- [`v2.59.1`](https://github.com/leepokai/Codync/releases/tag/v2.59.1) (2026-12-09) — Release 2.59.1 (main is at 2.58.3). Stop is instant : Stop on a Claude Code bot ends the turn as soon as Claude Code reports it stopped, instead of after the host's 15-second kill, also when the message was still queued. Stop on a C...
- [`v2.58.3`](https://github.com/leepokai/Codync/releases/tag/v2.58.3) (2026-12-07) — Release 2.58.3 (main is at 2.58.2). Memory you can manage : memory is edited in the apps (the ⋯ on each MEMORY.md line edits, deletes, shows its source message or moves it into a note; notes can be created, renamed, edited or rolled...
- [`v2.58.2`](https://github.com/leepokai/Codync/releases/tag/v2.58.2) (2026-12-06) — Release 2.58.2 (main is at 2.57.2). Plan threads : type /plan and a topic in a bot's chat (or Plan in the + menu) and the bot plans the work with you in a thread of its own, read only, with every version of the plan kept in Codync;...
- [`v2.57.2`](https://github.com/leepokai/Codync/releases/tag/v2.57.2) (2026-12-03) — Release 2.57.2 (main is at 2.56.0). Agent fallback : when a bot or thread runs on a fallback agent because of a usage limit, the model button by the message box shows the agent, login and model in use, says why, and offers Switch ba...
- [`v2.56.0`](https://github.com/leepokai/Codync/releases/tag/v2.56.0) (2026-12-01) — Release 2.56.0 (main is at 2.55.0). Bots keep working through a host restart : a turn running when the host stops (an update, a reinstall, a restart) goes on in the same agent and the next host carries on with it; a crash still resu...
- [`v2.55.0`](https://github.com/leepokai/Codync/releases/tag/v2.55.0) (2026-11-30) — Release 2.55.0 (main is at 2.54.0). Threads keep working in the background : in a thread, what Claude Code runs in the background (a command, a workflow, a monitor) shows in a capsule above the message box, and the task stays in pro...
- [`v2.54.0`](https://github.com/leepokai/Codync/releases/tag/v2.54.0) (2026-11-27) — Release 2.54.0 (main is at 2.53.0). Bots, projects and threads : a bot now lives in its own folder (its chat, routines and files) and works on its projects: add a project, make one the default or remove it, and pick a worktree mode...

## Evidencia de la investigación

### ✅ Identidad
  - “Persistent named bots, group chats, quote replies, bots asking each other for help, approval cards, per-bot memory, remote screen, voice calls and 'needs you / done' notifications.” — https://github.com/leepokai/Codync#readme

### ✅ Computadora propia
  - “Remote screen. See and control your computer from the iPhone over WebRTC, and let bots use the screen themselves through the built-in computer tool.” — https://github.com/leepokai/Codync#readme

### ✅ Memoria
  - “Persistent named bots, group chats, quote replies, bots asking each other for help, approval cards, per-bot memory, remote screen, voice calls.” — https://github.com/leepokai/Codync#readme

### ✅ Rutinas
  - “Background work and the event box : a bot hands long work to background agents and keeps answering... Routines and other bots' requests run there too, background work can ask for approval or a choice and send files in the chat, and an hourly look picks up work no event reported.” — https://github.com/leepokai/Codync/releases/tag/v2.49.1

### ✅ Apps reales
  - “Remote screen. See and control your computer from the iPhone over WebRTC, and let bots use the screen themselves through the built-in computer tool.” — https://github.com/leepokai/Codync#readme

### ✅ Coordinación
  - “Many bots, one team. Run as many bots as you like side by side, each with its own agent, project folder and approvals... Put several in a group chat and they answer in turn.” — https://github.com/leepokai/Codync#readme

### ✅ Aprobaciones
  - “The chat only shows what matters: your messages, each turn's final reply, approval cards and notices.” — https://github.com/leepokai/Codync#readme

### ✅ Desatendido
  - “Codync Cloud : first-time setup on the iPhone and Android apps can start a cloud computer instead of installing Codync on one of yours, then waits until it's ready and opens your bots.” — https://github.com/leepokai/Codync/releases/tag/v2.51.0

## Puntuación

Grok Score: **85.5** · Tier **S** · ADN **100**

- **capacidad**: 82/100
- **autonomia**: 81/100
- **computadora**: 87/100
- **memoria**: 92/100
- **rutinas**: 88/100
- **equipo**: 90/100
- **confianza**: 90/100
- **producto**: 80/100

## Fortalezas

- Bots persistentes con memoria, chats grupales, delegación, modo Advisor y subagentes visibles
- Trabajo en segundo plano con event box, rutinas, webhooks y watchdog de tareas atascadas
- Codync Cloud para levantar computadoras en la nube desde iPhone, Android o escritorio, además de pantalla remota WebRTC
- App nativa en App Store y Google Play con relay E2E gratuito

## Lo que le falta / riesgos

- Sigue dependiendo de suscripciones/CLIs externos para los motores de los agentes
- Pantalla remota aún no disponible en hosts Windows
- Ecosistema todavía mediano frente a plataformas más antiguas

## Comparación con el listón

Con rutinas, trabajo en segundo plano, Codync Cloud y Android ya cubre los 8/8 pilares de Grok Bot usando tus propios agentes CLI; su madurez de producto aún es menor.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/leepokai/Codync) · consultado 2026-12-10
- [Web oficial](https://www.codync.dev) · consultado 2026-12-10
- [README](https://github.com/leepokai/Codync#readme) · consultado 2026-12-10
- [Releases](https://github.com/leepokai/Codync/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
