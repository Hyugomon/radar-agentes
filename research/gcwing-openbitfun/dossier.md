# OpenBitFun — dossier de investigación

- **Repo**: https://github.com/openBitFun/OpenBitFun
- **Web oficial**: openbitfun.com
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 4796 · **Forks**: 333
- **Último push**: 2026-12-10T08:58:02Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 55/100
- **Tipo**: agent · **Categoría**: general

## Qué es

Workspace de agentes de escritorio con runtime Rust, capacidades de computer-use y equipos de agentes. Apunta a usuarios que quieren un agente generalista más allá del código.

> Workspace de agentes con computer-use.

## Nota de verificación

Revisión v1.0.11–v1.0.12 y README actual (openBitFun/OpenBitFun): añade aprobación de herramientas basada en modelo y desde móvil, memoria a largo plazo, cron/hooks y ejecución persistente en hosts remotos vía SSH. Sin equipo multi-bot ni identidad por bot.

## Release revisada

- **Tag**: [v2.0.0-beta.3](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.3)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v1.0.13 y beta pública v2.0.0-beta.1–beta.3: nueva generación 2.0 con superficies UI unificadas e instalador firmado para Windows.

**Impacto en la ficha**: Sube a 73.90 A (+0.75): Capacidad 78→80 y Producto 64→67 por el inicio de la beta pública 2.0.

> What's Changed fix(session): Use config IDs for token anchors by @wsp1911 in #4050 fix(installer): request elevation when the maintenance lock requires it by @kev1n77 in #4072 docs: announce OpenBitFun 2.0 public beta by @GCWing in #4083 chore(release): prepare 1.0.13 stable release by @wgqqqqq in #4082 fix(core): Backport compaction recovery and bounded image replay to 1.0 by @wsp1911 in #4107 fix(acp): synchronize model selection with session config by @guantw in #4103 fix(models): Stop offering image-service models as chat models by @wgqqqqq in #4110 perf(ci): cut 2.0 release packaging time by 41–59% with shared UI prebuild, lean split Rust cache, and crate-local LTO by @wgqqqqq in #4111 

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v1.0.12` · **Nuevas versiones revisadas**: 5

- [`v2.0.0-beta.3`](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.3) (2026-12-10, pre-release) — What's Changed fix(session): Use config IDs for token anchors by @wsp1911 in #4050 fix(installer): request elevation when the maintenance lock requires it by @kev1n77 in #4072 docs: announce OpenBitFun 2.0 public beta by @GCWing in...
- [`v2.0.0-beta.2`](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.2) (2026-12-08, pre-release) — What's Changed refactor(nsh-ui): unify frontend surfaces with shared components by @kev1n77 in #4081 fix(ci): sign and publish the Windows desktop installer by @kev1n77 in #4084 fix(nsh-ui): align desktop window chrome with scene to...
- [`v2.0.0-beta.1`](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.1) (2026-12-04, pre-release) — What's Changed fix(release): verify macOS icons with the pinned package CLI by @wgqqqqq in #4025 fix(editor): open relative Markdown links as workspace files by @kev1n77 in #4020 fix: retire Antigravity subscription imports by @wgqq...
- [`v1.0.13`](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13) (2026-12-04) — What's Changed fix(release): verify macOS icons with the pinned package CLI by @wgqqqqq in #4025 fix(editor): open relative Markdown links as workspace files by @kev1n77 in #4020 fix: retire Antigravity subscription imports by @wgqq...
- [`channel-v2-beta`](https://github.com/openBitFun/OpenBitFun/releases/tag/channel-v2-beta) (2026-12-10, pre-release) — Mutable updater pointer. Installable beta releases use immutable version tags.

## Evidencia de la investigación

### ❌ Identidad
  - “- **App Evolution**: Enable more people to shape software, from personal tools to versions tailored to a profession or industry.” — https://github.com/openBitFun/OpenBitFun#readme
  - “## Extend OpenBitFun with OpenBitFun **Customize the roles, tools, interface, and source code.** Start with an agent that fits your work, then extend the workspace around it: - **Build a specialist agent.** Choose a model, define its role, and equip it with the tools and workflows it needs for motion comic production, visual design, code review, or your own field.” — openbitfun.com
  - “OpenBitFun is a highly customizable, open-source agent workspace that keeps work moving your way.” — https://github.com/openBitFun/OpenBitFun#readme

### ✅ Computadora propia
  - “**Switch the device, switch the entire workspace.** Choose another connected computer in the desktop app, and the interface switches to that device's sessions, workspaces, files, and task status.” — https://github.com/openBitFun/OpenBitFun#readme
  - “File access, terminals, and workspace commands target that environment; the Agent Runtime stays on the OpenBitFun host.” — https://github.com/openBitFun/OpenBitFun#readme
  - “Move between your home computer, office computer, and server from the same app.” — https://github.com/openBitFun/OpenBitFun#readme

### ✅ Memoria
  - “Persistent sessions, interruption recovery, long-term memory, and support for extended tasks help keep work moving.” — https://github.com/openBitFun/OpenBitFun#readme
  - “**You can ask OpenBitFun's Code Agent to modify and extend OpenBitFun itself.** Learn more about [agent management](./docs/interactive-capabilities/capabilities/feature.agents.md), [Hooks and compatibility](./docs/features/agent-hooks.md), and the [product architecture](./docs/architecture/product-architecture.md).” — openbitfun.com
  - “## Built for sustained work The Rust Agent Runtime manages session state, context, and tool execution.” — openbitfun.com
  - “The Rust Agent Runtime manages session state, context, and tool execution. Persistent sessions, interruption recovery, long-term memory, and support for extended tasks help keep work moving.” — https://github.com/openBitFun/OpenBitFun#readme

### ✅ Rutinas
  - “</details> ## Turn everyday needs into useful apps Build a Git insights panel for a repository, a workspace for presentations, or a form that brings routine actions together.” — openbitfun.com
  - “fix(cron): stop retrying failed scheduled occurrences” — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.12

### ✅ Apps reales
  - “| | **Creative** | **Creation and customization.** Build Mini Apps or extend OpenBitFun's interface and capabilities to make the workspace your own.” — openbitfun.com
  - “See the [connection FAQ](./src/apps/relay-server/FAQ.md) for login, internet access, and self-hosting requirements.” — https://github.com/openBitFun/OpenBitFun#readme
  - “A private Relay requires a matching client build: see the [deployment guide](./src/apps/relay-server/README.md#for-community-developers-and-forks).” — https://github.com/openBitFun/OpenBitFun#readme

### ❌ Coordinación
  - Sin evidencia directa en el README/web revisada.

### ✅ Aprobaciones
  - “**Your phone is a remote controller.** Send instructions, check progress, and respond to approval requests from your phone or browser.” — https://github.com/openBitFun/OpenBitFun#readme
  - “Here are three directions we want to explore: - **Lights-Out Factory**: Plan and design during the day, let tasks continue on a server, and come back the next morning to review the results.” — openbitfun.com
  - “Send instructions, check progress, and respond to approval requests from your phone or browser.” — https://github.com/openBitFun/OpenBitFun#readme

### ✅ Desatendido
  - “Both paths use the online OpenBitFun identity service for sign-in; LAN mode is not an offline-login option.” — https://github.com/openBitFun/OpenBitFun#readme
  - “Tasks run on the selected host and keep going when you switch views or disconnect the phone.” — https://github.com/openBitFun/OpenBitFun#readme

## Puntuación

Grok Score: **73.9** · Tier **A** · ADN **78**

- **capacidad**: 80/100
- **autonomia**: 72/100
- **computadora**: 81/100
- **memoria**: 80/100
- **rutinas**: 76/100
- **equipo**: 55/100
- **confianza**: 78/100
- **producto**: 67/100

## Fortalezas

- Runtime Rust con app de escritorio pulida y multiplataforma
- Computer-use, agent teams y control remoto entre dispositivos
- Cuatro modos de harness y personalización hasta el código fuente

## Lo que le falta / riesgos

- Comunidad pequeña (~4,796 estrellas) frente a otros productos del lote
- Proyecto joven con poca validación externa
- Mini apps y marketplace aún en fase temprana

## Comparación con el listón

Apunta al espacio de agentes de escritorio con computer-use, pero con mucha menos tracción que OpenDesign o NanoClaw.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/openBitFun/OpenBitFun) · consultado 2026-12-10
- [Web oficial](openbitfun.com) · consultado 2026-12-10
- [README](https://github.com/openBitFun/OpenBitFun#readme) · consultado 2026-12-10
- [Releases](https://github.com/openBitFun/OpenBitFun/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
