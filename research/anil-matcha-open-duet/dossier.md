# suparagent — dossier de investigación

- **Repo**: https://github.com/Anil-matcha/suparagent
- **Web oficial**: https://suparagent.ai
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Python
- **Estrellas**: 7426 · **Forks**: 993
- **Último push**: 2026-12-26T12:31:35Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Alternativa open source y autoalojable a Grok Bot y Claude Duet: agentes con nombre, memoria, rutinas, computadora aislada propia y aprobación antes de actuar; ahora con espacios compartidos, roles y permisos.

> Equipo de agentes con computadoras aisladas.

## Release revisada

- **Tag**: [v0.8.19](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.19)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 32
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La comparación con 0.8.18 incorpora un asistente web, rutinas que pueden avanzar sin esperar y recuperación de actualizaciones de escritorio.

**Impacto en la ficha**: Recalificación de 85.10 a 81.55 (-3.55). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.8.14` · **Publicaciones detectadas**: 5

- [`v0.8.19`](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.19) (2026-12-26, pre-release)
- [`v0.8.18`](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.18) (2026-12-26, pre-release)
- [`v0.8.17`](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.17) (2026-12-24, pre-release)
- [`v0.8.16`](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.16) (2026-12-22, pre-release)
- [`v0.8.15`](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.15) (2026-12-19, pre-release)

## Revisión de código y uso

Código examinado en [v0.8.19 · d14648b5](https://github.com/Anil-matcha/suparagent/commit/d14648b5cea8439a2ffc1387c50bea9e71c27e8f) del 2026-12-26.
La nota anterior del 2026-12-10 fue **85.10**. La nueva es **81.55**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 81 | **78** | Un bloqueo elige qué proceso ejecuta el planificador. La continuidad depende de que ese servicio siga activo. [Código · L60](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60) |
| Bots y equipo | 90 | **86** | Registra quién aceptó el trabajo y el número de intento. Permite rastrear encargos que cambian de responsable. [Código · L290](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/work_dispatcher.py#L290) |
| Interfaz | 71 | **78** | El panel carga el historial, enlaza al hilo de ejecución y permite cancelar una tarea. [Código · L76](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/frontend/components/chat/WorkExecutionPanel.tsx#L76) |
| Uso de PC | 88 | **83** | Serializa el acceso al controlador y limita las acciones de pantalla por turno. Mantiene además un entorno por usuario. [Código · L134](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134) |

## Experiencias y reportes públicos

- [Reporte en GitHub #206](https://github.com/Anil-matcha/suparagent/issues/206) (2026-10-24, cerrado al corte). Un reporte antiguo de Duet describía dependencia de la ventana abierta. Se cerró y no demuestra ese comportamiento en 0.8.19.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El equipo se compone de agentes con nombre y funciones asignadas.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/README.md)

### ✅ Computadora propia
  - [Serializa el acceso al controlador y limita las acciones de pantalla por turno. Mantiene además un entorno por usuario.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134)

### ✅ Memoria
  - [Agentes con memoria temática](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/agent_memory.py#L286)

### ✅ Rutinas
  - [Un planificador activo por servicio](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60)

### ✅ Apps reales
  - [Serializa el acceso al controlador y limita las acciones de pantalla por turno. Mantiene además un entorno por usuario.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134)

### ✅ Coordinación
  - [Registra quién aceptó el trabajo y el número de intento. Permite rastrear encargos que cambian de responsable.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/work_dispatcher.py#L290)

### ✅ Aprobaciones
  - [Caducidad y cancelación de permisos locales](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/local_approval_broker.py#L137)

### ✅ Desatendido
  - [Un bloqueo elige qué proceso ejecuta el planificador. La continuidad depende de que ese servicio siga activo.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60)

## Puntuación

Grok Score: **81.55** · Tier **S** · ADN **100**

- **Capacidad** · 84/100
- **Autonomía** · 78/100
- **Uso de PC** · 83/100
- **Memoria** · 81/100
- **Rutinas** · 81/100
- **Bots y equipo** · 86/100
- **Control y permisos** · 83/100
- **Interfaz** · 78/100

## Fortalezas

- Ofrece buen seguimiento del responsable de cada trabajo.

## Lo que le falta / riesgos

- La publicación es preliminar y la ejecución continua depende del modo de instalación.

## Perfil, rutinas y control

Agentes con memoria temática. Un planificador activo por servicio. Caducidad y cancelación de permisos locales.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/Anil-matcha/suparagent) · consultado 2026-12-26
- [README de la revisión](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Anil-matcha/suparagent/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Anil-matcha/suparagent/commit/52a19a9237868535da80023732d6687c6f3cbf7c) · consultado 2026-12-26
- [Comparación con 0.8.18](https://github.com/Anil-matcha/suparagent/compare/v0.8.18...v0.8.19) · consultado 2026-12-26
- [Publicación v0.8.19](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.19) · consultado 2026-12-26
- [scheduler_lock.py · L60](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60) · consultado 2026-12-26
- [work_dispatcher.py · L290](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/work_dispatcher.py#L290) · consultado 2026-12-26
- [WorkExecutionPanel.tsx · L76](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/frontend/components/chat/WorkExecutionPanel.tsx#L76) · consultado 2026-12-26
- [local_browser_server.py · L134](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134) · consultado 2026-12-26
- [user_sandbox_service.py · L97](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/user_sandbox_service.py#L97) · consultado 2026-12-26
- [local_approval_broker.py · L137](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/local_approval_broker.py#L137) · consultado 2026-12-26
- [agent_memory.py · L286](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/agent_memory.py#L286) · consultado 2026-12-26
- [Reporte en GitHub #206](https://github.com/Anil-matcha/suparagent/issues/206) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
