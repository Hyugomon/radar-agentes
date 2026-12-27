# MIRA — dossier de investigación

- **Repo**: https://github.com/Vexillon-ai/MIRA
- **Web oficial**: https://github.com/Vexillon-ai/MIRA
- **Licencia**: AGPL-3.0-or-later
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: Rust
- **Estrellas**: 23 · **Forks**: 6
- **Último push**: 2026-12-26T14:06:16Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: personal

## Qué es

Agente personal que toma la iniciativa. Hace comprobaciones, entrega informes, escucha y genera voz y recuerda hechos por usuario. Se instala como un gateway con almacenamiento y proveedores configurables.

> Compañero proactivo con memoria por usuario

## Release revisada

- **Tag**: [v0.401.1](https://github.com/Vexillon-ai/MIRA/releases/tag/v0.401.1)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 34
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La beta pública corrige el uso de modelos externos de representación de texto como BGE-M3 y amplía la configuración del proveedor principal.

**Impacto en la ficha**: Recalificación de 71.40 a 71.50 (+0.10). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.399.0` · **Publicaciones detectadas**: 2

- [`v0.401.1`](https://github.com/Vexillon-ai/MIRA/releases/tag/v0.401.1) (2026-12-26, pre-release)
- [`v0.400.4`](https://github.com/Vexillon-ai/MIRA/releases/tag/v0.400.4) (2026-12-21, pre-release)

## Revisión de código y uso

Código examinado en [v0.401.1 · 999bbe42](https://github.com/Vexillon-ai/MIRA/commit/999bbe4263e760abfd34c79020672da36232c79b) del 2026-12-26.
La nota anterior del 2026-12-10 fue **71.40**. La nueva es **71.50**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **76** | El planificador genera informes por usuario y registra los fallos. También existen tareas de mantenimiento de la memoria. [Código · L352](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352) |
| Bots y equipo | 58 | **54** | Enlaza los resultados de pasos y registra rechazos. La evidencia respalda flujos con trabajadores más que una plantilla de bots autónomos. [Código · L174](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/agent/orchestrator.rs#L174) |
| Interfaz | 71 | **72** | Permite agrupar y exportar conversaciones. Los permisos revisados incluyen acciones sobre horarios y contenido de la wiki. [Código · L145](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/web/src/pages/ConversationsPage.tsx#L145) |
| Uso de PC | 48 | **55** | Prepara Chrome para Puppeteer mediante MCP. El acceso a la terminal y a un navegador configurado queda lejos de un escritorio completo. [Código · L222](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/mcp/browser.rs#L222) |

## Experiencias y reportes públicos

- [Reporte en GitHub #18](https://github.com/Vexillon-ai/MIRA/issues/18) (2026-12-25, cerrado al corte). El autor del reporte detectó que 0.400.4 ignoraba la dimensión configurada. El equipo lo confirmó e incluyó la corrección en 0.401.1.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El asistente mantiene una relación separada con cada usuario.](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Compañero con recuerdos filtrados por usuario y grupo](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/server/handlers/memory.rs#L334)

### ✅ Rutinas
  - [Informes y comprobaciones periódicas](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352)

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ❌ Coordinación
  - Evidencia insuficiente para marcar este pilar.

### ✅ Aprobaciones
  - [Revisión de horarios y wiki](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/tools/approvals.rs#L274)

### ✅ Desatendido
  - [El planificador genera informes por usuario y registra los fallos. También existen tareas de mantenimiento de la memoria.](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352)

## Puntuación

Grok Score: **71.5** · Tier **A** · ADN **56**

- **Capacidad** · 75/100
- **Autonomía** · 76/100
- **Uso de PC** · 55/100
- **Memoria** · 87/100
- **Rutinas** · 81/100
- **Bots y equipo** · 54/100
- **Control y permisos** · 76/100
- **Interfaz** · 72/100

## Fortalezas

- Muy interesante por la memoria que filtra lo visible para cada usuario y grupo.

## Lo que le falta / riesgos

- El acceso a programas de escritorio y la coordinación de identidades independientes son limitados.

## Perfil, rutinas y control

Compañero con recuerdos filtrados por usuario y grupo. Informes y comprobaciones periódicas. Revisión de horarios y wiki.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/Vexillon-ai/MIRA) · consultado 2026-12-26
- [README de la revisión](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Vexillon-ai/MIRA/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Vexillon-ai/MIRA/commit/999bbe4263e760abfd34c79020672da36232c79b) · consultado 2026-12-26
- [Publicación v0.401.1](https://github.com/Vexillon-ai/MIRA/releases/tag/v0.401.1) · consultado 2026-12-26
- [scheduler.rs · L352](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352) · consultado 2026-12-26
- [orchestrator.rs · L174](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/agent/orchestrator.rs#L174) · consultado 2026-12-26
- [ConversationsPage.tsx · L145](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/web/src/pages/ConversationsPage.tsx#L145) · consultado 2026-12-26
- [browser.rs · L222](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/mcp/browser.rs#L222) · consultado 2026-12-26
- [memory.rs · L334](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/server/handlers/memory.rs#L334) · consultado 2026-12-26
- [approvals.rs · L274](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/tools/approvals.rs#L274) · consultado 2026-12-26
- [embedding_refresh.rs · L26](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/automations/heartbeats/embedding_refresh.rs#L26) · consultado 2026-12-26
- [Reporte en GitHub #18](https://github.com/Vexillon-ai/MIRA/issues/18) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
