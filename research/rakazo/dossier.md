# rakazo — dossier de investigación

- **Repo**: https://github.com/elie222/rakazo
- **Web oficial**: https://rakazo.com
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 11603 · **Forks**: 2082
- **Último push**: 2026-12-10T23:12:56Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 68/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Alternativa open source a Grok Bot con bots persistentes, memoria, rutinas, computadora y navegador, grupos y delegación, miles de integraciones y apps web, escritorio y móvil.

> Tus AI teammates, en tus propios servidores.

## Nota de verificación

README y web: bots persistentes con computadora/navegador, grupos, delegación, rutinas, memoria, integraciones y aprobaciones. Self-hosting con Docker; apps web, escritorio y móvil.

## Release revisada

- **Tag**: [v0.25.0](https://github.com/elie222/rakazo/releases/tag/v0.25.0)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.16.0–v0.25.0 (12 releases, +Rakazo Exact macOS alpha): 10 releases consecutivas de endurecimiento de seguridad (redacción de secretos en memoria, bloqueo SSRF, Postgres post-cuántico X25519MLKEM768 + age 1.3.2, parches Vite/DOMPurify/Engine.IO, validación MCP y ownership de tickets) + anotación visual sobre imágenes en lightbox.

**Impacto en la ficha**: Sube a 87.80 S (+1.80): Confianza 94→96, Capacidad 84→86, Autonomía 80→82, Computadora 87→88, Memoria 90→92, Equipo 88→90 y Producto 81→84.

> Added In the picture lightbox on web and mobile, you can draw lines, boxes, and pins on a chat picture, attach a short note to each mark, and send it so the bot edits just those places. Routines can watch a public HTTPS product page (and an optional variant) for restocks, alerting only when stock moves from unavailable to available. Sold-out product cards offer a Notify me button that drafts the watch in the composer. Bots can suggest approval rule changes (allow, ask first, block, or remove) on an interactive card in chat; nothing changes until you tap Apply now . Bots in Slack team chats can broadcast a thread reply to the parent channel, look up a direct link to a message in the current c

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.15.0` · **Nuevas versiones revisadas**: 11

- [`v0.25.0`](https://github.com/elie222/rakazo/releases/tag/v0.25.0) (2026-12-10) — ### Added - In the picture lightbox on web and mobile, you can draw lines, boxes, and pins on a chat picture, attach a short note to each mark, and send it so the bot edits just those places. - Routines can watch a public HTTPS prod...
- [`v0.24.0`](https://github.com/elie222/rakazo/releases/tag/v0.24.0) (2026-12-10) — ### Security - Restoring an archived ticket assigned to a bot wakes that bot only when the person restoring it owns the bot, so a Space member can no longer start a run as a teammate's bot. - A signed Lark webhook delivery is refuse...
- [`v0.23.0`](https://github.com/elie222/rakazo/releases/tag/v0.23.0) (2026-12-09) — ### Security - Memory tools hide protected values, such as passwords and tokens the run knows, in the stored memory text they return: in `remember` errors and `recall_memory` and `reflect_memory` results. Memory text is hidden in fu...
- [`v0.22.0`](https://github.com/elie222/rakazo/releases/tag/v0.22.0) (2026-12-08) — ### Security - Signing out of the mobile or desktop app no longer signs a different account out of the same browser. - MCP tool results are limited to the standard MCP result fields, so a remote MCP server can no longer pass off its...
- [`v0.21.0`](https://github.com/elie222/rakazo/releases/tag/v0.21.0) (2026-12-08) — ### Security - Updated `DOMPurify` (3.5.0) and `Engine.IO` (6.6.13) to patched releases (`GHSA-hrxw-jjj6-2g2j`, `GHSA-c8pq-854x-25q2`). - Cross-site cookie-authenticated browser requests to `GET /api/audit-events/export` are refused...
- [`exact-v0.1.0-alpha.5`](https://github.com/elie222/rakazo/releases/tag/exact-v0.1.0-alpha.5) (2026-12-08, pre-release) — Rakazo Exact is an alpha for Apple silicon Macs running macOS 14 or later. Open the disk image, drag Rakazo Exact to Applications, and sign in to Rakazo Cloud or an existing self-hosted server. ## What's new since alpha.4 - Search c...
- [`v0.20.0`](https://github.com/elie222/rakazo/releases/tag/v0.20.0) (2026-12-03) — ### Security - Calls to the API URL a person saves for their own computer provider connection now check the address of every connection and refuse redirects, so a saved URL can no longer be pointed at a private address after it pass...
- [`v0.19.0`](https://github.com/elie222/rakazo/releases/tag/v0.19.0) (2026-12-03) — ### Security - Postgres prefers the hybrid post-quantum key exchange (X25519MLKEM768) for every client that supports it, and classical clients still connect. Hosts set up with `harden-host.sh` get age 1.3.2, which can encrypt backup...
- [`v0.18.0`](https://github.com/elie222/rakazo/releases/tag/v0.18.0) (2026-12-02) — ### Security - Only organization owners and admins can run a connection check on the organization's MCP servers. Members can still check their own servers. - Updated Vite to 8.3.7, which fixes remote code execution when the developm...
- [`exact-v0.1.0-alpha.4`](https://github.com/elie222/rakazo/releases/tag/exact-v0.1.0-alpha.4) (2026-11-30, pre-release) — Rakazo Exact alpha for Apple silicon Macs running macOS 14 or later. Install the app from the disk image, then sign in using your Rakazo server.
- [`v0.16.0`](https://github.com/elie222/rakazo/releases/tag/v0.16.0) (2026-11-24) — ### Security - Signed-in API requests sent by a browser from a page the deployment does not trust are now refused. Before, a page on a sibling subdomain could make a signed-in user's browser call the API. The web, desktop and mobile...

## Evidencia de la investigación

### ✅ Identidad
  - “Persistent AI teammates with their own memory, routines, apps, and computer.” — https://github.com/elie222/rakazo#readme

### ✅ Computadora propia
  - “A browser, terminal, files, and a full desktop. Watch it work, take control to sign in, and hand it back.” — https://github.com/elie222/rakazo#readme

### ✅ Memoria
  - “Persistent AI teammates with their own memory, routines, apps, and computer.” — https://github.com/elie222/rakazo#readme

### ✅ Rutinas
  - “Run a bot on a schedule, from an email, or from a webhook, and see every run.” — https://github.com/elie222/rakazo#readme

### ✅ Apps reales
  - “Gmail, Slack, GitHub, Notion, Linear and thousands more, plus your own MCP servers and OpenAPI tools.” — https://github.com/elie222/rakazo#readme

### ✅ Coordinación
  - “Put bots in a group and @mention them. They split the work, check each other, and report back.” — https://github.com/elie222/rakazo#readme

### ✅ Aprobaciones
  - “Decide which actions need your approval.” — https://rakazo.com
  - “Auto Review knows when a recipient, site, payee or bank account appeared only in content the bot read, and asks before sending private data, granting access or paying that party.” — https://github.com/elie222/rakazo/releases/tag/v0.14.0

### ✅ Desatendido
  - “Keeps working while your computer is off.” — https://rakazo.com
  - “Run a bot on a schedule, from an email, or from a webhook, and see every run.” — https://github.com/elie222/rakazo#readme

## Puntuación

Grok Score: **87.8** · Tier **S** · ADN **100**

- **capacidad**: 86/100
- **autonomia**: 82/100
- **computadora**: 88/100
- **memoria**: 92/100
- **rutinas**: 90/100
- **equipo**: 90/100
- **confianza**: 96/100
- **producto**: 84/100

## Fortalezas

- Bots persistentes con computadora, navegador y escritorio
- Grupos, delegación y subagentes
- Rutinas, memoria, miles de apps y MCP
- Web, escritorio, iPhone/iPad y Android
- Auto Review contra prompt injection tras contenido externo, cifrado en reposo y bots que se unen a reuniones con transcripción

## Lo que le falta / riesgos

- Self-hosting requiere Docker y varios secretos
- Muchas integraciones dependen de Composio/Pipedream
- Producto en evolución con 218 issues abiertos

## Comparación con el listón

Cubre casi todas las piezas de Grok Bot con más adopción y multiplataforma; le falta madurez operativa y evidencias públicas de escala.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/elie222/rakazo) · consultado 2026-12-10
- [Web oficial](https://rakazo.com) · consultado 2026-12-10
- [README](https://github.com/elie222/rakazo#readme) · consultado 2026-12-10
- [Releases](https://github.com/elie222/rakazo/releases) · consultado 2026-12-10

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
