# microclaw — dossier de investigación

- **Repo**: https://github.com/microclaw/microclaw
- **Web oficial**: https://microclaw.org
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 761 · **Forks**: 144
- **Último push**: 2026-12-10T22:38:22Z · **Última release**: 2026-12-10
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: bot · **Categoría**: personal

## Qué es

MicroClaw es un asistente agéntico self-hosted escrito en Rust que vive en tus canales de chat (Discord, Telegram, web, APIs) y corre de forma continua con sesiones reanudables, memoria, skills y tareas programadas; el mismo repositorio incluye MicroClaw Code (agente de código de terminal) y un SDK embebible. Está pensado para usuarios técnicos que quieren su propio bot persistente en servidores controlados por ellos.

> Asistente self-hosted en tus canales.

## Release revisada

- **Tag**: [v1.8.7](https://github.com/microclaw/microclaw/releases/tag/v1.8.7)
- **Fecha**: 2026-12-10 (hace 16 días)
- **Estado**: reciente · **Releases en 90 días**: 51
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Actualiza la biblioteca que procesa JSON y añade un proveedor. Se conserva la versión de la revisión anterior.

**Impacto en la ficha**: Recalificación de 80.90 a 76.95 (-3.95). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v1.8.7` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [v1.8.7 · d38ce3a5](https://github.com/microclaw/microclaw/commit/d38ce3a50aad077410c56bb64ecab87fe09fdaae) del 2026-12-10.
La nota anterior del 2026-12-10 fue **80.90**. La nueva es **76.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 76 | **83** | Registra la recuperación de turnos y puede detenerse ante un resultado incierto en lugar de repetir la acción. [Código · L204](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/turn_recovery.rs#L204) |
| Bots y equipo | 84 | **78** | Limita la profundidad de los subagentes y conserva la relación con su ejecución principal. [Código · L656](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/subagents.rs#L656) |
| Interfaz | 74 | **71** | Ofrece aprobar, permitir siempre o denegar desde el chat. El control se concentra en cada petición. [Código · L33](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/web/src/chat/approval-card.tsx#L33) |
| Uso de PC | 78 | **65** | Invoca un programa externo para operar el navegador con un plazo máximo. La disponibilidad de ese programa condiciona la tarea. [Código · L293](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/browser.rs#L293) |

## Experiencias y reportes públicos

- [Reporte en GitHub #593](https://github.com/microclaw/microclaw/issues/593) (2026-12-19, abierto al corte). Una persona pidió limitar una preferencia a un proyecto y recibió respuestas contradictorias sobre su alcance. No demuestra una filtración.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El bot puede atender desde varios canales con configuración propia.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Memoria global y de bot con ámbitos distintos](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/internal/storage/memory.rs#L91)

### ✅ Rutinas
  - [Tareas por conversación y reencolado](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/src/scheduler.rs#L1209)

### ✅ Apps reales
  - [Invoca un programa externo para operar el navegador con un plazo máximo. La disponibilidad de ese programa condiciona la tarea.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/browser.rs#L293)

### ✅ Coordinación
  - [Limita la profundidad de los subagentes y conserva la relación con su ejecución principal.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/subagents.rs#L656)

### ✅ Aprobaciones
  - [Tres decisiones disponibles desde el chat](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/web/src/chat/approval-card.tsx#L33)

### ✅ Desatendido
  - [Registra la recuperación de turnos y puede detenerse ante un resultado incierto en lugar de repetir la acción.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/turn_recovery.rs#L204)

## Puntuación

Grok Score: **76.95** · Tier **A** · ADN **82**

- **Capacidad** · 80/100
- **Autonomía** · 83/100
- **Uso de PC** · 65/100
- **Memoria** · 80/100
- **Rutinas** · 84/100
- **Bots y equipo** · 78/100
- **Control y permisos** · 79/100
- **Interfaz** · 71/100

## Fortalezas

- Combina bien tareas periódicas y canales de mensajería.

## Lo que le falta / riesgos

- La separación entre recuerdos globales y del espacio merece una explicación más clara al usuario.

## Perfil, rutinas y control

Memoria global y de bot con ámbitos distintos. Tareas por conversación y reencolado. Tres decisiones disponibles desde el chat.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/microclaw/microclaw) · consultado 2026-12-26
- [README de la revisión](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/microclaw/microclaw/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/microclaw/microclaw/commit/d38ce3a50aad077410c56bb64ecab87fe09fdaae) · consultado 2026-12-26
- [Publicación v1.8.7](https://github.com/microclaw/microclaw/releases/tag/v1.8.7) · consultado 2026-12-26
- [turn_recovery.rs · L204](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/turn_recovery.rs#L204) · consultado 2026-12-26
- [subagents.rs · L656](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/subagents.rs#L656) · consultado 2026-12-26
- [approval-card.tsx · L33](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/web/src/chat/approval-card.tsx#L33) · consultado 2026-12-26
- [browser.rs · L293](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/browser.rs#L293) · consultado 2026-12-26
- [memory.rs · L91](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/internal/storage/memory.rs#L91) · consultado 2026-12-26
- [scheduler.rs · L1209](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/src/scheduler.rs#L1209) · consultado 2026-12-26
- [Reporte en GitHub #593](https://github.com/microclaw/microclaw/issues/593) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
