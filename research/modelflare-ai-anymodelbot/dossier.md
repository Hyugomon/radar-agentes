# AnyModelBot — dossier de investigación

- **Repo**: https://github.com/modelflare-ai/AnyModelBot
- **Web oficial**: https://anymodel.bot/
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 5409 · **Forks**: 147
- **Último push**: 2026-12-20T07:35:46Z · **Última release**: 2026-12-13
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: personal

## Qué es

AnyModelBot es una app de escritorio open source (MIT) y local-first que te da tus propios bots personales con nombre, modelo, workspace y memoria propios, capaces de leer y escribir archivos, ejecutar comandos y operar tu escritorio. Se usa desde la app o desde WeChat, Feishu, Telegram, Slack y Discord, con aprobaciones antes de salir del workspace y tareas en segundo plano con reglas programadas.

> Bots locales con memoria y workspace.

## Release revisada

- **Tag**: [v0.1.54](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.54)
- **Fecha**: 2026-12-13 (hace 13 días)
- **Estado**: reciente · **Releases en 90 días**: 49
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Una miniatura ilegible deja de cerrar la aplicación. También cambia la presentación de los métodos de recarga.

**Impacto en la ficha**: Recalificación de 80.40 a 73.60 (-6.80). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.1.53` · **Publicaciones detectadas**: 1

- [`v0.1.54`](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.54) (2026-12-13)

## Revisión de código y uso

Código examinado en [v0.1.54 · ad715e5e](https://github.com/modelflare-ai/AnyModelBot/commit/ad715e5e219eb8702fc98daae6d8a87624e1bc13) del 2026-12-13.
La nota anterior del 2026-12-10 fue **80.40**. La nueva es **73.60**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **74** | El planificador procesa reglas vencidas y programa la siguiente comprobación. Necesita que el servicio local esté activo. [Código · L73](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tasks/scheduler.ts#L73) |
| Bots y equipo | 55 | **43** | Administra identidades y cuentas por bot. La hoja de ruta aún marca como pendiente que uno encargue trabajo a otro. [Código · L13](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/lib/bots.js#L13) |
| Interfaz | 65 | **74** | Los controles de decisión se bloquean mientras se procesa una respuesta. La gestión se concentra en el chat. [Código · L210](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/screens/chat.js#L210) |
| Uso de PC | 89 | **78** | Antes de pasar la operación al controlador consulta los permisos de la sesión. El modo directo de Mac sigue en beta. [Código · L47](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47) |

## Experiencias y reportes públicos

- [Reporte en GitHub #71](https://github.com/modelflare-ai/AnyModelBot/issues/71) (2026-11-13, cerrado al corte). Se documentó un cierre al arrancar en una edición preliminar de Windows 11 con 0.1.31 y 0.1.32. El caso es anterior y está cerrado.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Cada bot tiene perfil, cuenta y modelo configurables.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/lib/bots.js#L13)

### ✅ Computadora propia
  - [Antes de pasar la operación al controlador consulta los permisos de la sesión. El modo directo de Mac sigue en beta.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47)

### ✅ Memoria
  - [Identidades con recuerdos por tema](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/agent/memory.ts#L327)

### ✅ Rutinas
  - [Reglas vencidas procesadas por temporizador](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tasks/scheduler.ts#L73)

### ✅ Apps reales
  - [Antes de pasar la operación al controlador consulta los permisos de la sesión. El modo directo de Mac sigue en beta.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47)

### ❌ Coordinación
  - Evidencia insuficiente para marcar este pilar.

### ✅ Aprobaciones
  - [Puerta de permiso antes de actuar en pantalla](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47)

### ✅ Desatendido
  - [El planificador procesa reglas vencidas y programa la siguiente comprobación. Necesita que el servicio local esté activo.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tasks/scheduler.ts#L73)

## Puntuación

Grok Score: **73.6** · Tier **A** · ADN **88**

- **Capacidad** · 78/100
- **Autonomía** · 74/100
- **Uso de PC** · 78/100
- **Memoria** · 81/100
- **Rutinas** · 75/100
- **Bots y equipo** · 43/100
- **Control y permisos** · 81/100
- **Interfaz** · 74/100

## Fortalezas

- Adecuado para separar asistentes personales por modelo y memoria.

## Lo que le falta / riesgos

- Tener varios perfiles aún deja en manos del usuario el traspaso de trabajo.

## Perfil, rutinas y control

Identidades con recuerdos por tema. Reglas vencidas procesadas por temporizador. Puerta de permiso antes de actuar en pantalla.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/modelflare-ai/AnyModelBot) · consultado 2026-12-26
- [README de la revisión](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/modelflare-ai/AnyModelBot/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/modelflare-ai/AnyModelBot/commit/722a2fc1d26af363dce70ab35804fe3a53c50cf3) · consultado 2026-12-26
- [Publicación v0.1.54](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.54) · consultado 2026-12-26
- [scheduler.ts · L73](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tasks/scheduler.ts#L73) · consultado 2026-12-26
- [bots.js · L13](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/lib/bots.js#L13) · consultado 2026-12-26
- [chat.js · L210](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/screens/chat.js#L210) · consultado 2026-12-26
- [amb-computer-use-gate.mjs · L47](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47) · consultado 2026-12-26
- [memory.ts · L327](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/agent/memory.ts#L327) · consultado 2026-12-26
- [index.ts · L132](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tools/computer-use/index.ts#L132) · consultado 2026-12-26
- [Reporte en GitHub #71](https://github.com/modelflare-ai/AnyModelBot/issues/71) · consultado 2026-12-26
- [Colaboración pendiente en la hoja de ruta](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/README.md#L379) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
