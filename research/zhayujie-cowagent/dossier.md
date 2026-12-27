# CowAgent — dossier de investigación

- **Repo**: https://github.com/zhayujie/CowAgent
- **Web oficial**: https://cowagent.ai
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Python
- **Estrellas**: 48523 · **Forks**: 10503
- **Último push**: 2026-12-26T03:36:34Z · **Última release**: 2026-12-16
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: assistant · **Categoría**: personal

## Qué es

Asistente con memoria, programación y delegación. La edición de escritorio permite operar aplicaciones locales y responder a solicitudes desde el chat.

> Mensajería, tareas de fondo y control del PC y del teléfono.

## Release revisada

- **Tag**: [2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1)
- **Fecha**: 2026-12-16 (hace 10 días)
- **Estado**: reciente · **Releases en 90 días**: 5
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La 2.3.1 añade tareas de fondo con aprobación, automatización de PC y teléfono, historial de datos y agentes externos.

**Impacto en la ficha**: Recalificación de 68.45 a 80.95 (+12.50). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `2.3.0` · **Publicaciones detectadas**: 1

- [`2.3.1`](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1) (2026-12-16)

## Revisión de código y uso

Código examinado en [2.3.1 · d1a22809](https://github.com/zhayujie/CowAgent/commit/d1a2280953970264888d8aa37a89151842f01a00) del 2026-12-16.
La nota anterior del 2026-12-10 fue **68.45**. La nueva es **80.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 58 | **81** | Reanuda la acción aprobada en un hilo separado y registra si falla. El calendario contempla tareas únicas y periódicas. [Código · L102](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102) |
| Bots y equipo | 90 | **79** | Conserva la sesión raíz al delegar y valida las reglas antes de enviar el encargo. El canal condiciona cómo se dirige el equipo. [Código · L587](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/agent_delegate/agent_delegate.py#L587) |
| Interfaz | 80 | **74** | El chat admite confirmar o rechazar con una tarjeta. El entorno de escritorio incorpora un control para detener la actividad. [Código · L45](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/channel/web/api/chat.py#L45) |
| Uso de PC | 55 | **84** | Ejecuta clics sobre el centro de elementos observados y permite cancelar la operación. Requiere los componentes del escritorio anfitrión. [Código · L271](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/computer/computer_tool.py#L271) |

## Experiencias y reportes públicos

- [Reporte en GitHub #4477](https://github.com/zhayujie/CowAgent/issues/4477) (2026-12-20, abierto al corte). Se informó que tras un límite de cuota la indexación volvía a empezar. El mantenedor reprodujo el reenvío y enlazó un cambio posterior.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Un asistente personal responde por varios canales.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Limita los archivos de memoria al espacio de trabajo configurado.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/memory/manager.py#L329)

### ✅ Rutinas
  - [Tareas únicas y recurrentes con zona horaria](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/scheduler/scheduler_service.py#L286)

### ✅ Apps reales
  - [Ejecuta clics sobre el centro de elementos observados y permite cancelar la operación. Requiere los componentes del escritorio anfitrión.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/computer/computer_tool.py#L271)

### ✅ Coordinación
  - [Conserva la sesión raíz al delegar y valida las reglas antes de enviar el encargo. El canal condiciona cómo se dirige el equipo.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/agent_delegate/agent_delegate.py#L587)

### ✅ Aprobaciones
  - [Tarjeta de confirmación y reanudación](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102)

### ✅ Desatendido
  - [Reanuda la acción aprobada en un hilo separado y registra si falla. El calendario contempla tareas únicas y periódicas.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102)

## Puntuación

Grok Score: **80.95** · Tier **S** · ADN **82**

- **Capacidad** · 84/100
- **Autonomía** · 81/100
- **Uso de PC** · 84/100
- **Memoria** · 80/100
- **Rutinas** · 83/100
- **Bots y equipo** · 79/100
- **Control y permisos** · 83/100
- **Interfaz** · 74/100

## Fortalezas

- La actualización amplía de forma sustancial lo que se puede hacer desde mensajería.

## Lo que le falta / riesgos

- Con grandes volúmenes de memoria hay que vigilar si la sincronización llega a completar todos los lotes.

## Perfil, rutinas y control

Asistente con archivos diarios y memoria por espacio. Tareas únicas y recurrentes con zona horaria. Tarjeta de confirmación y reanudación.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/zhayujie/CowAgent) · consultado 2026-12-26
- [README de la revisión](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/zhayujie/CowAgent/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/zhayujie/CowAgent/commit/d174b6c5be77666b5433b650ad324803958062ca) · consultado 2026-12-26
- [Publicación 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1) · consultado 2026-12-26
- [approval.py · L102](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102) · consultado 2026-12-26
- [agent_delegate.py · L587](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/agent_delegate/agent_delegate.py#L587) · consultado 2026-12-26
- [chat.py · L45](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/channel/web/api/chat.py#L45) · consultado 2026-12-26
- [computer_tool.py · L271](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/computer/computer_tool.py#L271) · consultado 2026-12-26
- [scheduler_service.py · L286](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/scheduler/scheduler_service.py#L286) · consultado 2026-12-26
- [manager.py · L331](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/memory/manager.py#L331) · consultado 2026-12-26
- [computer.py · L22](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/channel/web/api/computer.py#L22) · consultado 2026-12-26
- [Reporte en GitHub #4477](https://github.com/zhayujie/CowAgent/issues/4477) · consultado 2026-12-26
- [manager.py · L329](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/memory/manager.py#L329) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
