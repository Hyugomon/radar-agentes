# dontbemichael — dossier de investigación

- **Repo**: https://github.com/agentvivekkumar/dontbemichael
- **Web oficial**: https://dontbemichael.com
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 1593 · **Forks**: 629
- **Último push**: 2026-12-26T19:15:24Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Una «oficina» de agentes de IA de escritorio (macOS y Windows) para pequeñas empresas: Michael, el office manager, reparte el trabajo entre compañeros con rol, carpeta y memoria propios, y te escala en la bandeja «Needs you» solo lo que requiere tu decisión. Todo corre en tu computadora y se apoya en tus suscripciones existentes de Claude Code y Codex.

> Una oficina de agentes para tu negocio.

## Release revisada

- **Tag**: [v0.7.4](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.4)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 72
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Las preguntas omitidas vuelven al usuario y se ajusta el seguimiento de decisiones en la oficina.

**Impacto en la ficha**: Recalificación de 70.15 a 74.45 (+4.30). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.5.8` · **Publicaciones detectadas**: 16

- [`v0.7.4`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.4) (2026-12-26)
- [`v0.7.3`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.3) (2026-12-24)
- [`v0.7.2`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.2) (2026-12-23)
- [`v0.7.1`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.1) (2026-12-23)
- [`v0.7.0`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.0) (2026-12-22)
- [`v0.6.9`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.9) (2026-12-21)
- [`v0.6.8`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.8) (2026-12-20)
- [`v0.6.7`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.7) (2026-12-19)
- [`v0.6.6`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.6) (2026-12-18)
- [`v0.6.5`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.5) (2026-12-17)
- [`v0.6.4`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.4) (2026-12-17)
- [`v0.6.3`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.3) (2026-12-16)
- [`v0.6.2`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.2) (2026-12-15)
- [`v0.6.1`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.1) (2026-12-14)
- [`v0.6.0`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.0) (2026-12-12)
- [`v0.5.9`](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.9) (2026-12-12)

## Revisión de código y uso

Código examinado en [v0.7.4 · 417c5124](https://github.com/agentvivekkumar/dontbemichael/commit/417c512444bb2a61a42ad0f69df73d04840ffe64) del 2026-12-26.
La nota anterior del 2026-12-10 fue **70.15**. La nueva es **74.45**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 60 | **74** | Tramita propuestas de horario y permite que el responsable apruebe o consulte al dueño. La operación depende de los motores locales. [Código · L183](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183) |
| Bots y equipo | 90 | **86** | Detecta una asignación entre pares y la deriva al responsable. Funciona bien para una jerarquía centralizada. [Código · L51](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/shared/handoffRule.ts#L51) |
| Interfaz | 57 | **80** | Permite revisar los traspasos de un trabajo y enviar una decisión. En correo conserva los cambios solicitados. [Código · L526](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/renderer/src/components/JobChangeReview.tsx#L526) |
| Uso de PC | 67 | **48** | Abre terminales en carpetas concretas y aprovecha herramientas conectadas. No confirmé manejo general de ventanas. [Código · L26](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/terminalAtFolder.ts#L26) |

## Experiencias y reportes públicos

- [Reporte en GitHub #847](https://github.com/agentvivekkumar/dontbemichael/issues/847) (2026-12-17, cerrado al corte). Tras agotar la cuota de Claude, un usuario de 0.6.5 no pudo cerrar la oficina. El mantenedor comunicó la corrección en 0.6.8.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Cada miembro tiene un cargo y una carpeta asignada.](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Miembros con notas y procedimientos por carpeta](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/teamMemory.ts#L19)

### ✅ Rutinas
  - [Horarios tramitados por el coordinador](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183)

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ✅ Coordinación
  - [Detecta una asignación entre pares y la deriva al responsable. Funciona bien para una jerarquía centralizada.](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/shared/handoffRule.ts#L51)

### ✅ Aprobaciones
  - [Revisión del correo antes del envío](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/mailApprovals.ts#L479)

### ✅ Desatendido
  - [Tramita propuestas de horario y permite que el responsable apruebe o consulte al dueño. La operación depende de los motores locales.](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183)

## Puntuación

Grok Score: **74.45** · Tier **A** · ADN **68**

- **Capacidad** · 77/100
- **Autonomía** · 74/100
- **Uso de PC** · 48/100
- **Memoria** · 81/100
- **Rutinas** · 77/100
- **Bots y equipo** · 86/100
- **Control y permisos** · 82/100
- **Interfaz** · 80/100

## Fortalezas

- Especialmente útil para centralizar encargos y revisar mensajes antes de enviarlos.

## Lo que le falta / riesgos

- El coordinador y la cuota del motor pueden frenar a toda la oficina.

## Perfil, rutinas y control

Miembros con notas y procedimientos por carpeta. Horarios tramitados por el coordinador. Revisión del correo antes del envío.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/agentvivekkumar/dontbemichael) · consultado 2026-12-26
- [README de la revisión](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/agentvivekkumar/dontbemichael/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/agentvivekkumar/dontbemichael/commit/29686a0cc06434385bd5b23f5a6e45b949d0e7d3) · consultado 2026-12-26
- [Publicación v0.7.4](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.4) · consultado 2026-12-26
- [scheduleRequests.ts · L183](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183) · consultado 2026-12-26
- [handoffRule.ts · L51](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/shared/handoffRule.ts#L51) · consultado 2026-12-26
- [JobChangeReview.tsx · L526](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/renderer/src/components/JobChangeReview.tsx#L526) · consultado 2026-12-26
- [terminalAtFolder.ts · L26](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/terminalAtFolder.ts#L26) · consultado 2026-12-26
- [teamMemory.ts · L19](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/teamMemory.ts#L19) · consultado 2026-12-26
- [mailApprovals.ts · L479](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/mailApprovals.ts#L479) · consultado 2026-12-26
- [Reporte en GitHub #847](https://github.com/agentvivekkumar/dontbemichael/issues/847) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
