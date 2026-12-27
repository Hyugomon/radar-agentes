# Radar de Agentes IA — web

Ranking de agentes y bots instalables con código público. Grok Bot sirve de referencia conceptual.
Cada revisión identifica la última publicación, fija el commit leído y contrasta la implementación
con reseñas de uso e incidencias públicas. Los proyectos con licencias especiales llevan un aviso.

[Comparativa de los 43 agentes del 26 de diciembre de 2026](research/recalificacion-2026-12-26.md) ·
[Ranking completo con fuentes](ranking-2026-completo.md)

## Rutas

| Ruta | Qué es |
|---|---|
| `/` | Ranking general y por autonomía, bots y equipo, interfaz o uso de PC |
| `/agente/[slug]` | Ficha completa (SSR, indexable) con fuentes y dossier |
| `/api/dossier/[slug]` | Descarga del dossier en Markdown para los agentes publicados |
| `/versus` | Duelo entre agentes open source o entre ADEs, con desglose de dimensiones y características |
| `/ades` | Ranking ADE con investigación uno por uno y cola de pendientes |
| `/ades/[slug]` | Ficha ADE con dimensiones, checklist, fuentes y dossier |
| `/metodologia` | Rúbrica, ADN Grok Bot, tiers, límites y qué queda fuera |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Investigación por proyecto

Cada repo tiene una carpeta en `research/<slug>/`:

| Archivo | Contenido |
|---|---|
| `meta.json` | Datos actuales de GitHub: estrellas, forks, licencia, lenguaje, último push, topics |
| `readme.md` | README descargado (extracto de 40k caracteres) |
| `homepage.txt` | Texto extraído de la web oficial, si existe |
| `releases.json` | Historial reciente de GitHub Releases, con fecha y publicaciones preliminares |
| `sources.json` | URLs consultadas y fecha de consulta |
| `dossier.md` | Qué es, evidencia por cada pieza del ADN, puntuación, fortalezas, riesgos y fuentes |

`research/index.json` consolida los proyectos. En `research/overrides.json` se conservan las ocho
notas editoriales (`dimensions`), los pilares (`pillars` y `evidence`) y la revisión (`review`).
Esta última reúne fecha, versión, SHA, notas anteriores, hallazgos por dimensión y experiencias.
Las reseñas de uso, informes de colaboradores, incidencias y artículos de contexto se etiquetan
por separado. La confianza editorial describe cuánta evidencia se pudo consultar y queda fuera de la nota.

Para un nuevo corte, guarda primero el resultado anterior en `review.previous`. Actualiza el historial
y los metadatos, comprueba el código de la versión elegida, revisa los reportes y guarda los enlaces
permanentes en `review.findings` y `extraSources`. Al usar la rama principal, identifica su commit
y conserva aparte la última publicación. Un cambio de versión por sí solo no cambia la nota.
Los dossiers manuales previos se conservan como `dossier-2026-12-10.md` cuando corresponde.

Desde la raíz del repositorio se puede regenerar y verificar solo la sección de agentes.

```bash
node scripts/rebuild-research.mjs
npm run catalog
node scripts/export-ranking-md.mjs
npm run check:agents
node scripts/sync-insforge.mjs --dry
```

Para comprobar la API, las fichas y los archivos descargables con el servidor en marcha,
ejecuta `npm run check:agents -- --url=http://127.0.0.1:3000` con el puerto que corresponda.
`npm run refresh:all` incluye los ADEs y requiere una revisión editorial posterior.

## Publicar desde la base de datos

La web lee las filas publicadas de `radar_products` y sus fuentes. Al editar
`dimensions` en InsForge, vuelve a calcular el total con los pesos de `radar_catalog_meta`.
El campo `payload` guarda la versión, la revisión, los informes y las evidencias de cada pilar.
La descarga Markdown se genera en cada petición a partir de la ficha publicada.
Para retirar una ficha basta con poner `published = false`.

La caché del servidor dura 10 segundos. Las pestañas visibles comprueban la versión cada
10 segundos y recargan los datos al detectar cambios. Versus espera a que termine el duelo.
La actualización habitual tarda hasta unos 20 segundos más la latencia de la conexión.
La API `/api/agents` indica el origen en `origin` y la revisión de los datos en `version`.

Para publicar desde el repositorio, usa una clave administrativa únicamente en la terminal
de publicación. En instalaciones nuevas aplica primero `db/001_radar_products.sql` y después
`npm run sync -- --migrate` una vez. La migración añade columnas opcionales para la rúbrica.

```bash
npm run sync -- --check --only=rakazo
npm run sync -- --only=rakazo

# Catálogo completo y rúbrica
npm run check:agents
npm run sync -- --check
npm run sync
```

`--dry` valida localmente, sin conexión. `--check` envía el lote a InsForge sin publicar.
La sincronización usa una sola sentencia parametrizada para actualizar fichas, fuentes e
historial. Conserva los proyectos ausentes del lote y rechaza fichas ocultas o con una fecha
de revisión posterior. Si editas manualmente en InsForge, incorpora esos cambios al repositorio
antes de sincronizar otra vez esas fichas. Las ediciones directas de tablas no crean una
entrada de historial. El sincronizador sí la crea cuando cambia la revisión.

## ADEs (Agent Development Environments)

`/ades` es una sección aparte: un ADE es el workspace donde orquestas agentes de código, no un agente
ni un framework. La lista inicial de nombres sale de una referencia externa, pero **no se importa su
ranking, scores ni notas**. Cada ADE se investiga con su web oficial, repo y README.

Primer lote: 24 ADEs investigados. El resto queda en `queue` (49 nombres) y se muestra en la web como
cola sin nota, para no inventar datos.

Carpetas:

```text
research/ades/<slug>/
  meta.json        → datos del repo si existe
  homepage.txt     → texto de la web oficial
  readme.md        → README si es open source
  sources.json     → URLs y fecha
  dossier.md       → evidencia, dimensiones, score y carencias
research/ades/names.json     → nombres + web oficial
research/ades/overrides.json → scores y metadatos editoriales
research/ades/index.json     → consolidado
data/ades.json               → snapshot que consume la web
```

Scripts:

```bash
node scripts/research-ades.mjs
node scripts/research-ades.mjs --refresh
node scripts/research-ades.mjs --only=orca
node scripts/rebuild-ades-research.mjs
node scripts/build-ades.mjs

# Persistir ADEs en InsForge
INSFORGE_URL=https://insforge.amaqon.cloud \
INSFORGE_API_KEY=ik_... \
node scripts/sync-ades.mjs
```

La web usa `data/ades.json` como snapshot y `radar_ades` en InsForge queda como espejo consultable.
La cola de 49 pendientes vive en `research/ades/names.json` y en `data/ades.json` (`queue`), sin nota.

## Versus

La batalla se genera desde los datos, no es una animación genérica:

- Cada dimensión produce un ataque: directo, pesado, rompe defensa, especial, fatal o choque.
- Si el defensor tiene una puntuación buena (≥65), su escudo absorbe parte del daño; si es débil o el ataque es fatal, el escudo se rompe.
- Si el atacante tiene una capacidad que el rival no tiene, se dispara un ataque especial; el cierre puede ser un “as bajo la manga”.
- La vida y el escudo se actualizan por evento; el resultado final siempre coincide con el ganador del score.
- Skins por proyecto en `composables/useFighter.ts`: color de marca, tipo de ojos, manos y personalidad.

## Esquema de datos (InsForge)

La tabla antigua `radar_agents` (un JSON por repositorio) queda como legado y **no se usa** en este
ranking. El catálogo nuevo vive en:

| Tabla | Para qué |
|---|---|
| `radar_catalog_meta` | Una fila (`id = 'main'`) con dimensiones, pilares, tiers, calibración, límites, referencia y reglas |
| `radar_products` | Un repo por fila: identidad, maker, licencia, setup, plataformas, scores, ADN, payload completo y `published` |
| `radar_product_sources` | Fuentes por repo (`product_slug`, `label`, `url`, `kind`, `checked_at`) |
| `radar_product_revisions` | Historial de cada revisión: score, tier, ADN, dimensiones, pilares y payload |
| `radar_analysis_jobs` | Cola privada del pipeline: `queued/running/done/failed`, prioridad, modelo, fuentes y resultado |

El esquema se define en `db/001_radar_products.sql` y `db/002_radar_live.sql`.
La operación de publicación está en `db/publish-agents.sql`. La web utiliza lectura pública.
La clave `INSFORGE_API_KEY` se reserva para el sincronizador.

> Si tu pipeline actual sigue escribiendo en `radar_agents`, no alimenta esta web. Debe escribir en
> `radar_products` (y sus tablas de fuentes/revisiones) o ejecutar `npm run sync` después de generar
> `data/agents.json`.

## Variables de entorno

```bash
INSFORGE_URL=https://insforge.amaqon.cloud
INSFORGE_ANON_KEY=anon_...          # lectura pública (o JWT con role anon)
# INSFORGE_API_KEY=ik_...           # solo para scripts de escritura
NUXT_PUBLIC_SITE_URL=https://radar-agentes.72.60.159.20.sslip.io
```

La instancia predeterminada admite consultas públicas sin clave. En ejecución puedes configurar
`NUXT_INSFORGE_URL` y `NUXT_INSFORGE_ANON_KEY`. Si la consulta falla, el servidor conserva el
último catálogo válido y, en un arranque sin conexión, usa `data/agents.json`. El dominio
`radar.amaqon.cloud` sigue pendiente de registro A; mientras tanto el canonical apunta al host de
Coolify. Cuando exista el dominio, basta cambiarlo en Coolify y volver a desplegar.

## Stack

- Nuxt 4.6 (Vue 3.5, Nitro, Vite 8) · TypeScript · CSS propio.
- Versus 2D con `animejs` sobre SVG/CSS.
- Datos en InsForge (Postgres + PostgREST), con fallback al snapshot `data/agents.json`.
- Hosting: Coolify en el VPS, build con `Dockerfile`, Node 24.

## Despliegue de cambios de código

Para actualizar las fichas basta con la publicación en InsForge. Cuando cambie la aplicación,
comprueba la compilación y sube los cambios a la rama de producción.

```bash
npm run build
git push origin main
```

Si Coolify no inicia el despliegue, comprueba antes la cola de la aplicación `radar-agentes`
y solicita un despliegue con [POST /api/v1/deploy](https://coolify.io/docs/api/endpoints/deployments/deploy-by-tag-or-uuid)
para el UUID `qounqlrwueb9zixwhjw5bpb8`. Verifica que la revisión activa sea la esperada.

Tras publicar una revisión completa se pueden comprobar la API y los dossiers contra los archivos locales.

```bash
npm run check:agents -- --url=https://radar-agentes.72.60.159.20.sslip.io
```
