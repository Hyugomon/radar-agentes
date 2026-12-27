# LobsterAI — dossier de investigación

- **Repo**: https://github.com/netease-youdao/LobsterAI
- **Web oficial**: https://lobsterai.youdao.com
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 7021 · **Forks**: 1087
- **Último push**: 2026-12-25T09:58:11Z · **Última release**: 2026-12-22
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: general

## Qué es

Asistente de escritorio para archivos, navegación, documentos y tareas programadas. Integra traspasos en DeepSeek Harness y supervisión mediante clientes móviles y mensajería.

> Agente de escritorio con DeepSeek Harness y control móvil.

## Release revisada

- **Tag**: [2026.12.22](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22)
- **Fecha**: 2026-12-22 (hace 4 días)
- **Estado**: activo · **Releases en 90 días**: 14
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Añade traspasos entre agentes de DeepSeek Harness, edición visual de Markdown y entrega de tareas programadas al canal de mensajería de origen.

**Impacto en la ficha**: Recalificación de 71.85 a 81.85 (+10.00). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `2026.12.3` · **Publicaciones detectadas**: 4

- [`2026.12.22`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22) (2026-12-22)
- [`2026.12.17`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.17) (2026-12-18)
- [`2026.12.11`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.11) (2026-12-11)
- [`2026.12.9`](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.9) (2026-12-11)

## Revisión de código y uso

Código examinado en [2026.12.22 · 87c83fba](https://github.com/netease-youdao/LobsterAI/commit/87c83fba5bd7ee2711b323f5580934651270f7dc) del 2026-12-22.
La nota anterior del 2026-12-10 fue **71.85**. La nueva es **81.85**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 77 | **78** | Consulta preguntas pendientes y las vuelve a poner en cola. Recupera la intervención que faltaba, aunque no asegura el éxito de todo el plan. [Código · L31](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/renderer/services/nativeQuestionRecovery.ts#L31) |
| Bots y equipo | 78 | **82** | Vincula ejecuciones hijas a la sesión principal y registra si se conservaron sus mensajes. [Código · L165](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/subagentRunStore.ts#L165) |
| Interfaz | 68 | **80** | La interfaz móvil previsualiza los próximos disparos y valida que el primero esté en el futuro. [Código · L326](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/apps/ios/LobsterAI/Cloud/ScheduleChat.swift#L326) |
| Uso de PC | 60 | **86** | El servidor de herramientas enumera ventanas y envía teclas. Las decisiones que exigen presencia local se distinguen de las remotas. [Código · L1026](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseMcpServer.ts#L1026) |

## Experiencias y reportes públicos

- [Reporte en GitHub #3594](https://github.com/netease-youdao/LobsterAI/issues/3594) (2026-12-26, abierto al corte). En Windows se informó de un proceso de red que terminaba al arrancar, dejando el control telefónico fuera de servicio.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El agente principal se distingue de los destinatarios de los trabajos delegados.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Cuando la memoria está activa, añade un resumen de la tarea delegada a la nota diaria del agente.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/dsh/dshDelegatedMemoryRecorder.ts#L128)

### ✅ Rutinas
  - [Tareas con entrega al canal de origen](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/apps/ios/LobsterAI/Cloud/ScheduleChat.swift#L326)

### ✅ Apps reales
  - [El servidor de herramientas enumera ventanas y envía teclas. Las decisiones que exigen presencia local se distinguen de las remotas.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseMcpServer.ts#L1026)

### ✅ Coordinación
  - [Vincula ejecuciones hijas a la sesión principal y registra si se conservaron sus mensajes.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/subagentRunStore.ts#L165)

### ✅ Aprobaciones
  - [Decisiones locales y remotas diferenciadas](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/agentEngine/approvalDecisionService.ts#L611)

### ✅ Desatendido
  - [Consulta preguntas pendientes y las vuelve a poner en cola. Recupera la intervención que faltaba, aunque no asegura el éxito de todo el plan.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/renderer/services/nativeQuestionRecovery.ts#L31)

## Puntuación

Grok Score: **81.85** · Tier **S** · ADN **82**

- **Capacidad** · 85/100
- **Autonomía** · 78/100
- **Uso de PC** · 86/100
- **Memoria** · 79/100
- **Rutinas** · 80/100
- **Bots y equipo** · 82/100
- **Control y permisos** · 84/100
- **Interfaz** · 80/100

## Fortalezas

- Buena opción para combinar acciones en aplicaciones de escritorio y supervisión desde el móvil.

## Lo que le falta / riesgos

- El servicio de control remoto es un componente adicional que puede fallar aunque el agente local funcione.

## Perfil, rutinas y control

Agentes con archivos de memoria y consolidación opcional. Tareas con entrega al canal de origen. Decisiones locales y remotas diferenciadas.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/netease-youdao/LobsterAI) · consultado 2026-12-26
- [README de la revisión](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/netease-youdao/LobsterAI/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/netease-youdao/LobsterAI/commit/9b71ed3698bf740acd9dd4c624d41ef552f075ff) · consultado 2026-12-26
- [Publicación 2026.12.22](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22) · consultado 2026-12-26
- [nativeQuestionRecovery.ts · L31](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/renderer/services/nativeQuestionRecovery.ts#L31) · consultado 2026-12-26
- [subagentRunStore.ts · L165](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/subagentRunStore.ts#L165) · consultado 2026-12-26
- [ScheduleChat.swift · L326](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/apps/ios/LobsterAI/Cloud/ScheduleChat.swift#L326) · consultado 2026-12-26
- [computerUseMcpServer.ts · L1026](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseMcpServer.ts#L1026) · consultado 2026-12-26
- [approvalDecisionService.ts · L611](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/agentEngine/approvalDecisionService.ts#L611) · consultado 2026-12-26
- [computerUseRuntime.ts · L533](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseRuntime.ts#L533) · consultado 2026-12-26
- [Reporte en GitHub #3594](https://github.com/netease-youdao/LobsterAI/issues/3594) · consultado 2026-12-26
- [dshDelegatedMemoryRecorder.ts · L128](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/dsh/dshDelegatedMemoryRecorder.ts#L128) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
