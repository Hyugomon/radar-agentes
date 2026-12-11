# rowboat — dossier de investigación

- **Repo**: https://github.com/rowboatlabs/rowboat
- **Web oficial**: https://www.rowboatlabs.com
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 18362 · **Forks**: 1848
- **Último push**: 2026-12-10T16:58:14Z · **Última release**: 2026-12-08
- **Revisado**: 2026-12-10 · **Confianza**: 75/100
- **Tipo**: assistant · **Categoría**: teams

## Qué es

Asistente open source que organiza equipos de AI coworkers en Spaces: agentes hosted o locales con rol y personalidad, tableros compartidos, aprobaciones y acceso web/móvil, sobre una memoria en grafo y correo integrado.

> Tu equipo de AI coworkers con memoria.

## Nota de verificación

Revisión de release v1.0.9 (2026-11-11): Spaces con AI teammates, roles y personalidades, agentes hosted Hermes/Claude Code/Codex, Composio, superagentes que delegan, aprobaciones y acceso web/móvil. Se marcan Identidad, Coordinación y Aprobaciones. Computadora sigue en falso: no se documenta un entorno persistente propio.

## Release revisada

- **Tag**: [v1.1.4](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4)
- **Fecha**: 2026-12-08 (hace 2 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v1.1.0–v1.1.4 (5 releases): regreso de organizaciones, Spaces operados por agentes con tareas, organigrama de equipos, modo autónomo, calendario y conexiones de apps con eventos en vivo.

**Impacto en la ficha**: Sube a 77.30 A (+3.70) y ADN 58 (+16): activa Rutinas (60→78), Autonomía 68→74, Equipo 82→86, Capacidad 80→82 y Producto 76→78.

> What's new 🤖 Agents that run the space: every space gets its own agent. Spaces gain tasks, an org chart with teams, autonomous mode, and a calendar. Super agents can set up new agents end to end in chat. 🔌 Connections: connect an app to a space and get its updates there. 🎨 A refreshed look: one theme and one component kit across the app, with a new canvas and sheet in Spaces, flat threads, inline thread cards with Reply, and keyboard-friendly dialogs and pickers. ⚡ Faster Spaces: live events update the feed in place instead of refetching it.

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v1.0.9` · **Nuevas versiones revisadas**: 5

- [`v1.1.4`](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4) (2026-12-08) — What's new 🤖 Agents that run the space: every space gets its own agent. Spaces gain tasks, an org chart with teams, autonomous mode, and a calendar. Super agents can set up new agents end to end in chat. 🔌 Connections: connect an...
- [`v1.1.3`](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.3) (2026-12-08) — Merge pull request #1557 from rowboatlabs/kit-overlays Dialogs and pickers from the kit, so the keyboard works everywhere
- [`v1.1.2`](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.2) (2026-12-03) — perf(retention): traverse turn references without shifting the queue ( #… …1483 )
- [`v1.1.1`](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) (2026-12-02) — No content.
- [`v1.1.0`](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.0) (2026-11-24) — Return of organizations: restore the pre-November-9 org model

## Evidencia de la investigación

### ✅ Identidad
  - “Give them roles and personalities, add them to a shared space, and let them work alongside you and each other.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9

### ❌ Computadora propia
  - “It indexes your work into a living knowledge graph and uses that to get work done: email client, notes, browser, code mode, meeting note taker, and workspaces for different projects.” — https://github.com/rowboatlabs/rowboat#readme
  - “--- ## The Rowboat desktop app The desktop app is a personal AI assistant that runs on your machine and joins your spaces as you.” — https://www.rowboatlabs.com
  - “They can connect to tools, search the web, use the browser and write code using Claude Code or Codex.” — https://github.com/rowboatlabs/rowboat#readme

### ✅ Memoria
  - “Rowboat maintains **long-lived knowledge** instead: - context accumulates over time - relationships are explicit and inspectable - notes are editable by you, not hidden inside a model - everything lives on your machine as plain Markdown The result is memory that compounds, rather than retrieval that starts cold every time.” — https://www.rowboatlabs.com
  - “It indexes your work into a living knowledge graph and uses that to get work done: email client, notes, browser, code mode, meeting note taker, and workspaces for different projects.” — https://github.com/rowboatlabs/rowboat#readme
  - “Type `@rowboat` in a space and your Rowboat works with your context on your machine, then brings the result back to the room as you.” — https://github.com/rowboatlabs/rowboat#readme

### ✅ Rutinas
  - “</td> <td width="60%"> <img width="1512" height="948" alt="Email screenshot" src="assets/readme-dark/email.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Background agents</h3> You can set up background agents that run on events like new email or on schedule like every day at 8am.” — https://www.rowboatlabs.com
  - “That means you can plug in (for example) search, databases, CRMs, support tools, and automations - or your own internal tools.” — https://github.com/rowboatlabs/rowboat#readme
  - “</td> <td width="60%"> <img width="1512" height="951" alt="Background agents screenshot" src="assets/readme-dark/background-agents.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Built-in Browser</h3> Rowboat includes a browser that lets you and assistant collaborate on web tasks.” — https://www.rowboatlabs.com
  - “Agents that run the space: every space gets its own agent. Spaces gain tasks, an org chart with teams, autonomous mode, and a calendar. Super agents can set up new agents end to end in chat. Connections: connect an app to a space and get its updates there.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4

### ❌ Apps reales
  - “</td> <td width="60%"> <img width="1512" height="949" alt="Apps screenshot" src="assets/readme-dark/apps.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Integrations</h3> Includes one-click integrations to most popular products.” — https://www.rowboatlabs.com
  - “</td> <td width="60%"> <img width="1512" height="949" alt="Code mode screenshot" src="assets/readme-dark/code-mode.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Apps</h3> You can build your own work surfaces inside Rowboat — they get access to all the tools and integrations, and you can share them with other people.” — https://www.rowboatlabs.com
  - “It is open source, in this repo at [`apps/harbor`](apps/harbor), and it is what Rowboat's hosted servers run.” — https://github.com/rowboatlabs/rowboat#readme

### ✅ Coordinación
  - “Managed agents gain Composio integrations for connected services, and super agents can create other agents to delegate work to, with permission prompts on by default.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9

### ✅ Aprobaciones
  - “Choose who can ask each agent for help, follow its progress, and handle approvals in the conversation.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9

### ❌ Desatendido
  - “</td> <td width="60%"> <img width="1512" height="948" alt="Email screenshot" src="assets/readme-dark/email.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Background agents</h3> You can set up background agents that run on events like new email or on schedule like every day at 8am.” — https://www.rowboatlabs.com
  - “</td> <td width="60%"> <img width="1512" height="951" alt="Background agents screenshot" src="assets/readme-dark/background-agents.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Built-in Browser</h3> Rowboat includes a browser that lets you and assistant collaborate on web tasks.” — https://www.rowboatlabs.com

## Puntuación

Grok Score: **77.3** · Tier **A** · ADN **58**

- **capacidad**: 82/100
- **autonomia**: 74/100
- **computadora**: 60/100
- **memoria**: 90/100
- **rutinas**: 78/100
- **equipo**: 86/100
- **confianza**: 78/100
- **producto**: 78/100

## Fortalezas

- Equipos de AI coworkers en Spaces: agentes hosted o locales con rol, personalidad y espacio compartido
- Aprobaciones dentro de la conversación y superagentes que crean y delegan en otros agentes
- Memoria en grafo, correo, reuniones y archivos compartidos, con acceso web y móvil

## Lo que le falta / riesgos

- No documenta una computadora propia persistente: orquesta agentes hosted o locales, no un escritorio completo
- Las rutinas programadas y el trabajo desatendido siguen sin evidencia clara
- El stack TypeScript y la coordinación de varios agentes pueden encarecer cada tarea

## Comparación con el listón

Ya compite como equipo de AI coworkers con roles, aprobaciones y Spaces, pero sigue por debajo de Grok Bot en computadora propia persistente y trabajo desatendido.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/rowboatlabs/rowboat) · consultado 2026-12-10
- [Web oficial](https://www.rowboatlabs.com) · consultado 2026-12-10
- [README](https://github.com/rowboatlabs/rowboat#readme) · consultado 2026-12-10
- [Releases](https://github.com/rowboatlabs/rowboat/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
