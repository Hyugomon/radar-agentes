# rakazo — dossier de investigación

- **Repo**: https://github.com/elie222/rakazo
- **Web oficial**: https://rakazo.com
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 12650 · **Forks**: 2263
- **Último push**: 2026-12-26T22:28:55Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Equipo autoalojable con memoria, navegador, tareas por horario o evento y aplicaciones web, móviles y de escritorio.

> Bots con rutinas y revisión automática de acciones.

## Release revisada

- **Tag**: [v0.44.1](https://github.com/elie222/rakazo/releases/tag/v0.44.1)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 51
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La revisión automática pide intervención humana si una tarea iniciada por terceros carece de instrucciones del propietario.

**Impacto en la ficha**: Recalificación de 87.80 a 86.90 (-0.90). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.25.0` · **Publicaciones detectadas**: 21

- [`v0.44.1`](https://github.com/elie222/rakazo/releases/tag/v0.44.1) (2026-12-26)
- [`v0.44.0`](https://github.com/elie222/rakazo/releases/tag/v0.44.0) (2026-12-26)
- [`v0.43.0`](https://github.com/elie222/rakazo/releases/tag/v0.43.0) (2026-12-25)
- [`v0.42.0`](https://github.com/elie222/rakazo/releases/tag/v0.42.0) (2026-12-24)
- [`v0.41.0`](https://github.com/elie222/rakazo/releases/tag/v0.41.0) (2026-12-23)
- [`v0.40.0`](https://github.com/elie222/rakazo/releases/tag/v0.40.0) (2026-12-22)
- [`v0.39.0`](https://github.com/elie222/rakazo/releases/tag/v0.39.0) (2026-12-21)
- [`v0.38.0`](https://github.com/elie222/rakazo/releases/tag/v0.38.0) (2026-12-20)
- [`v0.37.0`](https://github.com/elie222/rakazo/releases/tag/v0.37.0) (2026-12-19)
- [`v0.36.0`](https://github.com/elie222/rakazo/releases/tag/v0.36.0) (2026-12-19)
- [`v0.35.0`](https://github.com/elie222/rakazo/releases/tag/v0.35.0) (2026-12-18)
- [`v0.34.0`](https://github.com/elie222/rakazo/releases/tag/v0.34.0) (2026-12-18)
- [`v0.33.0`](https://github.com/elie222/rakazo/releases/tag/v0.33.0) (2026-12-17)
- [`v0.32.0`](https://github.com/elie222/rakazo/releases/tag/v0.32.0) (2026-12-16)
- [`v0.31.0`](https://github.com/elie222/rakazo/releases/tag/v0.31.0) (2026-12-16)
- [`v0.30.0`](https://github.com/elie222/rakazo/releases/tag/v0.30.0) (2026-12-14)
- [`v0.29.0`](https://github.com/elie222/rakazo/releases/tag/v0.29.0) (2026-12-14)
- [`v0.28.1`](https://github.com/elie222/rakazo/releases/tag/v0.28.1) (2026-12-13)
- [`v0.28.0`](https://github.com/elie222/rakazo/releases/tag/v0.28.0) (2026-12-13)
- [`v0.27.0`](https://github.com/elie222/rakazo/releases/tag/v0.27.0) (2026-12-12)
- [`v0.26.0`](https://github.com/elie222/rakazo/releases/tag/v0.26.0) (2026-12-11)

## Revisión de código y uso

Código examinado en [v0.44.1 · a8377575](https://github.com/elie222/rakazo/commit/a8377575f57d0f881803ca7944241062fc5d121f) del 2026-12-26.
La nota anterior del 2026-12-10 fue **87.80**. La nueva es **86.90**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 82 | **85** | El revisor vuelve a intentar una decisión ilegible y escala al dueño. Evita avanzar a ciegas, aunque puede detener el trabajo. [Código · L603](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/approvals/auto-review.ts#L603) |
| Bots y equipo | 90 | **88** | Cuenta los saltos entre bots y distingue una devolución al remitente. Así limita bucles sin perder respuestas. [Código · L255](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/messaging/bot-messages.ts#L255) |
| Interfaz | 84 | **86** | El historial móvil muestra fallos y permite reintentar una rutina desde su ficha. [Código · L61](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/mobile/components/routines/routine-run-history.tsx#L61) |
| Uso de PC | 88 | **84** | Prepara la sincronización del navegador en el entorno del bot. El control del Mac del usuario tiene permisos adicionales. [Código · L237](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/computer.ts#L237) |

## Experiencias y reportes públicos

- [Reddit](https://www.reddit.com/r/AIToolTalks/comments/1yu8457/is_openai_better_than_rakazo/). Un usuario obtuvo archivos corruptos al pedir contenido multimedia. El caso no identifica el modelo ni permite atribuirle el fallo al agente.
- [Reporte en GitHub #10914](https://github.com/elie222/rakazo/issues/10914) (2026-12-26, abierto al corte). En un Mac enlazado el bot obtenía capturas y ejecutaba comandos, pero se rechazaban clics y escritura.

## Evidencia por pilar

### ✅ Identidad
  - [Cada bot recibe un encargo propio y se distingue del remitente.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/messaging/bot-messages.ts#L255)

### ✅ Computadora propia
  - [Prepara la sincronización del navegador en el entorno del bot. El control del Mac del usuario tiene permisos adicionales.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/computer.ts#L237)

### ✅ Memoria
  - [Lee documentos de memoria en el contexto del usuario y del bot.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/memory.ts#L94)

### ✅ Rutinas
  - [Horarios, correo y webhooks](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routines/routines.ts#L267)

### ✅ Apps reales
  - [Prepara la sincronización del navegador en el entorno del bot. El control del Mac del usuario tiene permisos adicionales.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/computer.ts#L237)

### ✅ Coordinación
  - [Cuenta los saltos entre bots y distingue una devolución al remitente. Así limita bucles sin perder respuestas.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/messaging/bot-messages.ts#L255)

### ✅ Aprobaciones
  - [Revisión automática con escalado al dueño](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/approvals/auto-review.ts#L603)

### ✅ Desatendido
  - [El revisor vuelve a intentar una decisión ilegible y escala al dueño. Evita avanzar a ciegas, aunque puede detener el trabajo.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/approvals/auto-review.ts#L603)

## Puntuación

Grok Score: **86.9** · Tier **S** · ADN **100**

- **Capacidad** · 89/100
- **Autonomía** · 85/100
- **Uso de PC** · 84/100
- **Memoria** · 86/100
- **Rutinas** · 89/100
- **Bots y equipo** · 88/100
- **Control y permisos** · 90/100
- **Interfaz** · 86/100

## Fortalezas

- Destaca para encadenar encargos con supervisión.

## Lo que le falta / riesgos

- La observación de la pantalla no garantiza que el equipo acepte entradas.

## Perfil, rutinas y control

Bots con memoria e historial por hilo. Horarios, correo y webhooks. Revisión automática con escalado al dueño.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/elie222/rakazo) · consultado 2026-12-26
- [README de la revisión](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/elie222/rakazo/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/elie222/rakazo/commit/26d364918be33c61adf031cb39bf476384ac9e43) · consultado 2026-12-26
- [Publicación v0.44.1](https://github.com/elie222/rakazo/releases/tag/v0.44.1) · consultado 2026-12-26
- [auto-review.ts · L603](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/approvals/auto-review.ts#L603) · consultado 2026-12-26
- [bot-messages.ts · L255](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/messaging/bot-messages.ts#L255) · consultado 2026-12-26
- [routine-run-history.tsx · L61](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/mobile/components/routines/routine-run-history.tsx#L61) · consultado 2026-12-26
- [computer.ts · L237](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/computer.ts#L237) · consultado 2026-12-26
- [user-computer-tools.ts · L17](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/computers/host/user-computer-tools.ts#L17) · consultado 2026-12-26
- [routines.ts · L267](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routines/routines.ts#L267) · consultado 2026-12-26
- [Reddit](https://www.reddit.com/r/AIToolTalks/comments/1yu8457/is_openai_better_than_rakazo/) · consultado 2026-12-26
- [Reporte en GitHub #10914](https://github.com/elie222/rakazo/issues/10914) · consultado 2026-12-26
- [memory.ts · L94](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/memory.ts#L94) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
