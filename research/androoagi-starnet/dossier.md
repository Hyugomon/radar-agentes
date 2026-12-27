# starnet — dossier de investigación

- **Repo**: https://github.com/androoAGI/starnet
- **Web oficial**: https://github.com/androoAGI/starnet-releases/releases/latest
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: JavaScript
- **Estrellas**: 2135 · **Forks**: 461
- **Último push**: 2026-12-09T05:57:33Z · **Última release**: 2026-12-09
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

StarNet es una app de escritorio local-first donde creas una tripulación de agentes de IA con clases, roles, memoria y permisos propios, y la ves trabajar de verdad con modelos y herramientas reales dentro de una estación pixel-art. Está pensada para usuarios técnicos que quieren un equipo multiagente en su propia máquina con su clave (BYOK).

> Una tripulación de agentes en tu escritorio.

## Release revisada

- **Tag**: [v0.16.0](https://github.com/androoAGI/starnet/releases/tag/v0.16.0)
- **Fecha**: 2026-12-09 (hace 17 días)
- **Estado**: reciente · **Releases en 90 días**: 14
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Mantiene la versión anterior, con calendario de consumo y organización por tarjetas en configuración y expedientes.

**Impacto en la ficha**: Recalificación de 77.45 a 79.25 (+1.80). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.16.0` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [v0.16.0 · 9e6b45c9](https://github.com/androoAGI/starnet/commit/9e6b45c9d78dc24815656131853732ffc798b7ee) del 2026-12-09.
La nota anterior del 2026-12-10 fue **77.45**. La nueva es **79.25**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 70 | **81** | Exige aclarar efectos inciertos antes de continuar y contempla una recuperación diferente para lecturas. Es una distinción útil tras un fallo. [Código · L50](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/run-recovery.js#L50) |
| Bots y equipo | 90 | **83** | Conserva la generación de cada ayudante y detecta trabajadores que dejan de responder. [Código · L581](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/subagents.js#L581) |
| Interfaz | 64 | **76** | La aprobación remota reduce a un solo uso ciertos permisos de sesión. El calendario ayuda a entender el gasto por agente. [Código · L84](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/remote/approvals.js#L84) |
| Uso de PC | 79 | **73** | Envía eventos de teclado al navegador y permite adjuntar Chrome. Requiere una sesión preparada para ese modo. [Código · L3228](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228) |

## Experiencias y reportes públicos

- [Prueba de Julian Goldie](https://juliangoldie.com/starnet-ai-agent/). El autor probó agentes separados por salas y observó que cada uno genera su propio consumo. Es una reseña entusiasta sin medición comparativa.
- [Reporte en GitHub #237](https://github.com/androoAGI/starnet/issues/237) (2026-12-26, abierto al corte). Un usuario de Windows con 0.16.0 señala que una rutina sin trabajo pendiente queda registrada de forma inesperada.

## Evidencia por pilar

### ✅ Identidad
  - [Cada tripulante tiene clase y personalidad configurables.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/README.md)

### ✅ Computadora propia
  - [Envía eventos de teclado al navegador y permite adjuntar Chrome. Requiere una sesión preparada para ese modo.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228)

### ✅ Memoria
  - [Tripulantes con memoria y preferencias en disco](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/feedbackmemory.js#L136)

### ✅ Rutinas
  - [Recetas y turnos periódicos](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/README.md)

### ✅ Apps reales
  - [Envía eventos de teclado al navegador y permite adjuntar Chrome. Requiere una sesión preparada para ese modo.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228)

### ✅ Coordinación
  - [Conserva la generación de cada ayudante y detecta trabajadores que dejan de responder.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/subagents.js#L581)

### ✅ Aprobaciones
  - [Alcance limitado de la autorización remota](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/remote/approvals.js#L84)

### ✅ Desatendido
  - [Exige aclarar efectos inciertos antes de continuar y contempla una recuperación diferente para lecturas. Es una distinción útil tras un fallo.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/run-recovery.js#L50)

## Puntuación

Grok Score: **79.25** · Tier **A** · ADN **100**

- **Capacidad** · 81/100
- **Autonomía** · 81/100
- **Uso de PC** · 73/100
- **Memoria** · 82/100
- **Rutinas** · 77/100
- **Bots y equipo** · 83/100
- **Control y permisos** · 84/100
- **Interfaz** · 76/100

## Fortalezas

- Destaca la distinción entre repetir una lectura y repetir una acción con efectos externos.

## Lo que le falta / riesgos

- La actividad mostrada por el panel puede requerir comprobar el resultado real de una rutina.

## Perfil, rutinas y control

Tripulantes con memoria y preferencias en disco. Recetas y turnos periódicos. Alcance limitado de la autorización remota.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/androoAGI/starnet) · consultado 2026-12-26
- [README de la revisión](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/androoAGI/starnet/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/androoAGI/starnet/commit/9e6b45c9d78dc24815656131853732ffc798b7ee) · consultado 2026-12-26
- [Publicación v0.16.0](https://github.com/androoAGI/starnet/releases/tag/v0.16.0) · consultado 2026-12-26
- [run-recovery.js · L50](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/run-recovery.js#L50) · consultado 2026-12-26
- [subagents.js · L581](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/subagents.js#L581) · consultado 2026-12-26
- [approvals.js · L84](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/remote/approvals.js#L84) · consultado 2026-12-26
- [browser.js · L3228](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228) · consultado 2026-12-26
- [feedbackmemory.js · L136](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/feedbackmemory.js#L136) · consultado 2026-12-26
- [Prueba de Julian Goldie](https://juliangoldie.com/starnet-ai-agent/) · consultado 2026-12-26
- [Reporte en GitHub #237](https://github.com/androoAGI/starnet/issues/237) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
