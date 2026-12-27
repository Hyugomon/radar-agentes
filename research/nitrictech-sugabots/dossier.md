# Sugabots — dossier de investigación

- **Repo**: https://github.com/nitrictech/sugabots
- **Web oficial**: https://github.com/nitrictech/sugabots
- **Licencia**: MIT (texto modificado)
- **Tipo de licencia**: Licencia modificada · **Uso / Precio**: Autoalojable
- **Lenguaje**: TypeScript
- **Estrellas**: 105 · **Forks**: 18
- **Último push**: 2026-12-26T21:37:31Z · **Última release**: 2026-11-06
- **Revisado**: 2026-12-26 · **Confianza**: 70/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Espacio de trabajo para personas y bots que comparten proyectos, canales, resultados y controles. Cada bot tiene identidad, instrucciones, modelo y acceso asignado a herramientas. Una persona puede tener un asistente privado dentro de la misma instalación.

> Bots y personas en proyectos compartidos

## Aviso de licencia y uso comercial

El README declara MIT para el código y señala excepciones en los recursos gráficos. El texto de LICENSE.md usa «member» en la concesión. Conviene revisar ambas fuentes antes de reutilizar el proyecto.

## Release revisada

- **Tag**: [v0.5.0](https://github.com/nitrictech/sugabots/releases/tag/v0.5.0)
- **Fecha**: 2026-11-06 (hace 50 días)
- **Estado**: estable · **Releases en 90 días**: 10
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La última publicación mejora las menciones y el formato de resúmenes. El código de la rama de diciembre es posterior al paquete de noviembre.

**Impacto en la ficha**: Recalificación de 78.35 a 72.00 (-6.35). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.5.0` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · a565b1df](https://github.com/nitrictech/sugabots/commit/a565b1df824231e177102787769e148d6a4b1191) del 2026-12-26.
La nota anterior del 2026-12-10 fue **78.35**. La nueva es **72.00**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **79** | Lleva el registro de reintentos por disparador. Si se detiene el proceso, esa estructura por sí sola no acredita recuperación durable. [Código · L123](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/server/src/scheduler/scheduler.ts#L123) |
| Bots y equipo | 86 | **72** | Verifica si el participante puede acceder al bot. El proyecto describe colaboraciones mediante menciones en un chat compartido. [Código · L37](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/proofs/reaches-bot.ts#L37) |
| Interfaz | 72 | **75** | Identifica al bot y la herramienta que pide acceso y muestra el desenlace de la solicitud. [Código · L93](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/web/src/screens/ApprovalPage.tsx#L93) |
| Uso de PC | 86 | **62** | Ejecuta comandos en un entorno con disco y limita la salida. No confirmé manipulación de ventanas de escritorio. [Código · L414](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/computers/computers.ts#L414) |

## Experiencias y reportes públicos

- [Reporte en GitHub #471](https://github.com/nitrictech/sugabots/issues/471) (2026-10-25, cerrado al corte). Una petición de acceso con suscripción de Claude recibió una aclaración sobre el uso de API. Es una consulta de compatibilidad, no una prueba de rendimiento.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Cada bot tiene instrucciones y acceso a herramientas por proyecto.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/proofs/reaches-bot.ts#L37)

### ✅ Computadora propia
  - [Ejecuta comandos en un entorno con disco y limita la salida. No confirmé manipulación de ventanas de escritorio.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/computers/computers.ts#L414)

### ❌ Memoria
  - Evidencia insuficiente para marcar este pilar.

### ✅ Rutinas
  - [Horarios, webhooks y actividad de GitHub](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/server/src/scheduler/scheduler.ts#L123)

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ✅ Coordinación
  - [Verifica si el participante puede acceder al bot. El proyecto describe colaboraciones mediante menciones en un chat compartido.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/proofs/reaches-bot.ts#L37)

### ✅ Aprobaciones
  - [Vinculación entre herramienta y permiso pendiente](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/web/src/screens/ApprovalPage.tsx#L93)

### ✅ Desatendido
  - [Lleva el registro de reintentos por disparador. Si se detiene el proceso, esa estructura por sí sola no acredita recuperación durable.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/server/src/scheduler/scheduler.ts#L123)

## Puntuación

Grok Score: **72** · Tier **A** · ADN **76**

- **Capacidad** · 76/100
- **Autonomía** · 79/100
- **Uso de PC** · 62/100
- **Memoria** · 46/100
- **Rutinas** · 83/100
- **Bots y equipo** · 72/100
- **Control y permisos** · 81/100
- **Interfaz** · 75/100

## Fortalezas

- Sirve para coordinar personas y bots alrededor de una conversación.

## Lo que le falta / riesgos

- Los archivos y el historial compartidos dejan sin demostrar un recuerdo recuperable por cada bot.

## Perfil, rutinas y control

Identidades por proyecto y archivos comunes. Horarios, webhooks y actividad de GitHub. Vinculación entre herramienta y permiso pendiente.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/nitrictech/sugabots) · consultado 2026-12-26
- [README de la revisión](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/LICENSE.md) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/nitrictech/sugabots/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/nitrictech/sugabots/commit/a565b1df824231e177102787769e148d6a4b1191) · consultado 2026-12-26
- [Publicación v0.5.0](https://github.com/nitrictech/sugabots/releases/tag/v0.5.0) · consultado 2026-12-26
- [scheduler.ts · L123](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/server/src/scheduler/scheduler.ts#L123) · consultado 2026-12-26
- [reaches-bot.ts · L37](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/proofs/reaches-bot.ts#L37) · consultado 2026-12-26
- [ApprovalPage.tsx · L93](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/web/src/screens/ApprovalPage.tsx#L93) · consultado 2026-12-26
- [computers.ts · L414](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/computers/computers.ts#L414) · consultado 2026-12-26
- [pending-approval.ts · L23](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/chats/turns/tool-calls/pending-approval.ts#L23) · consultado 2026-12-26
- [computer-disk.ts · L66](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/computers/computer-disk.ts#L66) · consultado 2026-12-26
- [Reporte en GitHub #471](https://github.com/nitrictech/sugabots/issues/471) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
