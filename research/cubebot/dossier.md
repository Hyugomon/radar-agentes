# cubebot — dossier de investigación

- **Repo**: https://github.com/vicotrbb/cubebot
- **Web oficial**: https://cubebot.io
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 175 · **Forks**: 13
- **Último push**: 2026-12-23T00:10:59Z · **Última release**: 2026-12-22
- **Revisado**: 2026-12-26 · **Confianza**: 65/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Plataforma self-hosted para un equipo de agentes persistentes: cada uno con memoria, workspace y computadora aislada (KVM o contenedor), salas, equipos, tareas, rutinas, conectores y aprobaciones.

> Agentes persistentes en tu propia infraestructura.

## Release revisada

- **Tag**: [v0.9.0](https://github.com/vicotrbb/cubebot/releases/tag/v0.9.0)
- **Fecha**: 2026-12-22 (hace 4 días)
- **Estado**: activo · **Releases en 90 días**: 64
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Rediseña la consola y separa los recursos personales, las cuentas gestionadas por agente y la vista del auditor.

**Impacto en la ficha**: Recalificación de 85.50 a 82.15 (-3.35). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.8.0` · **Publicaciones detectadas**: 2

- [`v0.9.0`](https://github.com/vicotrbb/cubebot/releases/tag/v0.9.0) (2026-12-22)
- [`v0.8.1`](https://github.com/vicotrbb/cubebot/releases/tag/v0.8.1) (2026-12-16)

## Revisión de código y uso

Código examinado en [v0.9.0 · 41db90e3](https://github.com/vicotrbb/cubebot/commit/41db90e30a7b1bb73c7bbf9763f956acece84b19) del 2026-12-22.
La nota anterior del 2026-12-10 fue **85.50**. La nueva es **82.15**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **80** | El orquestador solicita retirar ejecuciones que quedaron en mal estado. Esto ayuda a recuperar el servicio sin garantizar que termine el encargo. [Código · L31](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/agents/kubernetes/recovery.rs#L31) |
| Bots y equipo | 90 | **78** | Construye y modifica equipos desde una herramienta. La evidencia sobre entrega automática completa es más limitada. [Código · L253](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/teams/tool.rs#L253) |
| Interfaz | 70 | **77** | La tarjeta de acción envía la negativa al servidor y distingue una solicitud usada de una aprobada. [Código · L51](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/web/src/features/chat/ActionApproval.tsx#L51) |
| Uso de PC | 92 | **89** | Convierte desplazamientos en eventos de ratón y limita su amplitud. Se comunica con una computadora aislada. [Código · L266](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266) |

## Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Cada agente dispone de su propio espacio de trabajo.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/README.md)

### ✅ Computadora propia
  - [Convierte desplazamientos en eventos de ratón y limita su amplitud. Se comunica con una computadora aislada.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266)

### ✅ Memoria
  - [Agentes con espacio y recuerdos editables](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/api/memories.rs#L109)

### ✅ Rutinas
  - [Calendario y eventos de conexiones](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/routines.rs#L881)

### ✅ Apps reales
  - [Convierte desplazamientos en eventos de ratón y limita su amplitud. Se comunica con una computadora aislada.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266)

### ✅ Coordinación
  - [Construye y modifica equipos desde una herramienta. La evidencia sobre entrega automática completa es más limitada.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/teams/tool.rs#L253)

### ✅ Aprobaciones
  - [Tarjetas de acción por solicitud](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/web/src/features/chat/ActionApproval.tsx#L51)

### ✅ Desatendido
  - [El orquestador solicita retirar ejecuciones que quedaron en mal estado. Esto ayuda a recuperar el servicio sin garantizar que termine el encargo.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/agents/kubernetes/recovery.rs#L31)

## Puntuación

Grok Score: **82.15** · Tier **S** · ADN **100**

- **Capacidad** · 85/100
- **Autonomía** · 80/100
- **Uso de PC** · 89/100
- **Memoria** · 80/100
- **Rutinas** · 83/100
- **Bots y equipo** · 78/100
- **Control y permisos** · 84/100
- **Interfaz** · 77/100

## Fortalezas

- Especialmente interesante para quien administra sus propios entornos de ejecución.

## Lo que le falta / riesgos

- La infraestructura y la falta de experiencias independientes dejan dudas sobre el uso cotidiano.

## Perfil, rutinas y control

Agentes con espacio y recuerdos editables. Calendario y eventos de conexiones. Tarjetas de acción por solicitud.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/vicotrbb/cubebot) · consultado 2026-12-26
- [README de la revisión](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/vicotrbb/cubebot/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/vicotrbb/cubebot/commit/0097a71276140f6e9320ae995a04995d18bdd872) · consultado 2026-12-26
- [Publicación v0.9.0](https://github.com/vicotrbb/cubebot/releases/tag/v0.9.0) · consultado 2026-12-26
- [recovery.rs · L31](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/agents/kubernetes/recovery.rs#L31) · consultado 2026-12-26
- [tool.rs · L253](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/teams/tool.rs#L253) · consultado 2026-12-26
- [ActionApproval.tsx · L51](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/web/src/features/chat/ActionApproval.tsx#L51) · consultado 2026-12-26
- [computer.rs · L266](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266) · consultado 2026-12-26
- [routines.rs · L881](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/routines.rs#L881) · consultado 2026-12-26
- [memories.rs · L109](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/api/memories.rs#L109) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
