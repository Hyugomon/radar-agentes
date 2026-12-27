# OpenBitFun — dossier de investigación

- **Repo**: https://github.com/openBitFun/OpenBitFun
- **Web oficial**: https://openbitfun.com
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 5139 · **Forks**: 346
- **Último push**: 2026-12-26T17:51:36Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: general

## Qué es

Workspace de agentes de escritorio con runtime Rust, capacidades de computer-use y equipos de agentes. Apunta a usuarios que quieren un agente generalista más allá del código.

> Workspace de agentes con computer-use.

## Release revisada

- **Tag**: [v2.0.0-preview.2](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview.2)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 23
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La vista previa unifica paneles de sesión y corrige acciones del acompañante de escritorio. El nombre de la etiqueta identifica el canal preliminar.

**Impacto en la ficha**: Recalificación de 73.90 a 79.80 (+5.90). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v2.0.0-beta.3` · **Publicaciones detectadas**: 5

- [`v2.0.0-preview.2`](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview.2) (2026-12-26, pre-release)
- [`v2.0.0-preview`](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview) (2026-12-17, pre-release)
- [`channel-v2-preview`](https://github.com/openBitFun/OpenBitFun/releases/tag/channel-v2-preview) (2026-12-16, pre-release)
- [`v2.0.0-beta.6`](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.6) (2026-12-16, pre-release)
- [`v2.0.0-beta.5`](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.5) (2026-12-14, pre-release)

## Revisión de código y uso

Código examinado en [v2.0.0-preview.2 · bbb64d0a](https://github.com/openBitFun/OpenBitFun/commit/bbb64d0a043df98692bf3112101d790958df35d0) del 2026-12-25.
La nota anterior del 2026-12-10 fue **73.90**. La nueva es **79.80**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 72 | **82** | Comprueba la propiedad del proceso hijo antes de recuperarlo y contempla plazos de espera. El planificador conserva una cola de turnos. [Código · L263](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/coordinator/native_subagent_recovery.rs#L263) |
| Bots y equipo | 55 | **76** | Abre la sesión persistida del subagente y distingue una intervención posterior de la llamada inicial. [Código · L60](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L60) |
| Interfaz | 67 | **74** | Evita abrir una respuesta de navegación obsoleta al cambiar de sesión. Hay fricción documentada en Android. [Código · L34](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L34) |
| Uso de PC | 81 | **87** | Resuelve objetivos por nodo y envía eventos nativos de puntero desde el servicio de escritorio. [Código · L695](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695) |

## Experiencias y reportes públicos

- [Reporte en GitHub #4297](https://github.com/openBitFun/OpenBitFun/issues/4297) (2026-12-24, abierto al corte). Un reporte del cliente Android 2.0 describe que el teclado tapa el texto que se está escribiendo.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Un subagente configurable recibe identificador, nombre, instrucciones, herramientas y modelo.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/desktop/src/api/custom_agent_api.rs#L281)

### ✅ Computadora propia
  - [Resuelve objetivos por nodo y envía eventos nativos de puntero desde el servicio de escritorio.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695)

### ✅ Memoria
  - [Incorpora el resumen guardado de los recuerdos si contiene información y recorta su longitud.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/memories/read_path.rs#L25)

### ✅ Rutinas
  - [Rutinas configurables desde el entorno](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/scheduler.rs#L1304)

### ✅ Apps reales
  - [Resuelve objetivos por nodo y envía eventos nativos de puntero desde el servicio de escritorio.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695)

### ✅ Coordinación
  - [Abre la sesión persistida del subagente y distingue una intervención posterior de la llamada inicial.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L60)

### ✅ Aprobaciones
  - [Solicitudes con alcance de sesión](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/cli/src/runtime/approval.rs#L49)

### ✅ Desatendido
  - [Comprueba la propiedad del proceso hijo antes de recuperarlo y contempla plazos de espera. El planificador conserva una cola de turnos.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/coordinator/native_subagent_recovery.rs#L263)

## Puntuación

Grok Score: **79.8** · Tier **A** · ADN **100**

- **Capacidad** · 85/100
- **Autonomía** · 82/100
- **Uso de PC** · 87/100
- **Memoria** · 78/100
- **Rutinas** · 78/100
- **Bots y equipo** · 76/100
- **Control y permisos** · 74/100
- **Interfaz** · 74/100

## Fortalezas

- Especialmente útil para controlar aplicaciones gráficas desde un flujo de trabajo de escritorio.

## Lo que le falta / riesgos

- La experiencia entre pantallas y los permisos de los agentes secundarios requieren atención.

## Perfil, rutinas y control

Sesiones recuperables y memoria de largo plazo. Rutinas configurables desde el entorno. Solicitudes con alcance de sesión.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/openBitFun/OpenBitFun) · consultado 2026-12-26
- [README de la revisión](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/openBitFun/OpenBitFun/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/openBitFun/OpenBitFun/commit/c9902760a8815f34aeabc32ff9a0d50d9d0136c3) · consultado 2026-12-26
- [Publicación v2.0.0-preview.2](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview.2) · consultado 2026-12-26
- [Última estable localizada](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13) · consultado 2026-12-26
- [native_subagent_recovery.rs · L263](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/coordinator/native_subagent_recovery.rs#L263) · consultado 2026-12-26
- [subagentNavigation.ts · L60](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L60) · consultado 2026-12-26
- [subagentNavigation.ts · L34](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L34) · consultado 2026-12-26
- [pointer_input.rs · L695](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695) · consultado 2026-12-26
- [scheduler.rs · L1304](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/scheduler.rs#L1304) · consultado 2026-12-26
- [approval.rs · L49](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/cli/src/runtime/approval.rs#L49) · consultado 2026-12-26
- [Reporte en GitHub #4297](https://github.com/openBitFun/OpenBitFun/issues/4297) · consultado 2026-12-26
- [custom_agent_api.rs · L281](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/desktop/src/api/custom_agent_api.rs#L281) · consultado 2026-12-26
- [read_path.rs · L25](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/memories/read_path.rs#L25) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
