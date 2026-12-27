# BOTROSTER — dossier de investigación

- **Repo**: https://github.com/mandarwagh9/botroster
- **Web oficial**: https://github.com/mandarwagh9/botroster
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: Rust
- **Estrellas**: 54 · **Forks**: 15
- **Último push**: 2026-12-14T15:37:53Z · **Última release**: 2026-10-02
- **Revisado**: 2026-12-26 · **Confianza**: 60/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Lista de compañeros con nombre, instrucciones, conversaciones y horarios que comparten una computadora de trabajo. Es un producto prealfa con agente, hub, invitado de herramientas y cliente ejecutables.

> Compañeros con nombre y una computadora compartida

## Release revisada

- **Tag**: [v0.6.0](https://github.com/mandarwagh9/botroster/releases/tag/v0.6.0)
- **Fecha**: 2026-10-02 (hace 85 días)
- **Estado**: estable · **Releases en 90 días**: 1
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: El último paquete corrige el control de salida de archivos. La rama de diciembre actualiza enlaces de la documentación.

**Impacto en la ficha**: Recalificación de 70.90 a 68.80 (-2.10). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.6.0` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · 00433a61](https://github.com/mandarwagh9/botroster/commit/00433a618c6589f4bd24f9fbe9053aa4b61090e7) del 2026-12-14.
La nota anterior del 2026-12-10 fue **70.90**. La nueva es **68.80**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 73 | **68** | El bucle permite cancelar el turno durante la ejecución. El proyecto advierte que dos planificadores sobre la misma carpeta pueden duplicar rutinas. [Código · L588](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588) |
| Bots y equipo | 77 | **70** | Identifica al destinatario y le envía un mensaje desde el bot de origen. El alcance es más básico que un flujo con revisión de entregables. [Código · L103](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botrosterd/src/bot_tools.rs#L103) |
| Interfaz | 56 | **63** | La aplicación muestra fallos de lectura y permite enviar encargos. Hay también tarjetas de aprobación en la terminal. [Código · L819](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-app/ui/main.js#L819) |
| Uso de PC | 79 | **72** | Obtiene capturas del navegador en el equipo compartido. El invitado aún es un proceso local y el hipervisor figura como pendiente. [Código · L779](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779) |

## Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Los compañeros tienen nombre e instrucciones propias.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588)

### ✅ Computadora propia
  - [Obtiene capturas del navegador en el equipo compartido. El invitado aún es un proceso local y el hipervisor figura como pendiente.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779)

### ❌ Memoria
  - Evidencia insuficiente para marcar este pilar.

### ✅ Rutinas
  - [Planificador interno o externo](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-bots/src/schedule.rs#L272)

### ✅ Apps reales
  - [Obtiene capturas del navegador en el equipo compartido. El invitado aún es un proceso local y el hipervisor figura como pendiente.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779)

### ✅ Coordinación
  - [Identifica al destinatario y le envía un mensaje desde el bot de origen. El alcance es más básico que un flujo con revisión de entregables.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botrosterd/src/bot_tools.rs#L103)

### ✅ Aprobaciones
  - [Política del servicio central y tarjeta de terminal](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-cli/src/approve.rs#L175)

### ✅ Desatendido
  - [El bucle permite cancelar el turno durante la ejecución. El proyecto advierte que dos planificadores sobre la misma carpeta pueden duplicar rutinas.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588)

## Puntuación

Grok Score: **68.8** · Tier **B** · ADN **90**

- **Capacidad** · 73/100
- **Autonomía** · 68/100
- **Uso de PC** · 72/100
- **Memoria** · 56/100
- **Rutinas** · 73/100
- **Bots y equipo** · 70/100
- **Control y permisos** · 75/100
- **Interfaz** · 63/100

## Fortalezas

- Permite administrar varios bots sobre un único espacio de trabajo duradero.

## Lo que le falta / riesgos

- Es una prealfa. Conservar la conversación no demuestra aprendizaje independiente por compañero.

## Perfil, rutinas y control

Bots con encargos y conversaciones persistentes. Planificador interno o externo. Política del servicio central y tarjeta de terminal.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/mandarwagh9/botroster) · consultado 2026-12-26
- [README de la revisión](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/mandarwagh9/botroster/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/mandarwagh9/botroster/commit/00433a618c6589f4bd24f9fbe9053aa4b61090e7) · consultado 2026-12-26
- [Publicación v0.6.0](https://github.com/mandarwagh9/botroster/releases/tag/v0.6.0) · consultado 2026-12-26
- [agent.rs · L588](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588) · consultado 2026-12-26
- [bot_tools.rs · L103](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botrosterd/src/bot_tools.rs#L103) · consultado 2026-12-26
- [main.js · L819](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-app/ui/main.js#L819) · consultado 2026-12-26
- [browser.rs · L779](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779) · consultado 2026-12-26
- [schedule.rs · L272](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-bots/src/schedule.rs#L272) · consultado 2026-12-26
- [approve.rs · L175](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-cli/src/approve.rs#L175) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
