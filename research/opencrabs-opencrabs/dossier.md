# opencrabs — dossier de investigación

- **Repo**: https://github.com/opencrabs/opencrabs
- **Web oficial**: https://opencrabs.com
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 1070 · **Forks**: 112
- **Último push**: 2026-12-25T08:17:06Z · **Última release**: 2026-12-25
- **Revisado**: 2026-12-26 · **Confianza**: 70/100
- **Tipo**: agent · **Categoría**: general

## Qué es

Agente autónomo de autoalojamiento escrito en Rust que, en un único binario con TUI, CLI y daemon, construye apps y backends, gestiona archivos, investiga y programa tareas, y se conecta a canales de chat como Discord o Telegram. Está pensado para usuarios técnicos que quieren un agente personal persistente sin telemetría ni dependencia de un proveedor.

> Agente en Rust con terminal, escritorio y sesiones remotas.

## Release revisada

- **Tag**: [v0.7.0](https://github.com/opencrabs/opencrabs/releases/tag/v0.7.0)
- **Fecha**: 2026-12-25 (hace 1 días)
- **Estado**: activo · **Releases en 90 días**: 11
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Las conversaciones remotas se abren en paneles separados y admiten acciones sobre el equipo enlazado desde el escritorio.

**Impacto en la ficha**: Recalificación de 77.05 a 79.70 (+2.65). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.6.2` · **Publicaciones detectadas**: 1

- [`v0.7.0`](https://github.com/opencrabs/opencrabs/releases/tag/v0.7.0) (2026-12-25)

## Revisión de código y uso

Código examinado en [v0.7.0 · 477022df](https://github.com/opencrabs/opencrabs/commit/477022df8185bcd871c611c1fddfa240b5f36173) del 2026-12-25.
La nota anterior del 2026-12-10 fue **77.05**. La nueva es **79.70**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 77 | **81** | Recupera avisos pendientes tras reiniciar e identifica trabajos interrumpidos. Informar del corte no garantiza finalizar el trabajo. [Código · L326](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/agent/service/restart_recovery.rs#L326) |
| Bots y equipo | 82 | **81** | Crea subagentes con un proveedor y estado de ejecución propio. La persistencia del estado facilita el seguimiento. [Código · L712](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/subagent/spawn.rs#L712) |
| Interfaz | 68 | **77** | Envía las decisiones de aprobación a la sesión remota elegida y admite autorizar por turno. [Código · L182](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/gui/remote_approval.rs#L182) |
| Uso de PC | 80 | **70** | Compara capturas de la página para advertir si la acción anterior no cambió el resultado. Solo verifiqué esta capacidad en el navegador. [Código · L142](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142) |

## Experiencias y reportes públicos

- [Colaborador en GitHub #3562](https://github.com/opencrabs/opencrabs/issues/3562) (2026-12-25, abierto al corte). Un contribuidor describe propuestas de habilidades que el comando de aplicación omite o rechaza.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Los perfiles separan al agente principal de los ayudantes.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/README.md)

### ✅ Computadora propia
  - [Compara capturas de la página para advertir si la acción anterior no cambió el resultado. Solo verifiqué esta capacidad en el navegador.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142)

### ✅ Memoria
  - [Perfiles y recuperación de fragmentos de MEMORY.md](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/memory_recall.rs#L149)

### ✅ Rutinas
  - [Planificador con disparadores y registro de resultados](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/cron/scheduler.rs#L768)

### ✅ Apps reales
  - [Compara capturas de la página para advertir si la acción anterior no cambió el resultado. Solo verifiqué esta capacidad en el navegador.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142)

### ✅ Coordinación
  - [Crea subagentes con un proveedor y estado de ejecución propio. La persistencia del estado facilita el seguimiento.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/subagent/spawn.rs#L712)

### ✅ Aprobaciones
  - [Autorizaciones ligadas a sesión y solicitud](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/gui/remote_approval.rs#L182)

### ✅ Desatendido
  - [Recupera avisos pendientes tras reiniciar e identifica trabajos interrumpidos. Informar del corte no garantiza finalizar el trabajo.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/agent/service/restart_recovery.rs#L326)

## Puntuación

Grok Score: **79.7** · Tier **A** · ADN **100**

- **Capacidad** · 82/100
- **Autonomía** · 81/100
- **Uso de PC** · 70/100
- **Memoria** · 84/100
- **Rutinas** · 86/100
- **Bots y equipo** · 81/100
- **Control y permisos** · 81/100
- **Interfaz** · 77/100

## Fortalezas

- Buen candidato para automatización remota con recuperación de avisos y memoria consultable.

## Lo que le falta / riesgos

- El mecanismo de aplicar mejoras propuestas todavía presenta casos sin resolver.

## Perfil, rutinas y control

Perfiles y recuperación de fragmentos de MEMORY.md. Planificador con disparadores y registro de resultados. Autorizaciones ligadas a sesión y solicitud.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/opencrabs/opencrabs) · consultado 2026-12-26
- [README de la revisión](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/LICENSE.md) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/opencrabs/opencrabs/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/opencrabs/opencrabs/commit/477022df8185bcd871c611c1fddfa240b5f36173) · consultado 2026-12-26
- [Publicación v0.7.0](https://github.com/opencrabs/opencrabs/releases/tag/v0.7.0) · consultado 2026-12-26
- [restart_recovery.rs · L326](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/agent/service/restart_recovery.rs#L326) · consultado 2026-12-26
- [spawn.rs · L712](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/subagent/spawn.rs#L712) · consultado 2026-12-26
- [remote_approval.rs · L182](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/gui/remote_approval.rs#L182) · consultado 2026-12-26
- [screenshot.rs · L142](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142) · consultado 2026-12-26
- [scheduler.rs · L768](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/cron/scheduler.rs#L768) · consultado 2026-12-26
- [memory_recall.rs · L149](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/memory_recall.rs#L149) · consultado 2026-12-26
- [Colaborador en GitHub #3562](https://github.com/opencrabs/opencrabs/issues/3562) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
