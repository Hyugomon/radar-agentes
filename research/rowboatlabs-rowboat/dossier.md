# rowboat — dossier de investigación

- **Repo**: https://github.com/rowboatlabs/rowboat
- **Web oficial**: https://www.rowboatlabs.com
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 18407 · **Forks**: 1848
- **Último push**: 2026-12-26T17:11:23Z · **Última release**: 2026-12-22
- **Revisado**: 2026-12-26 · **Confianza**: 65/100
- **Tipo**: assistant · **Categoría**: teams

## Qué es

Asistente open source que organiza equipos de AI coworkers en Spaces: agentes hosted o locales con rol y personalidad, tableros compartidos, aprobaciones y acceso web/móvil, sobre una memoria en grafo y correo integrado.

> Asistentes con memoria compartida en Spaces.

## Release revisada

- **Tag**: [v1.1.5](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.5)
- **Fecha**: 2026-12-22 (hace 4 días)
- **Estado**: activo · **Releases en 90 días**: 10
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: El commit publicado como versión preliminar incorpora el inicio de sesión de ChatGPT para Hermes alojado en Spaces.

**Impacto en la ficha**: Recalificación de 77.30 a 77.80 (+0.50). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v1.1.4` · **Publicaciones detectadas**: 1

- [`v1.1.5`](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.5) (2026-12-22, pre-release)

## Revisión de código y uso

Código examinado en [v1.1.5 · 02131a1b](https://github.com/rowboatlabs/rowboat/commit/02131a1b91a28533cebd3266481cbbf48460c82a) del 2026-12-22.
La nota anterior del 2026-12-10 fue **77.30**. La nueva es **77.80**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v1.1.4](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **78** | Procesa tareas periódicas y distingue las pausadas. Su continuidad depende del servicio que ejecuta los trabajos. [Código · L83](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83) |
| Bots y equipo | 86 | **75** | Reconstruye la conversación de un subagente a partir del turno hijo. El motor conectado determina cuánto puede hacer. [Código · L19](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/apps/renderer/src/components/sub-agent-block.tsx#L19) |
| Interfaz | 78 | **80** | Presenta detalles y alternativas de aprobación y permite revisar la conversación delegada sin perder el hilo principal. [Código · L14](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/harbor/packages/server/src/core/approval-card.ts#L14) |
| Uso de PC | 60 | **66** | Controla la pestaña del panel integrado si el servicio de navegador está disponible. No se verificó un escritorio completo por agente. [Código · L94](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/browser.ts#L94) |

## Experiencias y reportes públicos

- [DEV · experiencia de un contribuidor](https://dev.to/kielltampubolon/three-prs-to-rowboat-in-24-hours-one-of-them-taught-me-more-than-the-others-48cb). Un colaborador describió una vista que quedaba desactualizada al morir el proceso hijo del servidor. Es un antecedente técnico, sin confirmación en esta versión.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Los compañeros de un espacio se distinguen por su función.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [La herramienta guarda observaciones sobre el usuario en la bandeja de memoria.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/memory.ts#L22)

### ✅ Rutinas
  - [Tareas por horario o por correo entrante](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83)

### ✅ Apps reales
  - [Controla la pestaña del panel integrado si el servicio de navegador está disponible. No se verificó un escritorio completo por agente.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/browser.ts#L94)

### ✅ Coordinación
  - [Reconstruye la conversación de un subagente a partir del turno hijo. El motor conectado determina cuánto puede hacer.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/apps/renderer/src/components/sub-agent-block.tsx#L19)

### ✅ Aprobaciones
  - [Tarjetas con opciones de decisión](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/harbor/packages/server/src/core/approval-card.ts#L14)

### ✅ Desatendido
  - [Procesa tareas periódicas y distingue las pausadas. Su continuidad depende del servicio que ejecuta los trabajos.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83)

## Puntuación

Grok Score: **77.8** · Tier **A** · ADN **82**

- **Capacidad** · 82/100
- **Autonomía** · 78/100
- **Uso de PC** · 66/100
- **Memoria** · 88/100
- **Rutinas** · 80/100
- **Bots y equipo** · 75/100
- **Control y permisos** · 76/100
- **Interfaz** · 80/100

## Fortalezas

- Recomendable para mantener un historial compartido y consultar el origen de las tareas.

## Lo que le falta / riesgos

- La coordinación práctica cambia según el agente externo conectado.

## Perfil, rutinas y control

Compañeros conectados a una base de conocimiento. Tareas por horario o por correo entrante. Tarjetas con opciones de decisión.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/rowboatlabs/rowboat) · consultado 2026-12-26
- [README de la revisión](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/rowboatlabs/rowboat/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/rowboatlabs/rowboat/commit/26b3103997da136486f0ccf9d92923daab350e1f) · consultado 2026-12-26
- [Publicación v1.1.5](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.5) · consultado 2026-12-26
- [Última estable localizada](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4) · consultado 2026-12-26
- [scheduler.ts · L83](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83) · consultado 2026-12-26
- [sub-agent-block.tsx · L19](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/apps/renderer/src/components/sub-agent-block.tsx#L19) · consultado 2026-12-26
- [approval-card.ts · L14](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/harbor/packages/server/src/core/approval-card.ts#L14) · consultado 2026-12-26
- [browser.ts · L94](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/browser.ts#L94) · consultado 2026-12-26
- [memory.ts · L22](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/memory.ts#L22) · consultado 2026-12-26
- [DEV · experiencia de un contribuidor](https://dev.to/kielltampubolon/three-prs-to-rowboat-in-24-hours-one-of-them-taught-me-more-than-the-others-48cb) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
