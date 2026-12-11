# cubebot — dossier de investigación

- **Repo**: https://github.com/vicotrbb/cubebot
- **Web oficial**: https://cubebot.io
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 173 · **Forks**: 12
- **Último push**: 2026-12-10T18:33:18Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 62/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Plataforma self-hosted para un equipo de agentes persistentes: cada uno con memoria, workspace y computadora aislada (KVM o contenedor), salas, equipos, tareas, rutinas, conectores y aprobaciones.

> Agentes persistentes en tu propia infraestructura.

## Nota de verificación

README: plataforma self-hosted con agentes persistentes, sandbox KVM/contenedor, salas, equipos, orquestador, rutinas, conectores, voz, grants y auditoría. Instalación técnica con Docker o Kubernetes.

## Release revisada

- **Tag**: [v0.8.0](https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.5.4–v0.8.0 (12 releases): watchdog administrativo para trabajo riesgoso, monitoreo de sandboxes/pods, roles/grupos RBAC y seguridad de cuenta, 9 conectores nuevos + Ollama/OpenAI-compatible y estabilidad en ejecuciones largas con telemetría de caché.

**Impacto en la ficha**: Sube a 85.50 S (+1.65): Producto 65→70, Confianza 90→93, Capacidad 84→86 y Autonomía 78→80.

> What's Changed Record each response's stage and cache writes in usage_events by @vicotrbb in #199 Agent bug fixes: cut-off replies, dropped streams, bash env, argument errors by @vicotrbb in #200 Completion check on turns that changed code by @vicotrbb in #201 Keep coding state across turns and compactions by @vicotrbb in #202 Pause runaway turns at hard ceilings; let the watchdog pause a loop by @vicotrbb in #203 Cache hygiene: stable instructions, 1-hour prefix, cache hit rate by @vicotrbb in #204 Measure agents on 30 real tasks graded on end state by @vicotrbb in #205 Clear old tool output and keep recent steps through compaction by @vicotrbb in #206 Buildable sandboxes: current toolchain

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.5.3` · **Nuevas versiones revisadas**: 12

- [`v0.8.0`](https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0) (2026-12-10) — ## What's Changed * Record each response's stage and cache writes in usage_events by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/199 * Agent bug fixes: cut-off replies, dropped streams, bash env, argument errors by @vicotr...
- [`v0.8.0-rc.3`](https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc.3) (2026-12-09, pre-release) — ## What's Changed * Fix task-run problems: screenshot resume, cross-agent files, image reads, orchestrator diagnostics, python writes by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/230 * Release v0.8.0-rc.3 by @vicotrbb in...
- [`v0.8.0-rc.2`](https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc.2) (2026-12-09, pre-release) — ## What's Changed * Make checks fail on any failing command; scratch helpers are not code by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/227 * Fix problems seen in long task runs by @vicotrbb in https://github.com/vicotrbb...
- [`v0.8.0-rc`](https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc) (2026-12-08, pre-release) — ## What's Changed * A failed orchestrator restart no longer strands its ownership claim by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/198 * Record each response's stage and cache writes in usage_events by @vicotrbb in htt...
- [`v0.7.3`](https://github.com/vicotrbb/cubebot/releases/tag/v0.7.3) (2026-12-02) — ## What's Changed * Consolidate safe Dependabot dependency bumps by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/196 * Release v0.7.3 by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/197 * A failed orchestrator rest...
- [`v0.7.4`](https://github.com/vicotrbb/cubebot/releases/tag/v0.7.4) (2026-12-02) — ## What's Changed * Consolidate safe Dependabot dependency bumps by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/196 * Release v0.7.3 by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/197 **Full Changelog**: https://...
- [`v0.7.2`](https://github.com/vicotrbb/cubebot/releases/tag/v0.7.2) (2026-11-30) — ## What's Changed * Add nine connectors and local models through Ollama or any OpenAI-compatible server by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/194 * Release v0.7.2 by @vicotrbb in https://github.com/vicotrbb/cubebo...
- [`v0.7.1`](https://github.com/vicotrbb/cubebot/releases/tag/v0.7.1) (2026-11-30) — ## What's Changed * Show the Doom launcher on agents made before v0.5.3 by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/192 * Release v0.7.1 by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/193 **Full Changelog**: h...
- [`v0.7.0`](https://github.com/vicotrbb/cubebot/releases/tag/v0.7.0) (2026-11-28) — ## What's Changed * Let members own and share what they create, with roles, groups and account security by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/181 * Release v0.7.0 by @vicotrbb in https://github.com/vicotrbb/cubebo...
- [`v0.6.1`](https://github.com/vicotrbb/cubebot/releases/tag/v0.6.1) (2026-11-24) — ## What's Changed * Watch inside and around each sandbox and the platform's own pods by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/179 * Release v0.6.1 by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/180 **Full C...
- [`v0.6.0`](https://github.com/vicotrbb/cubebot/releases/tag/v0.6.0) (2026-11-24) — ## What's Changed * Add a watchdog that flags risky agent work for administrators by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/177 * Release v0.6.0 by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/178 **Full Chan...
- [`v0.5.4`](https://github.com/vicotrbb/cubebot/releases/tag/v0.5.4) (2026-11-23) — ## What's Changed * Fix the Dependabot Bun job and a racy room-run test by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/167 * Bundle the safe Dependabot bumps by @vicotrbb in https://github.com/vicotrbb/cubebot/pull/174 * R...

## Evidencia de la investigación

### ✅ Identidad
  - “Each agent has its own name, memory, workspace and computer.” — https://github.com/vicotrbb/cubebot#readme

### ✅ Computadora propia
  - “Each agent runs in its own sandbox, a KVM virtual machine or a container, with a terminal, a browser and a desktop you can watch live.” — https://github.com/vicotrbb/cubebot#readme

### ✅ Memoria
  - “One permanent conversation, one memory and one workspace per agent, kept across restarts, upgrades and moves.” — https://github.com/vicotrbb/cubebot#readme

### ✅ Rutinas
  - “Schedule recurring work, see every agent's runs on one calendar, and layer in your own calendars.” — https://github.com/vicotrbb/cubebot#readme

### ✅ Apps reales
  - “34 of them, including GitHub, Google, Microsoft 365, Slack, Notion, Linear, Jira and Home Assistant, plus any MCP server.” — https://github.com/vicotrbb/cubebot#readme

### ✅ Coordinación
  - “Talk to one agent, mention several in a room, or group them into teams with an org chart. Describe an outcome in Tasks and the orchestrator splits the work across the right agents.” — https://github.com/vicotrbb/cubebot#readme

### ✅ Aprobaciones
  - “Grants per agent and connection, approvals for sensitive actions, an encrypted vault, an audit log, single sign-on with OpenID Connect, and backups to S3.” — https://github.com/vicotrbb/cubebot#readme

### ✅ Desatendido
  - “Idle agents sleep, then "dream" to tidy their memory, and you can see what changed.” — https://github.com/vicotrbb/cubebot#readme
  - “Schedule recurring work, see every agent's runs on one calendar, and layer in your own calendars.” — https://github.com/vicotrbb/cubebot#readme

## Puntuación

Grok Score: **85.5** · Tier **S** · ADN **100**

- **capacidad**: 86/100
- **autonomia**: 80/100
- **computadora**: 92/100
- **memoria**: 90/100
- **rutinas**: 90/100
- **equipo**: 90/100
- **confianza**: 93/100
- **producto**: 70/100

## Fortalezas

- Aislamiento fuerte: KVM o contenedor por agente
- Salas, equipos, org chart y orquestador de tareas
- Memoria, rutinas, 34 conectores y voz
- Grants, aprobaciones, auditoría y SSO

## Lo que le falta / riesgos

- Instalación y operación técnica (Docker/Kubernetes)
- Proyecto joven y de nicho (173 estrellas)
- El orquestador necesita el socket de Docker, con riesgo de privilegios

## Comparación con el listón

Tiene la infraestructura y el aislamiento que Grok Bot promete, pero su operación es técnica y su producto aún es joven.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/vicotrbb/cubebot) · consultado 2026-12-10
- [Web oficial](https://cubebot.io) · consultado 2026-12-10
- [README](https://github.com/vicotrbb/cubebot#readme) · consultado 2026-12-10
- [Releases](https://github.com/vicotrbb/cubebot/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
