# threebot — dossier de investigación

- **Repo**: https://github.com/swk-tools/threebot
- **Web oficial**: https://bot.swk.tools/
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 106 · **Forks**: 21
- **Último push**: 2026-12-10T23:57:44Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 72/100
- **Tipo**: assistant · **Categoría**: personal

## Qué es

Agentes personales que convierten un hilo de T3 Code en un bot con nombre, memoria y presencia en el móvil, reutilizando las suscripciones de IA que el usuario ya paga. Va dirigido a usuarios técnicos de T3 Code que quieren delegar tareas y rutinas desde el teléfono.

> Un hilo de T3 convertido en bot.

## Nota de verificación

README: bot con memoria Markdown, rutinas, subagentes, navegador de T3 con control y aprobaciones. Depende de T3 Code y corre en tu máquina.

## Release revisada

- **Tag**: [v0.1.45](https://github.com/swk-tools/threebot/releases/tag/v0.1.45)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.1.16–v0.1.45 (30 releases, repo migrado a swk-tools/threebot): máquinas enlazadas con failover automático, servidores MCP con OAuth, sincronización canónica .bot/skills/ entre Claude/Codex/Antigravity/Pi, parches de seguridad (GHSA-qm7q-q8h9-jg8q, GHSA-37g9-w4hg-h9qr, bloqueo de login), motor de temas, 8 idiomas y auto-update Windows con SHA-256.

**Impacto en la ficha**: Sube a 78.30 A (+4.95): Producto 54→66, Capacidad 64→72, Computadora 65→72 y Autonomía 66→72 tras un ciclo intenso de 30 releases.

> v0.1.45 · 2 changes from 1 contributor Pick a model and its effort in one click. The chat composer now shows the current model, effort, and Fast state right under the input. Open it, hover a model, and click one of its signal-style effort bars to switch both at once (or use arrow keys). Effort and permissions are smooth sliders (Supervised → Full access), Fast is a one-click toggle (including Codex's Fast tier), everything else stays under All options, and side-chat changes stay scoped to that chat. Plus 1 more change. Full changelog What's Changed feat(web): pick model and effort in one click from the composer by @n1stal in #302 release: Threebot v0.1.45 by @n1stal in #312 Full Changelog : 

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.1.15` · **Nuevas versiones revisadas**: 30

- [`v0.1.45`](https://github.com/swk-tools/threebot/releases/tag/v0.1.45) (2026-12-10) — **v0.1.45** · 2 changes from 1 contributor - **Pick a model and its effort in one click.** The chat composer now shows the current model, effort, and Fast state right under the input. Open it, hover a model, and click one of its sig...
- [`v0.1.44`](https://github.com/swk-tools/threebot/releases/tag/v0.1.44) (2026-12-10) — **v0.1.44** · 6 changes from 1 contributor - **One-click verified Windows updates.** Windows `.exe` installs can now update in-app with SHA-256 verification against `SHA256SUMS-windows` and a clean detached installer launch, alongsi...
- [`v0.1.43`](https://github.com/swk-tools/threebot/releases/tag/v0.1.43) (2026-12-10) — **v0.1.43** · 2 changes from 1 contributor - **Unified Settings layout on desktop & mobile.** Shared one clean Settings navigation across screens with the real Usage limits pane on desktop, Privacy folded into General, Language and...
- [`v0.1.42`](https://github.com/swk-tools/threebot/releases/tag/v0.1.42) (2026-12-10) — **v0.1.42** · 8 changes from 2 contributors - **Skills sync across harnesses.** Bots now keep skills in a canonical `.bot/skills/` folder that projects cleanly to Claude, Codex, Antigravity, and Pi. - **Streamlined Settings → Appear...
- [`v0.1.41`](https://github.com/swk-tools/threebot/releases/tag/v0.1.41) (2026-12-10) — **v0.1.41** · 31 changes from 2 contributors - **Themes & customization.** Added a T3-parity theme engine with Open VSX browsing, VS Code JSONC import, typography controls, and sanitized custom CSS. - **8 languages & live visualizat...
- [`v0.1.40`](https://github.com/swk-tools/threebot/releases/tag/v0.1.40) (2026-12-09) — **v0.1.40** · 9 changes from 2 contributors - **Native Bot skills inspector.** Bot Details › Skills now gives each Bot a dedicated skills page with cross-harness visibility and `.pi/skills` export/import parity, thanks to @cristianb...
- [`v0.1.39`](https://github.com/swk-tools/threebot/releases/tag/v0.1.39) (2026-12-09) — **v0.1.39** · 2 changes from 1 contributor - **Every MCP server shows its logo.** MCP settings, sign-in banners and dialogs, the copy-from-machine list and chat sign-in cards now show each server's real logo, with a clean glyph when...
- [`v0.1.38`](https://github.com/swk-tools/threebot/releases/tag/v0.1.38) (2026-12-08) — **v0.1.38** · 3 changes from 1 contributor - **Every T3 Code card, answered here.** When an agent asks to link a machine, move its thread to another machine or send a feedback report, Threebot shows the card and answers it with T3 C...
- [`v0.1.37`](https://github.com/swk-tools/threebot/releases/tag/v0.1.37) (2026-12-08) — **v0.1.37** · 11 changes from 3 contributors - **Faster everywhere.** Threebot starts with a third less code, installs offline 28% smaller, serves the Bot list from memory with compressed API replies, and streams chats with one rend...
- [`v0.1.36`](https://github.com/swk-tools/threebot/releases/tag/v0.1.36) (2026-12-07) — **v0.1.36** · 18 changes from 2 contributors - **Machines that work together.** Threebot installs on your machines link up, hand threads to each other and fail over when one goes offline. - **Export and import Bots.** Move a Bot to...
- [`v0.1.35`](https://github.com/swk-tools/threebot/releases/tag/v0.1.35) (2026-12-06) — **v0.1.35** · 7 changes from 2 contributors - **Faster app and long chats.** Chat data is compressed and earlier messages load as you scroll up, keeping your place. - **Drag Bots between sidebar sections** on desktop, including back...
- [`v0.1.34`](https://github.com/swk-tools/threebot/releases/tag/v0.1.34) (2026-12-05) — **v0.1.34** · 3 changes from 1 contributor - **Steadier tests.** Two flaky tests now pass reliably, and release-note highlights keep the wording they were written with. - **Windows launcher dependency update.** The Windows launcher...
- [`v0.1.33`](https://github.com/swk-tools/threebot/releases/tag/v0.1.33) (2026-12-05) — **v0.1.33** · 5 changes from 1 contributor - **MCP servers in Threebot.** Add, edit and turn on or off T3 Code's MCP servers in Settings, with tokens kept write-only. - **Sign in from Threebot.** Servers that need sign-in show a Sig...
- [`v0.1.32`](https://github.com/swk-tools/threebot/releases/tag/v0.1.32) (2026-12-05) — **v0.1.32** · 2 changes from 1 contributor - **Simpler Bot creation.** New Bots need just a name and one tap; everything else is under More options. ### Plus 1 more change. <details> <summary>Full changelog</summary> ## What's Chang...
- [`v0.1.31`](https://github.com/swk-tools/threebot/releases/tag/v0.1.31) (2026-12-05) — **v0.1.31** · 3 changes from 1 contributor - **Security fix.** Updates the HTML sanitizer to close a template bypass (GHSA-qm7q-q8h9-jg8q). ### Plus 2 more changes. <details> <summary>Full changelog</summary> ## What's Changed * Add...
- [`v0.1.30`](https://github.com/swk-tools/threebot/releases/tag/v0.1.30) (2026-12-04) — **v0.1.30** · 2 changes from 2 contributors - **A shorter Bot menu.** The Bot menu is down to seven lines, and **Move to** and **More** open beside it on hover instead of listing every section. (#181, by @mertbozkir) - **See which B...
- [`v0.1.29`](https://github.com/swk-tools/threebot/releases/tag/v0.1.29) (2026-12-04) — **v0.1.29** · 2 changes from 2 contributors - **Mentions keep up on phone keyboards.** Typing a Bot's name after `@` on Android and other mobile keyboards keeps filtering the suggestion list as you type, instead of closing it on the...
- [`v0.1.28`](https://github.com/swk-tools/threebot/releases/tag/v0.1.28) (2026-12-04) — **v0.1.28** · 4 changes from 3 contributors - **Profiles keep to themselves.** Each profile's secrets, token and folder stay out of other profiles' reach, and deleting a profile never touches Personal's secrets. (#175, by @vsex7) -...
- [`v0.1.27`](https://github.com/swk-tools/threebot/releases/tag/v0.1.27) (2026-12-03) — **v0.1.27** · 2 changes from 2 contributors - **Prices read as prices.** Amounts like `1.500 $` or `50–80 $` stay plain text with their links, instead of turning into a formula. (#172, by @mertbozkir) - **Messages read as written.**...
- [`v0.1.26`](https://github.com/swk-tools/threebot/releases/tag/v0.1.26) (2026-12-03) — **v0.1.26** · 2 changes from 1 contributor - **Live updates come back after you go offline.** When your connection returns, Threebot reopens its live stream, so new messages show up again without reloading. (#170, reported by @barol...
- [`v0.1.25`](https://github.com/swk-tools/threebot/releases/tag/v0.1.25) (2026-12-03) — **v0.1.25** · 5 changes from 2 contributors - **Security fix: login lockout can't be dodged.** Repeated wrong passwords now lock out the real client, so a forged X-Forwarded-For header can no longer skip the lockout or lock someone...
- [`v0.1.24`](https://github.com/swk-tools/threebot/releases/tag/v0.1.24) (2026-12-02) — **v0.1.24** · 2 changes from 2 contributors - **Search picks up where you left off.** Reopening Search selects your last query, so typing a new one replaces it right away. - **One damaged Bot no longer breaks the rest.** A malformed...
- [`v0.1.23`](https://github.com/swk-tools/threebot/releases/tag/v0.1.23) (2026-12-02) — **v0.1.23** · 2 changes from 2 contributors - **A broken settings file no longer locks you out.** If settings.json can't be read, the app still opens on default settings and leaves the file untouched until you fix it, and settings s...
- [`v0.1.22`](https://github.com/swk-tools/threebot/releases/tag/v0.1.22) (2026-12-02) — **v0.1.22** · 2 changes from 1 contributor - **Security fix.** Updates the WebSocket library to close a memory exhaustion issue (GHSA-37g9-w4hg-h9qr). ### Plus 1 more change. <details> <summary>Full changelog</summary> ## What's Cha...
- [`v0.1.21`](https://github.com/swk-tools/threebot/releases/tag/v0.1.21) (2026-12-01) — **v0.1.21** · 2 changes from 2 contributors - **Every section in the pickers.** Sections a Bot or Room already uses now show up in "Move to", New Bot and Room menus, even when they were never saved in settings. - **A Bot's threads i...
- [`v0.1.20`](https://github.com/swk-tools/threebot/releases/tag/v0.1.20) (2026-11-29) — **v0.1.20** · 4 changes from 2 contributors - **Avatars keep their material.** Glass and fluffy avatars look the same in the sidebar as they do at full size. - **Secret cards with several fields.** When an agent asks for several val...
- [`v0.1.19`](https://github.com/swk-tools/threebot/releases/tag/v0.1.19) (2026-11-29) — **v0.1.19** · 7 changes from 3 contributors - **Message times.** Every message shows when it was sent, and a divider marks where each day starts. - **Full screen.** A new Full screen switch hides the status bar so chats get the whol...
- [`v0.1.18`](https://github.com/swk-tools/threebot/releases/tag/v0.1.18) (2026-11-28) — **v0.1.18** · 8 changes from 2 contributors - **Avatar materials and live states.** Choose Flat, Fluffy, or Glass for object avatars and see when a Bot is thinking, working, waiting for you, blocked, or done. - **Work overview.** Se...
- [`v0.1.17`](https://github.com/swk-tools/threebot/releases/tag/v0.1.17) (2026-11-27) — ## Upgrading Threebot now leaves global Codex and Claude instructions alone by default. Set `THREEBOT_ALLOW_GLOBAL_CONFIG=1` to let Threebot manage the **Chats can give permissions** block and add Codex trust entries for Bot folders...
- [`v0.1.16`](https://github.com/swk-tools/threebot/releases/tag/v0.1.16) (2026-11-25) — ## What's Changed * Run the check gate in parallel jobs: CI from about 4m47s to 2m09s by @mertbozkir in https://github.com/RokaSwK/threebot/pull/111 * Answer a pending question from the chat box by @mertbozkir in https://github.com/...

## Evidencia de la investigación

### ✅ Identidad
  - “The rest of a personal agent Say it once Tell a Bot to do something every weekday at 8 and it becomes a routine.” — https://bot.swk.tools/
  - “It does what a personal assistant does, faster, and runs your other threads for you.” — https://github.com/RokaSwK/threebot#readme
  - “Threebot turns one long-lived T3 thread into someone you can message: a Bot with a face, a memory and a place on your phone.” — https://github.com/RokaSwK/threebot#readme

### ✅ Computadora propia
  - “## What's in it **On top of T3 Code** | In Threebot | In T3 Code | |---|---| | A Bot | A long-lived thread in its own project | | Subagents | T3 subagents and delegated threads | | Routines | Scheduled tasks | | A Bot's computer | The T3 browser, with Take control | | The model in Bot details | Your T3 providers | Everything stays a normal T3 thread, so you can open any of it in T3 Code at any time.” — https://bot.swk.tools/
  - “## How it works The browser app talks only to a small Node gateway, and the gateway talks to T3 Code.” — https://bot.swk.tools/
  - “The threads, subagents, scheduled tasks, browser, secure requests and MCP tools are all theirs.” — https://github.com/RokaSwK/threebot#readme

### ✅ Memoria
  - “- **Memory.** Each Bot keeps a Markdown memory file it updates as it learns, plus one shared by all your Bots.” — https://github.com/RokaSwK/threebot#readme
  - “You can read and edit both in the Memory tab.” — https://github.com/RokaSwK/threebot#readme
  - “Threebot turns one long-lived T3 thread into someone you can message: a Bot with a face, a memory and a place on your phone.” — https://github.com/RokaSwK/threebot#readme

### ✅ Rutinas
  - “## What's in it **On top of T3 Code** | In Threebot | In T3 Code | |---|---| | A Bot | A long-lived thread in its own project | | Subagents | T3 subagents and delegated threads | | Routines | Scheduled tasks | | A Bot's computer | The T3 browser, with Take control | | The model in Bot details | Your T3 providers | Everything stays a normal T3 thread, so you can open any of it in T3 Code at any time.” — https://bot.swk.tools/
  - “The threads, subagents, scheduled tasks, browser, secure requests and MCP tools are all theirs.” — https://github.com/RokaSwK/threebot#readme
  - “Y You Ship Ask Ship Ship Idle Details Library Computer Model Opus 5.5 Medium Lineage Ship Routines Say "every weekday at 8" to make one.” — https://bot.swk.tools/

### ✅ Apps reales
  - “- **Connected apps.** Gmail, GitHub, Slack and the rest, powered by [Executor](https://executor.sh), if you run it.” — https://github.com/RokaSwK/threebot#readme
  - “Gmail, Calendar, Linear, GitHub, Slack, Notion, Stripe: connect the ones a Bot should work with.” — https://bot.swk.tools/
  - “Connected apps run through [Executor](https://executor.sh).” — https://github.com/RokaSwK/threebot#readme

### ✅ Coordinación
  - “## What's in it **On top of T3 Code** | In Threebot | In T3 Code | |---|---| | A Bot | A long-lived thread in its own project | | Subagents | T3 subagents and delegated threads | | Routines | Scheduled tasks | | A Bot's computer | The T3 browser, with Take control | | The model in Bot details | Your T3 providers | Everything stays a normal T3 thread, so you can open any of it in T3 Code at any time.” — https://bot.swk.tools/
  - “Inbox Paying: Ana, Ravi (Team), Mina, Jonas (Pro).” — https://bot.swk.tools/
  - “It isn't affiliated with or endorsed by its team.” — https://bot.swk.tools/

### ✅ Aprobaciones
  - Sin evidencia directa en el README/web revisada.

### ❌ Desatendido
  - “`threebot up` asks T3 Code for a token, starts Threebot as a background service (launchd on macOS, systemd on Linux) and prints its address, <http://127.0.0.1:3780>.” — https://github.com/RokaSwK/threebot#readme
  - “It connects to T3 Code and starts in the background.” — https://bot.swk.tools/

## Puntuación

Grok Score: **78.3** · Tier **A** · ADN **90**

- **capacidad**: 72/100
- **autonomia**: 72/100
- **computadora**: 72/100
- **memoria**: 90/100
- **rutinas**: 90/100
- **equipo**: 90/100
- **confianza**: 90/100
- **producto**: 66/100

## Fortalezas

- Convierte un hilo persistente en un bot con memoria, cara propia y acceso desde la PWA
- Rutinas programadas, subagentes, conexión de apps y bóveda de credenciales en un producto pequeño
- Reutiliza suscripciones existentes en vez de revender tokens, con coste marginal casi nulo

## Lo que le falta / riesgos

- Cuatro días de vida y 106 estrellas: sin usuarios, tests ni historial de estabilidad
- Dependencia total de T3 Code y de sus planes, con riesgo de rotura por cambios ajenos
- Ecosistema inexistente y documentación limitada al README

## Comparación con el listón

Aporta una idea original de 'bot como hilo' frente a asistentes personales como Mercury, pero a día de hoy no es comparable con ningún producto establecido.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/swk-tools/threebot) · consultado 2026-12-10
- [Web oficial](https://bot.swk.tools/) · consultado 2026-12-10
- [README](https://github.com/swk-tools/threebot#readme) · consultado 2026-12-10
- [Releases](https://github.com/swk-tools/threebot/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
