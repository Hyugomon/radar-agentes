# rerun — dossier de investigación

- **Repo**: https://github.com/rerun-build/rerun
- **Web oficial**: https://rerun.build
- **Licencia**: AGPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 1227 · **Forks**: 166
- **Último push**: 2026-12-10T20:14:17Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 60/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

App open source de AI coworkers: el Chief of Staff contrata y coordina agentes con memoria, skills, computadora propia, rutinas, integraciones y aprobaciones, en local o en Rerun Cloud.

> AI coworkers que trabajan mientras duermes.

## Nota de verificación

README: Chief of Staff que crea y coordina coworkers con memoria, skills, computadora propia, rutinas, integraciones y aprobaciones. Self-hosting con Docker, Node y Supabase.

## Release revisada

- **Tag**: [v0.36.0](https://github.com/rerun-build/rerun/releases/tag/v0.36.0)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.23.0–v0.36.0 (33 releases): audit log de workspace para acciones sensibles, presets de capacidades y modo readOnly por coworker, passkeys, organizaciones y white-label de dominios, navegador in-app, edición MCP in-place, Responses API e instrucciones propias al Chief of Staff.

**Impacto en la ficha**: Sube a 87.30 S (+1.95): Confianza 90→94, Producto 76→81, Capacidad 83→85, Equipo 90→92, Autonomía 82→83 y Computadora 88→89.

> Minor release: read Upgrade before updating. Highlights No trace of Rerun in connectors and domains for agencies (RER-953) ( #2020 ) Retire the expert sandbox, paid templates and expert authoring (RER-912) ( #2021 ) The Rewind 2026 in the app, a home card and the story (RER-960) ( #2017 ) Open the Rewind 2026 to every workspace and share it (RER-960) ( #2016 ) GET /rewind aggregates a workspace's year across its coworkers (RER-960) ( #2015 ) The Rewind 2026 story as validated in the render lab (RER-960) ( #2014 ) Open on a small page, read older turns on a drag, threads a page at a time (RER-901) ( #2011 ) Every list of threads a page of 30 at a time, the Chief of Staff's included (RER-901) 

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.22.3` · **Nuevas versiones revisadas**: 33

- [`v0.36.0`](https://github.com/rerun-build/rerun/releases/tag/v0.36.0) (2026-12-10) — > Minor release: read Upgrade before updating. ## Highlights - No trace of Rerun in connectors and domains for agencies (RER-953) (#2020) - Retire the expert sandbox, paid templates and expert authoring (RER-912) (#2021) - The Rewin...
- [`v0.35.0`](https://github.com/rerun-build/rerun/releases/tag/v0.35.0) (2026-12-10) — > Minor release: read Upgrade before updating. ## Highlights - Sub-pages in the sidebar instead of tabs (#1990) - Notification settings are kept per user and per workspace (RER-939) (#1989) - The web app reads and writes the open wo...
- [`v0.34.2`](https://github.com/rerun-build/rerun/releases/tag/v0.34.2) (2026-12-09) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - Capability presets for a coworker (RER-843) (#1898) - Hold a coworker to reading with readOnly (RER-843) (#1897) - Show a published page live...
- [`v0.34.1`](https://github.com/rerun-build/rerun/releases/tag/v0.34.1) (2026-12-08) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - Edit button on an MCP entry (#1837) - Edit a custom MCP server in place (#1836) - A custom endpoint moves a model to the Responses API when th...
- [`v0.34.0`](https://github.com/rerun-build/rerun/releases/tag/v0.34.0) (2026-12-08) — > Minor release: read Upgrade before updating. ## Fixes - A parked sign-in with a null secret, menu counts of the tab's workspace, a setup draft per coworker (#1804) - EngineSlug keeps the engine's historical order (#1803) - No secr...
- [`v0.33.1`](https://github.com/rerun-build/rerun/releases/tag/v0.33.1) (2026-12-07) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - Coworker images in notifications, the organization API and the docs (RER-809) (#1724) - Pick a coworker image in a white label workspace (RER-...
- [`v0.33.0`](https://github.com/rerun-build/rerun/releases/tag/v0.33.0) (2026-12-07) — > Minor release: read Upgrade before updating. ## Highlights - Sign in to Nifty's MCP server with its public OAuth client (#1726) - A coworker's threads open on top of its General (#1694) - Running lines shimmer like the web (#1693)...
- [`v0.32.1`](https://github.com/rerun-build/rerun/releases/tag/v0.32.1) (2026-12-06) — > Patch release: pull the new images, nothing else to do. ## Highlights - Switch a custom endpoint to the Responses API (RER-617) (#1645) - A custom endpoint can speak the Responses API (RER-617) (#1644) - Switch a coworker off and...
- [`v0.32.0`](https://github.com/rerun-build/rerun/releases/tag/v0.32.0) (2026-12-05) — > Minor release: read Upgrade before updating. ## Highlights - Add headers to a custom endpoint, Cloudflare Access included (RER-732) (#1628) - Send a custom endpoint's own headers with every request (RER-732) (#1627) - See, replace...
- [`v0.31.1`](https://github.com/rerun-build/rerun/releases/tag/v0.31.1) (2026-12-04) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - Filter the apps catalog by direct and premium apps (RER-619) (#1586) - The Chief of Staff offers to run the team on your own AI plan (RER-712)...
- [`v0.31.0`](https://github.com/rerun-build/rerun/releases/tag/v0.31.0) (2026-12-04) — > Minor release: read Upgrade before updating. ## Highlights - Audit log dialog for workspace admins (RER-594) (#1548) - Record sensitive actions in the audit log (RER-594) (#1547) - Keep a workspace audit log (RER-594) (#1546) - Pi...
- [`v0.30.2`](https://github.com/rerun-build/rerun/releases/tag/v0.30.2) (2026-12-03) — > Patch release: pull the new images, nothing else to do. ## Highlights - The in-app browser dialog and the Open links setting (RER-597) (#1532) - Links can open in Rerun's own browser, shell side (RER-597) (#1531) ## Fixes - Review...
- [`v0.30.1`](https://github.com/rerun-build/rerun/releases/tag/v0.30.1) (2026-12-03) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - The Machine tile shows memory and CPU next to the disk (RER-606) (#1521) - Continue with a passkey in the app (RER-689) (#1519) - Continue wit...
- [`v0.30.0`](https://github.com/rerun-build/rerun/releases/tag/v0.30.0) (2026-12-03) — > Minor release: read Upgrade before updating. ## Highlights - Unread updates wait in a corner card instead of opening a dialog (#1494) - Every other week in the routine editor (RER-392) (#1485) - A routine can run every N weeks (RE...
- [`v0.29.0`](https://github.com/rerun-build/rerun/releases/tag/v0.29.0) (2026-12-02) — > Minor release: read Upgrade before updating. ## Highlights - Archive, restore and delete conversations by MCP, and coworkers archive their finished threads (RER-555) (#1383) - Archive and delete a conversation from its menu (RER-5...
- [`v0.28.1`](https://github.com/rerun-build/rerun/releases/tag/v0.28.1) (2026-12-02) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - The app sends a request to the Rerun team (RER-628) (#1300) - Mention a teammate, and open their mention on the message (RER-595) (#1291) - Me...
- [`v0.28.0`](https://github.com/rerun-build/rerun/releases/tag/v0.28.0) (2026-12-01) — > Minor release: read Upgrade before updating. ## Highlights - Chat with the Chief of Staff and the coworkers from the dock (RER-483) (#1287) - Open in Rerun sends a dock conversation to the main window (RER-483) (#1286) - The data...
- [`v0.27.1`](https://github.com/rerun-build/rerun/releases/tag/v0.27.1) (2026-12-01) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - The steps of the connection test under every connect form (RER-549) (#1218) - Only a connection test that passes makes an app connected (RER-5...
- [`v0.27.0`](https://github.com/rerun-build/rerun/releases/tag/v0.27.0) (2026-11-30) — > Minor release: read Upgrade before updating. ## Highlights - Write your own instructions to the Chief of Staff in its settings (RER-407) (#1205) - Each member's instructions to the Chief of Staff live on the engine (RER-407) (#120...
- [`v0.26.5`](https://github.com/rerun-build/rerun/releases/tag/v0.26.5) (2026-11-30) — > Patch release: pull the new images, nothing else to do. ## Highlights - Pick the reasoning effort from the model sheet (RER-478) (#1092) - The app pins a coworker's reasoning effort (RER-478) (#1091) ## Fixes - A 403 for a missing...
- [`v0.26.4`](https://github.com/rerun-build/rerun/releases/tag/v0.26.4) (2026-11-28) — > Patch release: pull the new images, nothing else to do. ## Highlights - The edge reads the domains it serves from /api/edge/domains (#1072) ## Fixes - The context gauge of a Codex run reads its latest call, not the whole turn (RER...
- [`v0.26.3`](https://github.com/rerun-build/rerun/releases/tag/v0.26.3) (2026-11-27) — > Patch release: pull the new images, nothing else to do. ## Highlights - The white label is priced per tier, not by volume (#1055) - The sound toggle strings of the white label hero video (#1054) ## Upgrade - Nothing to do: pull th...
- [`v0.26.2`](https://github.com/rerun-build/rerun/releases/tag/v0.26.2) (2026-11-27) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - The strings of the site v3 sub-pages (#1053) - An empty card on the Payment tile when none is on file (#1052) ## Fixes - Review corrections of...
- [`v0.26.1`](https://github.com/rerun-build/rerun/releases/tag/v0.26.1) (2026-11-27) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - The billing of a lifetime workspace in tiles (#1044) - The Machine tile and page of Billing (#1036) - The machine a workspace runs on, through...
- [`v0.26.0`](https://github.com/rerun-build/rerun/releases/tag/v0.26.0) (2026-11-27) — > Minor release: read Upgrade before updating. ## Highlights - The app's passkey second step goes through the hub (RER-379) (#1024) - Passkeys checked by the hub, since hosted Supabase has no WebAuthn second factor (RER-379) (#1023)...
- [`v0.25.0`](https://github.com/rerun-build/rerun/releases/tag/v0.25.0) (2026-11-26) — > Minor release: read Upgrade before updating. ## Highlights - Swipe a bubble to the right to quote it (RER-21) (#1008) - Reply by quoting a passage of a message (RER-21) (#1007) - A reply carries the passage it quotes in a block at...
- [`v0.24.3`](https://github.com/rerun-build/rerun/releases/tag/v0.24.3) (2026-11-26) — > Patch release: pull the new images, nothing else to do. ## Highlights - Long press a message to edit, copy, link or delete it (RER-141) (#974) - Select a message to edit, regenerate, copy, link or delete it (RER-141) (#973) - Edit...
- [`v0.24.2`](https://github.com/rerun-build/rerun/releases/tag/v0.24.2) (2026-11-25) — > Patch release: pull the new images, nothing else to do. ## Highlights - The white label FAQ books a call with the founders (#917) ## Upgrade - Nothing to do: pull the new images.
- [`v0.24.1`](https://github.com/rerun-build/rerun/releases/tag/v0.24.1) (2026-11-25) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - The classic view first, previewed full size (RER-338) (#912) - The members fill in beside the invitations (RER-338) (#911) - One question on t...
- [`v0.24.0`](https://github.com/rerun-build/rerun/releases/tag/v0.24.0) (2026-11-25) — > Minor release: read Upgrade before updating. ## Highlights - Organizations, their console, their addresses, and coworkers that speak for them (#862) - A coworker names the product by its workspace's brand (#861) - Organizations, t...
- [`v0.23.2`](https://github.com/rerun-build/rerun/releases/tag/v0.23.2) (2026-11-24) — > Patch release: apply the database migrations, then pull the new images. ## Highlights - The conversations open on a coworker follow on the phone (RER-202) (#843) - The conversations open on a coworker follow from one device to the...
- [`v0.23.1`](https://github.com/rerun-build/rerun/releases/tag/v0.23.1) (2026-11-24) — > Patch release: pull the new images, nothing else to do. ## Highlights - A use case opens its own page, next to its coworker's (RER-51) (#808) - Browse the library by Coworkers or Use cases (RER-51) (#807) ## Fixes - Type the unsee...
- [`v0.23.0`](https://github.com/rerun-build/rerun/releases/tag/v0.23.0) (2026-11-24) — > Minor release: read Upgrade before updating. ## Highlights - Marking the inbox as read keeps the requests waiting on an answer (RER-132) (#805) - The inbox's double check keeps the requests waiting on an answer (RER-132) (#804) -...

## Evidencia de la investigación

### ✅ Identidad
  - “Each coworker gets a job, its own memory, its own skills and its own computer.” — https://github.com/rerun-build/rerun#readme

### ✅ Computadora propia
  - “A browser and a screen you can watch, and take over at any time” — https://github.com/rerun-build/rerun#readme

### ✅ Memoria
  - “a soul, skills, a memory that grows with every task” — https://github.com/rerun-build/rerun#readme

### ✅ Rutinas
  - “Schedules and webhook triggers: the 7am run happens without you” — https://github.com/rerun-build/rerun#readme

### ✅ Apps reales
  - “200+ ready integrations, any MCP server, Composio” — https://github.com/rerun-build/rerun#readme

### ✅ Coordinación
  - “One finds the leads, the next writes to them, a third files the result.” — https://github.com/rerun-build/rerun#readme

### ✅ Aprobaciones
  - “They stop and ask before they send, pay or delete anything” — https://github.com/rerun-build/rerun#readme

### ✅ Desatendido
  - “Schedules and webhook triggers: the 7am run happens without you” — https://github.com/rerun-build/rerun#readme

## Puntuación

Grok Score: **87.3** · Tier **S** · ADN **100**

- **capacidad**: 85/100
- **autonomia**: 83/100
- **computadora**: 89/100
- **memoria**: 90/100
- **rutinas**: 90/100
- **equipo**: 92/100
- **confianza**: 94/100
- **producto**: 81/100

## Fortalezas

- Chief of Staff que contrata y coordina coworkers
- Computadora propia con navegador y takeover
- Memoria, skills, rutinas e integraciones 200+
- Aprobaciones antes de enviar, pagar o borrar

## Lo que le falta / riesgos

- Self-hosting requiere Docker, Node y Supabase
- Producto joven (octubre 2026) con poca validación pública
- El modelo y el coste corren por cuenta del usuario

## Comparación con el listón

Se acerca al listón en equipo, computadora y aprobaciones; todavía debe demostrar estabilidad y casos de uso a escala.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/rerun-build/rerun) · consultado 2026-12-10
- [Web oficial](https://rerun.build) · consultado 2026-12-10
- [README](https://github.com/rerun-build/rerun#readme) · consultado 2026-12-10
- [Releases](https://github.com/rerun-build/rerun/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
