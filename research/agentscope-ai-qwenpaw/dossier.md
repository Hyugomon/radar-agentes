# QwenPaw — dossier de investigación

- **Repo**: https://github.com/agentscope-ai/QwenPaw
- **Web oficial**: http://qwenpaw.agentscope.io/
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Python
- **Estrellas**: 38763 · **Forks**: 3387
- **Último push**: 2026-12-25T08:35:23Z · **Última release**: 2026-12-25
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: assistant · **Categoría**: teams

## Qué es

Asistente open source de AgentScope (local o en la nube) con memoria en tres capas (ReMe), browser-use y computer-use, tareas programadas (cron), subagentes y protocolo ACP, modelos locales Piccolo para revisión de herramientas y conexión a Telegram, Discord, DingTalk, Lark, WeChat y QQ.

> Asistente personal open source.

## Release revisada

- **Tag**: [v2.3.1.post1](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1.post1)
- **Fecha**: 2026-12-25 (hace 1 días)
- **Estado**: activo · **Releases en 90 días**: 16
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Corrige el cálculo de fechas límite de tareas repetidas entre zonas horarias y actualiza las herramientas de creación de vídeo.

**Impacto en la ficha**: Recalificación de 78.05 a 82.50 (+4.45). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v2.3.1-beta.2` · **Publicaciones detectadas**: 3

- [`v2.3.1.post1`](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1.post1) (2026-12-25)
- [`v2.3.1`](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1) (2026-12-15)
- [`v2.3.1-beta.3`](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.3) (2026-12-11, pre-release)

## Revisión de código y uso

Código examinado en [v2.3.1.post1 · 4f833b72](https://github.com/agentscope-ai/QwenPaw/commit/4f833b729b179b76714ddff5bd1fcb6385bdf652) del 2026-12-25.
La nota anterior del 2026-12-10 fue **78.05**. La nueva es **82.50**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **83** | Descuenta cada recuperación del mismo presupuesto cuando se desborda el contexto. Impide que el proveedor provoque un ciclo sin fin. [Código · L65](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/context/overflow_recovery.py#L65) |
| Bots y equipo | 78 | **80** | Valida qué destinos admite cada rol antes de delegar. Las herramientas de terminal mantienen sesiones por propietario. [Código · L88](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/plugins/apps/qwenpaw-creator/backend/services/file_agent_runtime/subagents.py#L88) |
| Interfaz | 70 | **75** | La consola conserva las autorizaciones pendientes en un contexto común. La lectura de historiales extensos aún presenta fricción. [Código · L14](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src/contexts/ApprovalContext.tsx#L14) |
| Uso de PC | 81 | **84** | Gestiona el proceso auxiliar y la cesión del foco de escritorio. La autorización para usar una aplicación se solicita por separado. [Código · L1142](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142) |

## Experiencias y reportes públicos

- [Reporte en GitHub #9505](https://github.com/agentscope-ai/QwenPaw/issues/9505) (2026-12-26, abierto al corte). En Windows con 2.3.1.post1 se reportaron saltos de desplazamiento al cargar mensajes antiguos.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Las funciones de los agentes delimitan a quién pueden delegar.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/README.md)

### ✅ Computadora propia
  - [Gestiona el proceso auxiliar y la cesión del foco de escritorio. La autorización para usar una aplicación se solicita por separado.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142)

### ✅ Memoria
  - [La búsqueda acepta etiquetas y puntuación mínima y admite reordenar candidatos.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/memory/reme_light_memory_manager.py#L1011)

### ✅ Rutinas
  - [Tareas por horario y zona horaria](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/README.md)

### ✅ Apps reales
  - [Gestiona el proceso auxiliar y la cesión del foco de escritorio. La autorización para usar una aplicación se solicita por separado.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142)

### ✅ Coordinación
  - [Valida qué destinos admite cada rol antes de delegar. Las herramientas de terminal mantienen sesiones por propietario.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/plugins/apps/qwenpaw-creator/backend/services/file_agent_runtime/subagents.py#L88)

### ✅ Aprobaciones
  - [Solicitud vinculada a la aplicación](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src/contexts/ApprovalContext.tsx#L14)

### ✅ Desatendido
  - [Descuenta cada recuperación del mismo presupuesto cuando se desborda el contexto. Impide que el proveedor provoque un ciclo sin fin.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/context/overflow_recovery.py#L65)

## Puntuación

Grok Score: **82.5** · Tier **S** · ADN **100**

- **Capacidad** · 86/100
- **Autonomía** · 83/100
- **Uso de PC** · 84/100
- **Memoria** · 85/100
- **Rutinas** · 84/100
- **Bots y equipo** · 80/100
- **Control y permisos** · 84/100
- **Interfaz** · 75/100

## Fortalezas

- Buen equilibrio entre automatización programada, permisos y acceso al equipo.

## Lo que le falta / riesgos

- Las conversaciones de varios días pueden ser difíciles de revisar en el cliente de escritorio.

## Perfil, rutinas y control

Agentes con historial separado y memoria consultable. Tareas por horario y zona horaria. Solicitud vinculada a la aplicación.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/agentscope-ai/QwenPaw) · consultado 2026-12-26
- [README de la revisión](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/agentscope-ai/QwenPaw/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/agentscope-ai/QwenPaw/commit/1810938888e16c0362632ad46ef8753db2788974) · consultado 2026-12-26
- [Publicación v2.3.1.post1](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1.post1) · consultado 2026-12-26
- [overflow_recovery.py · L65](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/context/overflow_recovery.py#L65) · consultado 2026-12-26
- [subagents.py · L88](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/plugins/apps/qwenpaw-creator/backend/services/file_agent_runtime/subagents.py#L88) · consultado 2026-12-26
- [ApprovalContext.tsx · L14](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src/contexts/ApprovalContext.tsx#L14) · consultado 2026-12-26
- [computer_use_runtime.rs · L1142](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142) · consultado 2026-12-26
- [approval.rs · L39](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_server/approval.rs#L39) · consultado 2026-12-26
- [terminal.py · L84](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/services/terminal.py#L84) · consultado 2026-12-26
- [Reporte en GitHub #9505](https://github.com/agentscope-ai/QwenPaw/issues/9505) · consultado 2026-12-26
- [reme_light_memory_manager.py · L1011](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/memory/reme_light_memory_manager.py#L1011) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
