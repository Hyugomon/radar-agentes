# OpenMausBot — dossier de investigación

- **Repo**: https://github.com/milind-soni/OpenMausBot
- **Web oficial**: https://www.mausbot.com/
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 31769 · **Forks**: 4540
- **Último push**: 2026-12-10T23:14:29Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 62/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Alternativa open source a Grok Bot: un equipo de bots con nombre en una app de chat, cada uno con personalidad, modelo, computadora virtual y apps conectadas, ejecutando Claude o Codex por debajo; para quien quiere su propio equipo de agentes self-hosted.

> Cada bot con su propia computadora.

## Nota de verificación

README: cada bot tiene personalidad, modelo, computadora y apps; memoria y rutinas por bot; equipos y group chats; aprobaciones. Corre en tu máquina, así que no es 24/7 salvo que lo pongas en un VPS.

## Release revisada

- **Tag**: [v0.1.201](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.201)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.1.178–v0.1.201 (18 releases): Script Skill Burgers y rutinas en script, modo unificado equipo local + My Cloud en servidores propios, Local Apps instalables, Claude Agent SDK oficial, Grok Build + SuperGrok y fix de seguridad en conectores de red.

**Impacto en la ficha**: Sube a 85.15 S (+2.35) y completa ADN 100/100 (8/8): activa Desatendido al confirmar servidores Cloud propios con rutinas; Producto 72→77, Capacidad 80→83, Autonomía 77→80, Computadora 83→85, Rutinas 90→92 y Confianza 90→92.

> Before you update Rolling back: remove script routines first. This release writes the same data format as 0.1.200, so going back is safe, but 0.1.200 and older run a script routine as a plain AI routine on every tick. Connected apps on a Cloud. Clouds that re-registered with Composio after the Dec 3 service-address change kept a new, empty user. On those Clouds, reconnect the apps (or ask us to re-link them). Bots can no longer remove an app's connection. Skill Finder. Every bot's skills now live on one page, Skill Finder in the sidebar. "Manage all skills" in a bot's Skills settings opens it. Shorter replies. Bots now answer short and scannable by default. Operators: leave OMB_EXTENSION_IDS

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.1.177` · **Nuevas versiones revisadas**: 18

- [`v0.1.201`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.201) (2026-12-10) — ## Before you update - **Rolling back: remove script routines first.** This release writes the same data format as 0.1.200, so going back is safe, but 0.1.200 and older run a script routine as a plain AI routine on every tick. - **C...
- [`v0.1.200`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.200) (2026-12-09) — ## Before you update - **Safe to roll back.** Going back to 0.1.199 on the same data folder is safe: this release can read a newer storage format, but it still writes the one 0.1.199 reads. - **The bot panel is redesigned in Simple...
- [`v0.1.199`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.199) (2026-12-08) — ## Before you update - **Office network connector security fix.** Allow-list entries written with leading zeros (for example `10.01.2.0/24`) now fail closed. The Cloud side is fixed as soon as your Cloud updates. If your office runs...
- [`v0.1.198`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.198) (2026-12-06) — ## What's new in 0.1.198 ### New - **Script Skill Burgers.** A bot can save a repeatable job as a short program inside a skill and run it by name, stopping only where it needs your judgement. (#8736) - **Long jobs on a cloud compute...
- [`v0.1.197`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.197) (2026-12-05) — ## What's new in 0.1.197 A fix release for servers of your own. ### Fixes - **A Cloud with many routines no longer freezes.** A check that ran for every routine line of a conversation, and again for every conversation in a list, lis...
- [`v0.1.196`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.196) (2026-12-05) — ## What's new in 0.1.196 ### Grok (SuperGrok) is back - **Grok (SuperGrok) is back, next to Grok Build.** If you pay for SuperGrok or SuperGrok Heavy, Grok Build may treat your account as free and refuse it. Grok (SuperGrok) runs th...
- [`v0.1.195`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.195) (2026-12-04) — ## What's new in 0.1.195 ### Claude on the official Claude Agent SDK - **Claude bots now run on Anthropic's official Claude Agent SDK,** using the Claude Code you installed. Existing Claude bots keep working with no setup, and their...
- [`v0.1.194`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.194) (2026-12-04) — ## What's new in 0.1.194 ### Grok Build - **Grok and Cursor are now one engine: Grok Build.** It runs on the official SDK, which comes with the app, so there's nothing to install. - **Set it up fresh.** Go to Settings → AI → Grok Bu...
- [`v0.1.193`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.193) (2026-12-03) — ## What's new in 0.1.193 ### Sign-ins that follow the providers' rules - **Gemini and Antigravity sign in only through Google's official CLIs.** MausBot never reads or reuses Google sign-in tokens. Antigravity runs on Google's `agy`...
- [`v0.1.192`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.192) (2026-12-02) — ## What's new in 0.1.192 ### Faster everywhere - **The app starts faster and does less in the background.** The main download is about 200 kB smaller. Screens that are rarely used, such as calls, search, image preview and the Cloud...
- [`v0.1.190`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.190) (2026-12-01) — ## What's new in 0.1.190 **Fixed: the desktop app opening to a pairing screen.** Since 0.1.186, on some computers (mostly Windows) the app's own window could open on "Connect to …" / "this browser is not signed in", and bots set to...
- [`v0.1.187`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.187) (2026-11-29) — ## What's new in 0.1.187 ### Chats and rooms - **Clicking a room reopens the thread you last read there,** beside its feed. - **⌘⇧K / Ctrl+Shift+K starts fresh** in the current conversation. - **Type `/compact` or `/context`** in a...
- [`v0.1.186`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.186) (2026-11-27) — ## What's new in 0.1.186 ### Apps - **Four sample apps to try:** Ledger, Cohorts, Corridor and Rowfall are in your apps list. Each is marked Sample and can be removed for good. - **Add to Desktop:** put a saved app on your Desktop f...
- [`v0.1.184`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.184) (2026-11-26) — ## What's new in 0.1.184 ### Bots and pages - **Local apps.** Save a page a bot made as an app and open it in its own window without the chat. To install one on your computer, open the app, then choose Install on this computer from...
- [`v0.1.182`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.182) (2026-11-26) — ## What's new in 0.1.182 ### Bots and work - **This computer and My Cloud, together.** If you have a personal Cloud, bots on this computer and on your Cloud show in one list, know about each other and can hand each other work. A one...
- [`v0.1.181`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.181) (2026-11-25) — ## What's new in 0.1.181 ### Bots and work - **Skills on all your bots.** Put a skill on every one of your bots in one step, from the Skills list or by asking your Chief. Bots made later get it too, each bot can switch it off, and a...
- [`v0.1.180`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.180) (2026-11-24) — ## What's new in 0.1.180 ### Bots and work - **Skill Burger is a small pill in chat.** It stays closed while the bot works; tap it to see the steps. Every saved burger now works in every chat and with every bot (existing ones are mo...
- [`v0.1.178`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.178) (2026-11-23) — ## What's new in 0.1.178 ### Bots and work - **Skill Burger.** While a bot works, a small card in the chat's corner stacks one layer for each real step it takes: an app action, a command that changed something, a file it wrote, a pa...

## Evidencia de la investigación

### ✅ Identidad
  - “Every bot in the sidebar is a real agent — Claude or Codex running locally under the hood — with its own personality, its own model, its own cloud computer, and its own connected apps.” — https://github.com/milind-soni/OpenMausBot#readme

### ✅ Computadora propia
  - “Every bot can get its own Linux computer in the cloud, with a desktop you can watch live while it works and take over at any time.” — https://www.mausbot.com/

### ✅ Memoria
  - “memory of its thread, model, computer, and apps” — https://github.com/milind-soni/OpenMausBot#readme

### ✅ Rutinas
  - “Schedules (routines) can run once, on selected weekdays, or every 5–1,440 minutes, using either a bot's configured model/computer or the Cloud VM runner.” — https://www.mausbot.com/

### ✅ Apps reales
  - “A one-click marketplace over Composio Sessions: Gmail, Slack, GitHub, Notion, Linear and hundreds more.” — https://github.com/milind-soni/OpenMausBot#readme

### ✅ Coordinación
  - “OpenMausBot is the open-source version of that shape: a team of agents in a chat app, each with its own model, its own computer and its own connected apps.” — https://github.com/milind-soni/OpenMausBot#readme

### ✅ Aprobaciones
  - “A permission broker turns every risky action into a decision you make, for cloud and local computers alike.” — https://www.mausbot.com/

### ✅ Desatendido
  - “To keep working independently of your laptop, you need an always-on host, such as a separately configured server or the optional paid MausBot Cloud workspace.” — https://www.mausbot.com/
  - “A fix release for servers of your own. A Cloud with many routines no longer freezes.” — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.197
  - “This computer and My Cloud, together. If you have a personal Cloud, bots on this computer and on your Cloud show in one list, know about each other and can hand each other work.” — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.182

## Puntuación

Grok Score: **85.15** · Tier **S** · ADN **100**

- **capacidad**: 83/100
- **autonomia**: 80/100
- **computadora**: 85/100
- **memoria**: 90/100
- **rutinas**: 92/100
- **equipo**: 90/100
- **confianza**: 92/100
- **producto**: 77/100

## Fortalezas

- Es lo más cercano al listón del lote: bots con nombre, computadora propia, apps conectadas y aprobaciones
- Self-hosted, bring-your-own-agent y multiplataforma (macOS, Windows, Ubuntu)
- Tracción muy rápida: 31,769 estrellas en unos tres meses

## Lo que le falta / riesgos

- Solo tres meses de vida y sin historial de estabilidad ni gobernanza
- Depende de Claude y Codex como motores, sin agentes propios
- Electron más una VM por bot implica peso y coste de recursos

## Comparación con el listón

El clon open source más fiel a Grok Bot del lote; le falta madurez y motores propios para igualarlo.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/milind-soni/OpenMausBot) · consultado 2026-12-10
- [Web oficial](https://www.mausbot.com/) · consultado 2026-12-10
- [README](https://github.com/milind-soni/OpenMausBot#readme) · consultado 2026-12-10
- [Releases](https://github.com/milind-soni/OpenMausBot/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
