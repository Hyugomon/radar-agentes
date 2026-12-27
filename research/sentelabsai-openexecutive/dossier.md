# OpenExecutive — dossier de investigación

- **Repo**: https://github.com/ForeactLabs/OpenExecutive
- **Web oficial**: https://openexecutive.ai
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Python
- **Estrellas**: 5927 · **Forks**: 652
- **Último push**: 2026-12-22T23:38:24Z · **Última release**: 2026-12-19
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Equipo ejecutivo open source (ahora bajo ForeactLabs) con una voz unificada, memoria episódica en SQLite, scheduler integrado, aprobaciones por montos/reglas, extensión de Chrome para operar webs e integraciones con Slack, Google Chat, Email, Google Workspace, Microsoft 365 y MCP.

> Un equipo ejecutivo de agentes.

## Release revisada

- **Tag**: [v0.8.8](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.8)
- **Fecha**: 2026-12-19 (hace 7 días)
- **Estado**: activo · **Releases en 90 días**: 40
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Ajusta los recordatorios, filtra los avisos que realmente requieren intervención y vincula los trabajos Python con su turno.

**Impacto en la ficha**: Recalificación de 80.25 a 78.55 (-1.70). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.8.5` · **Publicaciones detectadas**: 3

- [`v0.8.8`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.8) (2026-12-19)
- [`v0.8.7`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.7) (2026-12-14)
- [`v0.8.6`](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.6) (2026-12-13)

## Revisión de código y uso

Código examinado en [v0.8.8 · 217957cb](https://github.com/ForeactLabs/OpenExecutive/commit/217957cba650cd9090799bcf15699feff8a04226) del 2026-12-19.
La nota anterior del 2026-12-10 fue **80.25**. La nueva es **78.55**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **83** | Busca trabajos a la espera de resultados y limita los intentos para reanudarlos. Respeta la pausa del ejecutivo. [Código · L393](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/workflows/resumer.py#L393) |
| Bots y equipo | 90 | **81** | Reúne revisores por especialidad y completa el comité si faltan perfiles. Las decisiones se concentran en el ejecutivo. [Código · L64](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/orchestrator/committee.py#L64) |
| Interfaz | 73 | **78** | La solicitud incluye un enlace para seguir la ejecución y un estado visible durante la espera. [Código · L45](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/ui/src/lib/approvals.ts#L45) |
| Uso de PC | 66 | **62** | Encola pasos del navegador y recibe capturas por una conexión intermediaria. No acredité control general de aplicaciones nativas. [Código · L229](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/browser/relay.py#L229) |

## Experiencias y reportes públicos

- [Reporte en GitHub #661](https://github.com/ForeactLabs/OpenExecutive/issues/661) (2026-10-30, cerrado al corte). Una prueba con Gemini 3 y OpenRouter encontró que el flujo terminaba tras la primera herramienta. El informe se cerró en octubre.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Un ejecutivo central coordina revisores especializados.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Reúne hechos, cálculos, lecciones, notas y habilidades por persona.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/memory/changes.py#L212)

### ✅ Rutinas
  - [Flujos reanudables con pausa y límite de intentos](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/README.md)

### ✅ Apps reales
  - [Encola pasos del navegador y recibe capturas por una conexión intermediaria. No acredité control general de aplicaciones nativas.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/browser/relay.py#L229)

### ✅ Coordinación
  - [Reúne revisores por especialidad y completa el comité si faltan perfiles. Las decisiones se concentran en el ejecutivo.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/orchestrator/committee.py#L64)

### ✅ Aprobaciones
  - [Alerta con identidad de quien aprueba](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/ui/src/lib/approvals.ts#L45)

### ✅ Desatendido
  - [Busca trabajos a la espera de resultados y limita los intentos para reanudarlos. Respeta la pausa del ejecutivo.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/workflows/resumer.py#L393)

## Puntuación

Grok Score: **78.55** · Tier **A** · ADN **82**

- **Capacidad** · 80/100
- **Autonomía** · 83/100
- **Uso de PC** · 62/100
- **Memoria** · 81/100
- **Rutinas** · 84/100
- **Bots y equipo** · 81/100
- **Control y permisos** · 85/100
- **Interfaz** · 78/100

## Fortalezas

- Encaja bien con procesos que requieren dictamen y aprobación antes de ejecutarse.

## Lo que le falta / riesgos

- La compatibilidad del modelo y la extensión de navegador condicionan los flujos más largos.

## Perfil, rutinas y control

Ejecutivo con memoria episódica y revisores. Flujos reanudables con pausa y límite de intentos. Alerta con identidad de quien aprueba.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/ForeactLabs/OpenExecutive) · consultado 2026-12-26
- [README de la revisión](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/ForeactLabs/OpenExecutive/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/ForeactLabs/OpenExecutive/commit/f35f807942098dc1b0f663c5b2143e3c2b139811) · consultado 2026-12-26
- [Publicación v0.8.8](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.8) · consultado 2026-12-26
- [resumer.py · L393](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/workflows/resumer.py#L393) · consultado 2026-12-26
- [committee.py · L64](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/orchestrator/committee.py#L64) · consultado 2026-12-26
- [approvals.ts · L45](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/ui/src/lib/approvals.ts#L45) · consultado 2026-12-26
- [relay.py · L229](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/browser/relay.py#L229) · consultado 2026-12-26
- [approvals.py · L133](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/alerts/approvals.py#L133) · consultado 2026-12-26
- [Reporte en GitHub #661](https://github.com/ForeactLabs/OpenExecutive/issues/661) · consultado 2026-12-26
- [changes.py · L212](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/memory/changes.py#L212) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
