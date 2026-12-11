# timon — dossier de investigación

- **Repo**: https://github.com/ai-timon/timon
- **Web oficial**: —
- **Licencia**: AGPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 964 · **Forks**: 120
- **Último push**: 2026-12-10T18:07:08Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 55/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Equipo de agentes de IA que corre en tu propia máquina, trabaja con las suscripciones CLI que ya pagas, revisa el código que produce y pide aprobación antes de lo importante. Para desarrolladores que quieren avanzar trabajo mientras duermen sin montar infraestructura.

> Tu equipo de agentes local.

## Nota de verificación

Revisión v0.1.8–v0.1.9 y README actual: navegador aislado por misión con grabaciones/skills y pausa humana en pagos/captchas, memoria entre misiones, cron/webhooks/series nocturnas, soporte Google Antigravity (agy) con tarjetas Allow/Deny y servicio en Windows/macOS/Linux. Proyecto pequeño todavía.

## Release revisada

- **Tag**: [v0.1.15](https://github.com/ai-timon/timon/releases/tag/v0.1.15)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 9
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.1.10–v0.1.15 (6 releases): Computer Use nativo en escritorio con control visible y parada inmediata, Remote Computer Use + panel lateral en Chrome, lienzo visual de agentes (organigrama/círculo/línea), diálogo de permisos de carpetas y arranque/updates mucho más rápidos en Windows.

**Impacto en la ficha**: Sube a 77.80 A (+5.10): Computadora 72→82, Producto 46→56, Capacidad 68→76 y Autonomía 68→74 al incorporar Computer Use local/remoto y extensión Chrome.

> Highlights On Windows, updates finish sooner and the interface appears about 12 seconds sooner after an update; the window also opens about a second and a half sooner at every launch. Settings › System › Updates has an Update channel row, so you can follow the beta channel and get each new version as soon as it is out. When an agent shows you a card, its explanation now appears as a chat message right above it, and a card that expired while you were away can still be answered. The Chrome extension finds Timon on any local port, says why a connection failed, and agents open their pages as tabs in your own window. An agent that keeps repeating the same tool call is warned, then stopped, instea

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.1.9` · **Nuevas versiones revisadas**: 6

- [`v0.1.15`](https://github.com/ai-timon/timon/releases/tag/v0.1.15) (2026-12-10) — Highlights On Windows, updates finish sooner and the interface appears about 12 seconds sooner after an update; the window also opens about a second and a half sooner at every launch. Settings › System › Updates has an Update channe...
- [`v0.1.14`](https://github.com/ai-timon/timon/releases/tag/v0.1.14) (2026-12-06) — Highlights A new Agents canvas: arrange workspaces as a circle, a line or an org chart, find any agent with a search, see live glints between agents at work, and give agents free names with capitals, spaces and emoji. A smoother cha...
- [`v0.1.13`](https://github.com/ai-timon/timon/releases/tag/v0.1.13) (2026-12-01) — Highlights Timon in Chrome: a side panel to talk to your agents, lend them a tab, annotate, compare, fill or watch pages, and let autonomous agents browse in a window of their own. Remote computer use: an agent running on a server c...
- [`v0.1.12`](https://github.com/ai-timon/timon/releases/tag/v0.1.12) (2026-12-01) — Highlights Computer use: let an agent control the desktop applications you allow. It reads windows through accessibility first, can work in the background, and you can watch its pointer glide to each click and stop it at any moment....
- [`v0.1.11`](https://github.com/ai-timon/timon/releases/tag/v0.1.11) (2026-11-24) — Highlights Windows: installing an update now asks for permission while Timon is still open, so it no longer closes and then seems to do nothing; saying No keeps Timon open. Fixed Windows: installing an update from the app now asks f...
- [`v0.1.10`](https://github.com/ai-timon/timon/releases/tag/v0.1.10) (2026-11-24) — Highlights When the mission fence blocks an agent, the chat names the folder and offers Allow for this agent , which opens it and restarts the mission; an agent can also be given extra folders, read-only or writable, from its page....

## Evidencia de la investigación

### ✅ Identidad
  - “Every agent has a role, its own skills and a memory that follows it from mission to mission.” — https://github.com/ai-timon/timon#readme
  - “The **orchestrator** splits the job into tasks and hands each one to the right agent: one codes, another reviews with a different model, a third merges.” — https://github.com/ai-timon/timon#readme
  - “Once it is running, check that everything is in place: ```bash timon doctor # checks the service, the backends and the paths timon backends # lists the agent CLIs Timon found ``` That's it: open Timon and say hi to your orchestrator.” — https://github.com/ai-timon/timon#readme

### ✅ Computadora propia
  - “**From source.** Clone this repository and follow [GETTING-STARTED.md](GETTING-STARTED.md): the daemon and the web app run on all three systems without the desktop app.” — https://github.com/ai-timon/timon#readme
  - “🎉 On a server without a screen, install the background service from the terminal: ```bash timon service install --dry-run # shows what will be installed timon service install ``` The [installation guide](https://docs.timon-ai.com/installation/overview) covers each system, remote access from your phone, updates and troubleshooting.” — https://github.com/ai-timon/timon#readme
  - “A built-in browser: isolated per mission, with annotations and recordings.” — https://github.com/ai-timon/timon#readme

### ✅ Memoria
  - “Every agent has a role, its own skills and a memory that follows it from mission to mission.” — https://github.com/ai-timon/timon#readme
  - “Memory that reaches the agent: a rule learned once is injected into the next mission.” — https://github.com/ai-timon/timon#readme

### ✅ Rutinas
  - “Routines, cron and webhook triggers, overnight series paced to your quotas.” — https://github.com/ai-timon/timon#readme

### ✅ Apps reales
  - “- Questions, plugins and show-and-tell go to [Discord](https://discord.gg/ZQGARNcpZ3).” — https://github.com/ai-timon/timon#readme
  - “A browser recording now shows a manual step when you act inside an embedded frame (a payment form, a captcha, a sign-in widget), and the learned skill pauses there and asks you to do that part yourself.” — https://github.com/ai-timon/timon/releases/tag/v0.1.9

### ✅ Coordinación
  - Sin evidencia directa en el README/web revisada.

### ✅ Aprobaciones
  - “The **orchestrator** splits the job into tasks and hands each one to the right agent: one codes, another reviews with a different model, a third merges.” — https://github.com/ai-timon/timon#readme
  - “- **Want to change the code?** Read [CONTRIBUTING.md](CONTRIBUTING.md): how to run the checks, and the rules a review looks at.” — https://github.com/ai-timon/timon#readme

### ✅ Desatendido
  - “🎉 On a server without a screen, install the background service from the terminal: ```bash timon service install --dry-run # shows what will be installed timon service install ``` The [installation guide](https://docs.timon-ai.com/installation/overview) covers each system, remote access from your phone, updates and troubleshooting.” — https://github.com/ai-timon/timon#readme
  - “**From source.** Clone this repository and follow [GETTING-STARTED.md](GETTING-STARTED.md): the daemon and the web app run on all three systems without the desktop app.” — https://github.com/ai-timon/timon#readme

## Puntuación

Grok Score: **77.8** · Tier **A** · ADN **100**

- **capacidad**: 76/100
- **autonomia**: 74/100
- **computadora**: 82/100
- **memoria**: 82/100
- **rutinas**: 84/100
- **equipo**: 90/100
- **confianza**: 90/100
- **producto**: 56/100

## Fortalezas

- Aprovecha suscripciones CLI existentes en vez de API keys, con enfoque local y coste marginal bajo
- Incluye revisión de código y aprobaciones antes de acciones delicadas, piezas correctas del listón
- Multiplataforma (Windows, macOS, Linux) con documentación y Discord desde el primer día

## Lo que le falta / riesgos

- Proyecto joven (964 estrellas) con historial corto frente a alternativas consolidadas
- Depende de suscripciones/CLIs de terceros (Claude, Antigravity, etc.) y sus cuotas
- Ecosistema de plugins todavía pequeño

## Comparación con el listón

Apunta al patrón correcto de 2026, pero hoy es solo una promesa sin historial frente a Grok Bot o a los coding agents consolidados.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/ai-timon/timon) · consultado 2026-12-10
- [README](https://github.com/ai-timon/timon#readme) · consultado 2026-12-10
- [Releases](https://github.com/ai-timon/timon/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
