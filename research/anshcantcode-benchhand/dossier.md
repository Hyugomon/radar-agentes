# Benchhand — dossier de investigación

- **Repo**: https://github.com/anshcantcode/benchhand
- **Web oficial**: https://github.com/anshcantcode/benchhand
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: Rust
- **Estrellas**: 5 · **Forks**: 1
- **Último push**: 2026-12-22T23:53:59Z · **Última release**: 2026-10-27
- **Revisado**: 2026-12-26 · **Confianza**: 60/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Aplicación local de asistentes con roles. Guarda trabajos y eventos en SQLite, ejecuta tareas y envía trabajo a otros compañeros. El usuario puede conectar carpetas y editar acciones propuestas antes de autorizarlas.

> Compañeros de escritorio con acciones revisables

## Release revisada

- **Tag**: [v0.4.3](https://github.com/anshcantcode/benchhand/releases/tag/v0.4.3)
- **Fecha**: 2026-10-27 (hace 60 días)
- **Estado**: estable · **Releases en 90 días**: 8
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La versión preliminar añade un cliente de terminal que comparte el motor y las autorizaciones del escritorio. La rama posterior actualiza dependencias.

**Impacto en la ficha**: Recalificación de 64.80 a 72.40 (+7.60). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.4.3` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · af0a8909](https://github.com/anshcantcode/benchhand/commit/af0a89092c9ce9d37265e575edaac5481d8630ca) del 2026-12-16.
La nota anterior del 2026-12-10 fue **64.80**. La nueva es **72.40**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 65 | **72** | Comprueba cuántas tareas siguen activas antes de lanzar otra ejecución programada y conserva su historial. [Código · L276](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L276) |
| Bots y equipo | 72 | **74** | Limita a 32 las tareas delegadas. Se pueden distribuir encargos sin dar por probada la coordinación de proyectos prolongados. [Código · L360](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L360) |
| Interfaz | 60 | **72** | El motor informa al agente cuando el usuario corrige los datos de una acción antes de autorizarla. [Código · L581](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/agent.rs#L581) |
| Uso de PC | 58 | **80** | Admite mover el puntero, pulsar y arrastrar. El acceso depende de las preferencias y del entorno gráfico local. [Código · L283](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/computer.rs#L283) |

## Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Se definen compañeros con funciones asignadas.](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/agent.rs#L581)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ❌ Memoria
  - Evidencia insuficiente para marcar este pilar.

### ✅ Rutinas
  - [Registro de ejecuciones y control de solapamientos](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/README.md)

### ✅ Apps reales
  - [Admite mover el puntero, pulsar y arrastrar. El acceso depende de las preferencias y del entorno gráfico local.](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/computer.rs#L283)

### ✅ Coordinación
  - [Limita a 32 las tareas delegadas. Se pueden distribuir encargos sin dar por probada la coordinación de proyectos prolongados.](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L360)

### ✅ Aprobaciones
  - [Edición de los argumentos antes de autorizar](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/README.md)

### ❌ Desatendido
  - Evidencia insuficiente para marcar este pilar.

## Puntuación

Grok Score: **72.4** · Tier **A** · ADN **62**

- **Capacidad** · 76/100
- **Autonomía** · 72/100
- **Uso de PC** · 80/100
- **Memoria** · 40/100
- **Rutinas** · 76/100
- **Bots y equipo** · 74/100
- **Control y permisos** · 84/100
- **Interfaz** · 72/100

## Fortalezas

- Buen control de las acciones propuestas antes de que lleguen al equipo.

## Lo que le falta / riesgos

- El historial de tareas no basta para acreditar memoria duradera por bot. Falta contraste independiente de uso.

## Perfil, rutinas y control

Compañeros con rol e historial de tareas. Registro de ejecuciones y control de solapamientos. Edición de los argumentos antes de autorizar.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/anshcantcode/benchhand) · consultado 2026-12-26
- [README de la revisión](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/anshcantcode/benchhand/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/anshcantcode/benchhand/commit/af0a89092c9ce9d37265e575edaac5481d8630ca) · consultado 2026-12-26
- [Publicación v0.4.3](https://github.com/anshcantcode/benchhand/releases/tag/v0.4.3) · consultado 2026-12-26
- [orchestration.rs · L276](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L276) · consultado 2026-12-26
- [orchestration.rs · L360](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L360) · consultado 2026-12-26
- [agent.rs · L581](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/agent.rs#L581) · consultado 2026-12-26
- [computer.rs · L283](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/computer.rs#L283) · consultado 2026-12-26
- [app.js · L1793](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/frontend/app.js#L1793) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
