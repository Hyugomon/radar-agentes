# nanoMuse — dossier de investigación

- **Repo**: https://github.com/nano-muse/nanoMuse
- **Web oficial**: https://nanomuse.cn/
- **Licencia**: GPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Kotlin
- **Estrellas**: 5012 · **Forks**: 648
- **Último push**: 2026-12-26T16:22:29Z · **Última release**: 2026-12-23
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: personal

## Qué es

Agente personal open source con nombre e identidad propia que vive en Android, iOS/iPadOS, Windows, macOS, Linux y el navegador; recuerda, trabaja en segundo plano y pide aprobación antes de lo irreversible. Para usuarios que quieren un asistente personal que actúe en todos sus dispositivos.

> Tu agente, en todos tus dispositivos.

## Release revisada

- **Tag**: [v1.0.12](https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.12)
- **Fecha**: 2026-12-23 (hace 3 días)
- **Estado**: activo · **Releases en 90 días**: 37
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Conserva borradores al perder la conexión y mejora la reanudación de conversaciones largas entre dispositivos.

**Impacto en la ficha**: Recalificación de 74.65 a 77.40 (+2.75). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v1.0.11` · **Publicaciones detectadas**: 1

- [`v1.0.12`](https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.12) (2026-12-23)

## Revisión de código y uso

Código examinado en [v1.0.12 · 4c702503](https://github.com/nano-muse/nanoMuse/commit/4c702503dbd14f5b09d0f62dce9387175c6b3f98) del 2026-12-23.
La nota anterior del 2026-12-10 fue **74.65**. La nueva es **77.40**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **80** | Programa reintentos cuando Android entra en reposo. El ahorro de batería y la conectividad aún pueden aplazar el trabajo. [Código · L157](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157) |
| Bots y equipo | 55 | **41** | Asocia las decisiones a dispositivo y solicitud. Enviar una tarea a otro equipo no demuestra un grupo de bots con roles autónomos. [Código · L363](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L363) |
| Interfaz | 58 | **75** | Permite conservar decisiones desde iOS y muestra opciones de rechazo. El enlace con servidores propios añade pasos. [Código · L265](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L265) |
| Uso de PC | 85 | **86** | Distingue las acciones desatendidas de la cesión de control para iniciar sesión y valida parámetros de desplazamiento. [Código · L329](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329) |

## Experiencias y reportes públicos

- [Prueba local en Android · note](https://note.com/xshibuxshibux/n/n0d66e8e87005?hl=en). Con un modelo local en su teléfono, el autor esperó más de diez minutos por la primera respuesta. La cifra depende del dispositivo y del modelo.
- [Reporte en GitHub #1109](https://github.com/nano-muse/nanoMuse/issues/1109) (2026-12-25, abierto al corte). En TestFlight se reportó una conexión que superaba la comprobación inicial, pero fallaba al iniciar sesión en el servidor propio.

## Evidencia por pilar

### ✅ Identidad
  - [El asistente personal se mantiene al cambiar de dispositivo.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/README.md)

### ✅ Computadora propia
  - [Distingue las acciones desatendidas de la cesión de control para iniciar sesión y valida parámetros de desplazamiento.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329)

### ✅ Memoria
  - [Asistente personal con recuerdos editables](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/memory_tools.py#L151)

### ✅ Rutinas
  - [Tareas Android con reintentos durante el reposo](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157)

### ✅ Apps reales
  - [Distingue las acciones desatendidas de la cesión de control para iniciar sesión y valida parámetros de desplazamiento.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329)

### ❌ Coordinación
  - Evidencia insuficiente para marcar este pilar.

### ✅ Aprobaciones
  - [Permisos asociados al dispositivo](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L363)

### ✅ Desatendido
  - [Programa reintentos cuando Android entra en reposo. El ahorro de batería y la conectividad aún pueden aplazar el trabajo.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157)

## Puntuación

Grok Score: **77.4** · Tier **A** · ADN **88**

- **Capacidad** · 83/100
- **Autonomía** · 80/100
- **Uso de PC** · 86/100
- **Memoria** · 84/100
- **Rutinas** · 79/100
- **Bots y equipo** · 41/100
- **Control y permisos** · 84/100
- **Interfaz** · 75/100

## Fortalezas

- Buena opción para una persona que alterna el teléfono y el PC.

## Lo que le falta / riesgos

- La experiencia con un modelo local varía mucho con el hardware y el tamaño de las instrucciones.

## Perfil, rutinas y control

Asistente personal con recuerdos editables. Tareas Android con reintentos durante el reposo. Permisos asociados al dispositivo.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/nano-muse/nanoMuse) · consultado 2026-12-26
- [README de la revisión](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/nano-muse/nanoMuse/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/nano-muse/nanoMuse/commit/81b6227008c29f8626936d4fb58df2207ff70c4e) · consultado 2026-12-26
- [Publicación v1.0.12](https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.12) · consultado 2026-12-26
- [ScheduledAgentRunner.kt · L157](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157) · consultado 2026-12-26
- [NanoMuseRemoteApproval.swift · L363](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L363) · consultado 2026-12-26
- [NanoMuseRemoteApproval.swift · L265](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L265) · consultado 2026-12-26
- [computer.py · L329](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329) · consultado 2026-12-26
- [memory_tools.py · L151](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/memory_tools.py#L151) · consultado 2026-12-26
- [Prueba local en Android · note](https://note.com/xshibuxshibux/n/n0d66e8e87005?hl=en) · consultado 2026-12-26
- [Reporte en GitHub #1109](https://github.com/nano-muse/nanoMuse/issues/1109) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
