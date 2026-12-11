# openbot — dossier de investigación

- **Repo**: https://github.com/nightly-labs/openbot
- **Web oficial**: https://openbot.run/
- **Licencia**: PolyForm-Noncommercial-1.0.0
- **Tipo de licencia**: Source-available · **Uso / Precio**: Gratis personal · Pago business
- **Lenguaje**: TypeScript
- **Estrellas**: 16066 · **Forks**: 1567
- **Último push**: 2026-12-10T23:59:34Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-10 · **Confianza**: 80/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Espacio de trabajo multiagente (macOS, Windows, Linux, web, iOS y Android) con servidor always-on en VPS/Docker, workspaces persistentes, navegador embebido, Computer Use (cua-driver), rutinas, memoria, canales compartidos e importador directo desde Grok Bot sobre Codex, Claude Code, Grok CLI, Gemini, OpenCode, Cursor, Hermes y más. Ojo: su código es source-available (PolyForm Noncommercial 1.0.0) — gratis solo para uso personal/no comercial y de pago para uso laboral o empresarial.

> Equipo de agentes persistentes local o 24/7; gratis personal, de pago para empresas.

## Aviso de licencia y uso comercial

Punto negativo — Licencia source-available (PolyForm Noncommercial 1.0.0, no es open source OSI): gratuito (€0) solo para uso personal, estudio o fines no comerciales. La promoción gratuita laboral venció el 2026-12-01: usar OpenBot en el trabajo o en empresa exige licencia comercial de pago activa (Starter €10/mes 1 usuario, Team €25/mes 2 usuarios + €10.80/extra, o Enterprise >25). Solo versiones ≤ 0.1.11 siguen bajo Apache-2.0.

## Nota de verificación

README, LICENSE y openbot.run/pricing: 7/8 pilares (ADN 90) con servidor always-on, navegador embebido, cua-driver, canales, rutinas, memoria e importador de Grok Bot. Dos penalizaciones explícitas: (1) Confianza 48 por danger-full-access / approvalPolicy: never; (2) Producto 70 por licencia source-available PolyForm Noncommercial 1.0.0 (gratis personal €0; uso laboral/business requiere licencia paga Starter €10/mes o Team €25/mes).

## Release revisada

- **Tag**: [v0.88.0](https://github.com/nightly-labs/openbot/releases/tag/v0.88.0)
- **Fecha**: 2026-12-10 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-10 · **Fuente**: releases.atom

**Qué trae**: v0.78.0–v0.88.0 (18 releases, +Android 1.4.14–1.4.15 y runtime Sunshine/Moonlight): agentes WhatsApp con API key, cuentas Codex por API key, integración Bitwarden CLI y mayor estabilidad multi-host.

**Impacto en la ficha**: Sube a 79.30 A (+0.45 neto): Capacidad 83→85, Autonomía 80→81 y Computadora 86→87, pero baja Producto 70→69 al vencer la promo laboral del 1 dic 2026 (licencia business ya de pago) y mantiene Confianza 48 por approvalPolicy: never.

> OpenBot v0.88.0

## Historial de versiones revisadas (2026-11-23 → 2026-12-10)

- **Base previa**: `v0.77.0` · **Nuevas versiones revisadas**: 21

- [`v0.88.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.88.0) (2026-12-10) — OpenBot v0.88.0
- [`mobile-build/ios/1.4.17/49/f6e601e9d88634ced498d3f5277c5984c669382b`](https://github.com/nightly-labs/openbot/releases/tag/mobile-build%2Fios%2F1.4.17%2F49%2Ff6e601e9d88634ced498d3f5277c5984c669382b) (2026-12-08) — Show download progress on file preview buttons for joined server file…
- [`mobile-build/android/1.4.17/42/301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b`](https://github.com/nightly-labs/openbot/releases/tag/mobile-build%2Fandroid%2F1.4.17%2F42%2F301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b) (2026-12-08) — Google Play refused wear:qa with "Track not found: wear:qa" in the 1.4.16 and 1.4.17 Android release runs (46878947670, 46898953862, 48108346997). The phone lane uploads to the track "internal", and a form factor track is ":", so th...
- [`mobile-build/android/1.4.17/41/301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b`](https://github.com/nightly-labs/openbot/releases/tag/mobile-build%2Fandroid%2F1.4.17%2F41%2F301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b) (2026-12-08) — Let agents try to solve a CAPTCHA before a takeover Before, every CAPTCHA that the one checkbox click did not pass stopped the task until the user took over the browser, and a routine stopped at the same check on each run. Now the a...
- [`v0.87.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.87.0) (2026-12-08) — ## What's Changed * Tell the agent the latest skill revision when revise_skill refuses it by @Sniezka1927 in https://github.com/nightly-labs/openbot/pull/25886 * Open the ChatGPT page from OpenBot when a Windows user adds an account...
- [`v0.86.1`](https://github.com/nightly-labs/openbot/releases/tag/v0.86.1) (2026-12-08) — ## What's Changed * build(nix): install OpenBot 0.86.0 by @github-actions[bot] in https://github.com/nightly-labs/openbot/pull/25686 * Record the database schema for OpenBot 0.86.0 by @NorbertBodziony in https://github.com/nightly-l...
- [`v0.86.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.86.0) (2026-12-07) — ## What's Changed * Add Codex accounts with an API key and list the models of the key by @NorbertBodziony in https://github.com/nightly-labs/openbot/pull/24257 * Give invalid_time for a restore time before the time index of the obje...
- [`v0.85.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.85.0) (2026-12-05) — ## What's Changed * Give openbot-ci-4 6 big CI slots by @Sniezka1927 in https://github.com/nightly-labs/openbot/pull/23304 * Open the full sign-in link from the device-code dialog by @Sniezka1927 in https://github.com/nightly-labs/o...
- [`v0.84.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.84.0) (2026-12-04) — ## What's Changed * Let a CI runner host use another Ubuntu mirror and document openbot-ci-4 by @Sniezka1927 in https://github.com/nightly-labs/openbot/pull/22678 * Find used translation keys from one set of code literals in i18n:ch...
- [`remote-desktop-runtime-bbb899936a79699677c324f1fbb6501bcb23c2a7e2609bfec77a02760aaabe74`](https://github.com/nightly-labs/openbot/releases/tag/remote-desktop-runtime-bbb899936a79699677c324f1fbb6501bcb23c2a7e2609bfec77a02760aaabe74) (2026-12-04, pre-release) — Pinned Sunshine and Moonlight Web runtime for OpenBot. This prerelease is not an OpenBot application update.
- [`v0.83.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.83.0) (2026-12-03) — ## What's Changed * Make the agent button corners concentric with the task field by @NorbertBodziony in https://github.com/nightly-labs/openbot/pull/21531 * Keep the host listing copy when a session ends or a host changes its Signal...
- [`v0.82.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.82.0) (2026-12-02) — ## What's Changed * Put the desktop ingress socket on the host's Signal home in production by @NorbertBodziony in https://github.com/nightly-labs/openbot/pull/19838 * Add the v0.81.3 schema to the released schema fixtures by @Norber...
- [`v0.81.3`](https://github.com/nightly-labs/openbot/releases/tag/v0.81.3) (2026-11-30) — ## What's Changed * Start a new Claude session when the resume fails as a message starts by @Sniezka1927 in https://github.com/nightly-labs/openbot/pull/19355 * Turn on host state read mode in the production Worker by @NorbertBodzio...
- [`v0.81.2`](https://github.com/nightly-labs/openbot/releases/tag/v0.81.2) (2026-11-29) — ## What's Changed * Count Signal auth failures by reason and stop double network counts by @NorbertBodziony in https://github.com/nightly-labs/openbot/pull/18548 * Check Signal tickets again for 5 s after a start, not 60 s by @Norbe...
- [`v0.81.1`](https://github.com/nightly-labs/openbot/releases/tag/v0.81.1) (2026-11-28) — ## What's Changed * release: prepare the mobile app v1.4.15 by @nrb-dev in https://github.com/nightly-labs/openbot/pull/18225 * Check the Cloudflare Access JWT on account service admin routes by @Sniezka1927 in https://github.com/ni...
- [`android-v1.4.15`](https://github.com/nightly-labs/openbot/releases/tag/android-v1.4.15) (2026-11-28, pre-release) — OpenBot for Android 1.4.15 (build 37) as an APK, for a phone with no Google Play. It is the universal APK that Google Play makes from the store bundle, so it has the signature of the app on Google Play. Install steps: https://openbo...
- [`v0.81.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.81.0) (2026-11-27) — ## What's Changed * Repair a managed Bitwarden CLI that cannot start on the server by @Sniezka1927 in https://github.com/nightly-labs/openbot/pull/17306 * Keep OMP instructions when an idle session opens again by @Sniezka1927 in htt...
- [`v0.80.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.80.0) (2026-11-26) — ## What's Changed * Move the 3 late v0.79.0 notes into its changelog section by @NorbertBodziony in https://github.com/nightly-labs/openbot/pull/16828 * Do not send Whisper text from a recording with no speech by @Sniezka1927 in htt...
- [`v0.79.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.79.0) (2026-11-25) — ## What's Changed * Let agents sort small files into Library folders on hosts with more than 2,000 files by @Sniezka1927 in https://github.com/nightly-labs/openbot/pull/15949 * Start Muse on Windows when the Muse installer put muse....
- [`android-v1.4.14`](https://github.com/nightly-labs/openbot/releases/tag/android-v1.4.14) (2026-11-26, pre-release) — OpenBot for Android 1.4.14 (build 34) as an APK, for a phone with no Google Play. It is the universal APK that Google Play makes from the store bundle, so it has the signature of the app on Google Play. Install steps: https://openbo...
- [`v0.78.0`](https://github.com/nightly-labs/openbot/releases/tag/v0.78.0) (2026-11-24) — ## What's Changed * Open the Claude sign-in page from OpenBot on macOS by @Sniezka1927 in https://github.com/nightly-labs/openbot/pull/15355 * Restore MCP tools after a failed start of a server with no sign-in by @Sniezka1927 in htt...

## Evidencia de la investigación

### ✅ Identidad
  - “Prompt-driven agent creation and editing on desktop and mobile, with editable instructions, avatar, and section review before saving.” — https://github.com/nightly-labs/openbot#readme

### ✅ Computadora propia
  - “Persistent agents backed by independent Codex, Claude, Grok, OpenCode, Gemini, Cursor, Cline, Kimi, Devin, GitHub Copilot, Mistral, or Hermes sessions and local workspaces.” — https://github.com/nightly-labs/openbot#readme
  - “To run OpenBot as an always-on server of your account on a VPS or home server (Ubuntu 24.04 or 26.04 with systemd), install it from a terminal and sign in with an email code” — https://github.com/nightly-labs/openbot#readme

### ✅ Memoria
  - “The import adds each agent's name, instructions, avatar, skills, routines, and memories.” — https://github.com/nightly-labs/openbot#readme
  - “Save memory changes that a background subagent makes after the turn ends by @Sniezka1927 in #12911” — https://github.com/nightly-labs/openbot/releases/tag/v0.75.0

### ✅ Rutinas
  - “Refuse an unknown trigger event in edit_workflow by @Sniezka1927 in #12892” — https://github.com/nightly-labs/openbot/releases/tag/v0.75.0
  - “The import adds each agent's name, instructions, avatar, skills, routines, and memories.” — https://github.com/nightly-labs/openbot#readme

### ✅ Apps reales
  - “A persistent embedded browser that agents can open, inspect, and control.” — https://github.com/nightly-labs/openbot#readme
  - “Optional Computer Use on macOS, Windows and Linux through the cua-driver binary in the release, which OpenBot starts as its own child process and gives to every provider.” — https://github.com/nightly-labs/openbot#readme

### ✅ Coordinación
  - “Shared desktop channel chats with one task owner, explicit delegation, shared history, and Stop, Resume, Reassign, Archive, and Restore controls.” — https://github.com/nightly-labs/openbot#readme

### ❌ Aprobaciones
  - “Agents run with danger-full-access and approvalPolicy: never. They can read and modify files, run commands, use the network, and control the embedded browser without per-action confirmations after the explicit first-launch consent.” — https://github.com/nightly-labs/openbot#readme
  - “Full local access is an explicit current product decision, not a security boundary.” — https://github.com/nightly-labs/openbot#readme

### ✅ Desatendido
  - “To run OpenBot as an always-on server of your account on a VPS or home server (Ubuntu 24.04 or 26.04 with systemd), install it from a terminal and sign in with an email code” — https://github.com/nightly-labs/openbot#readme
  - “FIFO message queues with pause, resume, cancellation, and crash-safe persistence.” — https://github.com/nightly-labs/openbot#readme

## Puntuación

Grok Score: **79.3** · Tier **A** · ADN **90**

- **capacidad**: 85/100
- **autonomia**: 81/100
- **computadora**: 87/100
- **memoria**: 86/100
- **rutinas**: 86/100
- **equipo**: 90/100
- **confianza**: 48/100
- **producto**: 69/100

## Fortalezas

- Orquesta 12+ backends (Codex, Claude Code, Grok CLI, Gemini, OpenCode, Cursor, Cline, Hermes, Ollama/LM Studio y ACP) con workspaces persistentes, colas FIFO crash-safe e importador directo de agentes desde Grok Bot.
- Modo always-on real en servidor Ubuntu (systemd), Docker (ghcr.io/nightly-labs/openbot), AWS ECS, Umbrel y macOS multi-tenant, controlable desde escritorio, web (openbot.run/app) y apps nativas iOS/Android vía WebRTC v3.
- Navegador embebido persistente (WebContentsView), Computer Use opcional (cua-driver en macOS/Windows/Linux), rutinas/workflows con triggers (edit_workflow) y memoria persistente incluso desde subagentes en segundo plano.
- Canales compartidos con delegación explícita, transferencia de archivos, modo multiplayer personas + agentes y ritmo de lanzamientos casi diario (v0.77.0, 16,066 estrellas).

## Lo que le falta / riesgos

- Licencia restrictiva (PolyForm Noncommercial 1.0.0, source-available — no open source OSI): es gratis (€0) únicamente para uso personal o sin ánimo de lucro; vencida la promoción del 2026-12-01, su uso en el trabajo o empresas exige licencia comercial activa (Starter €10/mes 1 usuario, Team €25/mes 2 usuarios + €10.80/extra hasta 25, o Enterprise) y exige CLA para contribuir.
- Sin aprobaciones previas por decisión explícita de diseño: los agentes ejecutan con danger-full-access y approvalPolicy: never sin pedir confirmación por acción irreversible ('Full local access is an explicit current product decision, not a security boundary').
- Volumen muy alto de issues abiertos y cadencia de cambios casi diaria, lo que incrementa la fricción operativa.
- Los planes/APIs de modelos corren aparte y el servidor gestionado cuesta €30–€100/mes si no lo autoalojas.

## Comparación con el listón

Es uno de los clones más cercanos en experiencia a Grok Bot (hasta incluye importador directo de agentes desde Grok Bot, canales, rutinas, memoria, navegador y servidor 24/7), pero queda por debajo del listón y de líderes 100% open source por dos puntos negativos claros: renuncia a aprobaciones previas (approvalPolicy: never) y su licencia PolyForm Noncommercial cobra por uso business/comercial.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/nightly-labs/openbot) · consultado 2026-12-10
- [Web oficial](https://openbot.run/) · consultado 2026-12-10
- [README](https://github.com/nightly-labs/openbot#readme) · consultado 2026-12-10
- [Releases](https://github.com/nightly-labs/openbot/releases) · consultado 2026-12-10
- [Precios y licencia comercial](https://openbot.run/pricing) · consultado 2026-11-23
- [Licencia PolyForm Noncommercial 1.0.0](https://github.com/nightly-labs/openbot/blob/main/LICENSE) · consultado 2026-11-23

---

_Investigación documental: README del repositorio, web oficial, releases y snapshot previo del pipeline. No se instaló ni se probó el producto en una tarea real. Las citas son literales de las fuentes enlazadas._
