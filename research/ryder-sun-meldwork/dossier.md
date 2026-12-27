# Meldwork — dossier de investigación

- **Repo**: https://github.com/Ryder-Sun/Meldwork
- **Web oficial**: https://ryder-sun.github.io/Meldwork/
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: JavaScript
- **Estrellas**: 1512 · **Forks**: 103
- **Último push**: 2026-11-16T05:27:33Z · **Última release**: 2026-11-02
- **Revisado**: 2026-12-26 · **Confianza**: 60/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Meldwork es una app de escritorio local-first para macOS donde varios agentes que ya usas trabajan como un equipo sobre un mismo objetivo, con alcance y permisos acotados, decisiones humanas en el bucle y entregables que quedan en tu máquina. Está pensada para quien ya tiene agentes instalados y quiere coordinarlos sin reenviar contexto ni empalmar salidas a mano.

> Varios agentes trabajando en tu Mac.

## Release revisada

- **Tag**: [Meldwork-V1.0.9](https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.9)
- **Fecha**: 2026-11-02 (hace 54 días)
- **Estado**: estable · **Releases en 90 días**: 4
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La vista previa para Mac exige acuerdo sobre una misma entrega antes de cerrar el debate. La rama posterior corrige el direccionamiento de agentes en la nube.

**Impacto en la ficha**: Recalificación de 68.80 a 64.95 (-3.85). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `Meldwork-V1.0.9` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · db9b6c84](https://github.com/Ryder-Sun/Meldwork/commit/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397) del 2026-11-16.
La nota anterior del 2026-12-10 fue **68.80**. La nueva es **64.95**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 62 | **72** | Clasifica fallos, limita los reintentos y aplica esperas. La cola gestiona una tarea activa, sin evidencia suficiente de rutinas periódicas. [Código · L201](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/local-workspace-auto-runner-recovery.cjs#L201) |
| Bots y equipo | 90 | **85** | Valida que las asignaciones coincidan con el participante y la función previstos antes de aceptar la propuesta conjunta. [Código · L1675](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/collaboration/orchestration-v4-records.cjs#L1675) |
| Interfaz | 59 | **71** | La cronología expone el progreso de cada ejecución y la vista previa de adjuntos. La instalación de la versión publicada es específica de Mac. [Código · L15](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/frontend/src/conversationControllers.js#L15) |
| Uso de PC | 73 | **46** | Gestiona procesos de herramientas locales por ACP y restringe el permiso de escritura. Eso no acredita control gráfico del equipo. [Código · L545](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/agents/cli/cli-acp-runner.cjs#L545) |

## Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ❌ Identidad
  - Evidencia insuficiente para marcar este pilar.

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ❌ Memoria
  - Evidencia insuficiente para marcar este pilar.

### ❌ Rutinas
  - Evidencia insuficiente para marcar este pilar.

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ✅ Coordinación
  - [Valida que las asignaciones coincidan con el participante y la función previstos antes de aceptar la propuesta conjunta.](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/collaboration/orchestration-v4-records.cjs#L1675)

### ✅ Aprobaciones
  - [El modo de lectura limita las escrituras](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/run-permission-cap.cjs#L14)

### ❌ Desatendido
  - Evidencia insuficiente para marcar este pilar.

## Puntuación

Grok Score: **64.95** · Tier **B** · ADN **22**

- **Capacidad** · 72/100
- **Autonomía** · 72/100
- **Uso de PC** · 46/100
- **Memoria** · 56/100
- **Rutinas** · 39/100
- **Bots y equipo** · 85/100
- **Control y permisos** · 78/100
- **Interfaz** · 71/100

## Fortalezas

- Buena elección para comparar propuestas y negociar una entrega entre agentes existentes.

## Lo que le falta / riesgos

- Los conocimientos conectados y el contexto del proyecto no prueban memoria individual ni trabajo periódico en ausencia del usuario.

## Perfil, rutinas y control

Participantes externos y contexto seleccionado. Cola asociada a una tarea concreta. El modo de lectura limita las escrituras.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/Ryder-Sun/Meldwork) · consultado 2026-12-26
- [README de la revisión](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Ryder-Sun/Meldwork/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Ryder-Sun/Meldwork/commit/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397) · consultado 2026-12-26
- [Publicación Meldwork-V1.0.9](https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.9) · consultado 2026-12-26
- [local-workspace-auto-runner-recovery.cjs · L201](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/local-workspace-auto-runner-recovery.cjs#L201) · consultado 2026-12-26
- [orchestration-v4-records.cjs · L1675](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/collaboration/orchestration-v4-records.cjs#L1675) · consultado 2026-12-26
- [conversationControllers.js · L15](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/frontend/src/conversationControllers.js#L15) · consultado 2026-12-26
- [cli-acp-runner.cjs · L545](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/agents/cli/cli-acp-runner.cjs#L545) · consultado 2026-12-26
- [run-permission-cap.cjs · L14](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/run-permission-cap.cjs#L14) · consultado 2026-12-26
- [knowledge-connector-memory.cjs · L131](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/knowledge/knowledge-connector-memory.cjs#L131) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
