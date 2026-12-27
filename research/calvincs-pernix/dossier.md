# Pernix — dossier de investigación

- **Repo**: https://github.com/calvincs/Pernix
- **Web oficial**: https://github.com/calvincs/Pernix
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: Python
- **Estrellas**: 1 · **Forks**: 0
- **Último push**: 2026-12-23T18:23:12Z · **Última release**: —
- **Revisado**: 2026-12-26 · **Confianza**: 60/100
- **Tipo**: agent · **Categoría**: personal

## Qué es

Agente personal persistente que conserva aprendizajes y puede seguir objetivos después de cerrar un turno. Tiene espacios de trabajo, memoria editable, herramientas, navegador, calendario de trabajos y workers.

> Agente persistente con memoria y objetivos de fondo

## Release revisada

- **Tag**: —
- **Fecha**: —
- **Estado**: sin releases · **Releases en 90 días**: 0
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Tags (REST)

**Qué trae**: La última etiqueta es v3.5.1. La rama principal integró soporte para Qwen 4 y el proyecto no publicó paquetes en GitHub Releases.

**Impacto en la ficha**: Recalificación de 79.10 a 74.95 (-4.15). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v3.5.1` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · v3.5.1 · 4b91de02](https://github.com/calvincs/Pernix/commit/4b91de0281f94b451eb076bf400832ae5aa86e25) del 2026-12-05.
La nota anterior del 2026-12-10 fue **79.10**. La nueva es **74.95**. El cambio incluye la revisión de criterios.
Etiqueta de fuente [v3.5.1](https://github.com/calvincs/Pernix/tree/v3.5.1).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 86 | **78** | Conserva el historial de cron y permite lanzar un trabajo sin cambiar su calendario. No pude contrastar la recuperación con usuarios. [Código · L214](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/api/routers/jobs.py#L214) |
| Bots y equipo | 66 | **64** | Recoge resúmenes por trabajador. Hay división de trabajo, con menos evidencia de equipos permanentes con funciones propias. [Código · L85](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/orchestration/report.py#L85) |
| Interfaz | 62 | **70** | La cronología muestra verificaciones y comandos y permite inspeccionar los estados del trabajo. [Código · L953](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/static/js/components/modals/timeline.js#L953) |
| Uso de PC | 83 | **68** | Opera formularios del navegador con límites de espera. El código revisado no acredita control gráfico general del sistema. [Código · L520](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/web/browser_session.py#L520) |

## Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Asistente personal persistente con preferencias del usuario.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Recuperación híbrida de memoria e historial](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/memory/internal_recall.py#L105)

### ✅ Rutinas
  - [Cron con historial y ejecución manual](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md)

### ✅ Apps reales
  - [Opera formularios del navegador con límites de espera. El código revisado no acredita control gráfico general del sistema.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/web/browser_session.py#L520)

### ✅ Coordinación
  - [Recoge resúmenes por trabajador. Hay división de trabajo, con menos evidencia de equipos permanentes con funciones propias.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/orchestration/report.py#L85)

### ✅ Aprobaciones
  - [Configuración de aprobación de herramientas](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md)

### ✅ Desatendido
  - [Conserva el historial de cron y permite lanzar un trabajo sin cambiar su calendario. No pude contrastar la recuperación con usuarios.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/api/routers/jobs.py#L214)

## Puntuación

Grok Score: **74.95** · Tier **A** · ADN **82**

- **Capacidad** · 79/100
- **Autonomía** · 78/100
- **Uso de PC** · 68/100
- **Memoria** · 88/100
- **Rutinas** · 82/100
- **Bots y equipo** · 64/100
- **Control y permisos** · 73/100
- **Interfaz** · 70/100

## Fortalezas

- Destaca la recuperación de recuerdos mediante búsqueda híbrida entre sesiones.

## Lo que le falta / riesgos

- Sin reseñas de uso verificables ni una versión empaquetada, queda por comprobar el coste de operación habitual.

## Perfil, rutinas y control

Recuperación híbrida de memoria e historial. Cron con historial y ejecución manual. Configuración de aprobación de herramientas.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/calvincs/Pernix) · consultado 2026-12-26
- [README de la revisión](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/calvincs/Pernix/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/calvincs/Pernix/commit/4b91de0281f94b451eb076bf400832ae5aa86e25) · consultado 2026-12-26
- [Etiqueta v3.5.1](https://github.com/calvincs/Pernix/tree/v3.5.1) · consultado 2026-12-26
- [jobs.py · L214](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/api/routers/jobs.py#L214) · consultado 2026-12-26
- [report.py · L85](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/orchestration/report.py#L85) · consultado 2026-12-26
- [timeline.js · L953](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/static/js/components/modals/timeline.js#L953) · consultado 2026-12-26
- [browser_session.py · L520](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/web/browser_session.py#L520) · consultado 2026-12-26
- [internal_recall.py · L105](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/memory/internal_recall.py#L105) · consultado 2026-12-26
- [terminal_tool.py · L682](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/tools/builtin/terminal_tool.py#L682) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
