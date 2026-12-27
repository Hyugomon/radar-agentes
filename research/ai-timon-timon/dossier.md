# timon — dossier de investigación

- **Repo**: https://github.com/ai-timon/timon
- **Web oficial**: https://github.com/ai-timon/timon
- **Licencia**: AGPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 1071 · **Forks**: 134
- **Último push**: 2026-12-26T21:30:06Z · **Última release**: 2026-12-23
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Equipo de agentes de IA que corre en tu propia máquina, trabaja con las suscripciones CLI que ya pagas, revisa el código que produce y pide aprobación antes de lo importante. Para desarrolladores que quieren avanzar trabajo mientras duermen sin montar infraestructura.

> Tu equipo de agentes local.

## Release revisada

- **Tag**: [v0.1.18](https://github.com/ai-timon/timon/releases/tag/v0.1.18)
- **Fecha**: 2026-12-23 (hace 3 días)
- **Estado**: activo · **Releases en 90 días**: 12
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Selecciona cuenta y modelo en función de la cuota disponible e incorpora voz experimental mediante Codex CLI.

**Impacto en la ficha**: Recalificación de 77.80 a 82.90 (+5.10). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.1.15` · **Publicaciones detectadas**: 3

- [`v0.1.18`](https://github.com/ai-timon/timon/releases/tag/v0.1.18) (2026-12-23)
- [`v0.1.17`](https://github.com/ai-timon/timon/releases/tag/v0.1.17) (2026-12-18)
- [`v0.1.16`](https://github.com/ai-timon/timon/releases/tag/v0.1.16) (2026-12-12)

## Revisión de código y uso

Código examinado en [v0.1.18 · 7765f860](https://github.com/ai-timon/timon/commit/7765f860eb29093f13ee97829eb2bb2b0d5aea07) del 2026-12-23.
La nota anterior del 2026-12-10 fue **77.80**. La nueva es **82.90**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **80** | Clasifica el fallo del turno y conserva el intento y la demora. Una decisión humana pendiente puede frenar otras solicitudes. [Código · L60](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/turn-retry.ts#L60) |
| Bots y equipo | 90 | **89** | Comprueba la cadena de antecesores y rechaza ciertas modificaciones al delegar. Permite repartir misiones con límites por rol. [Código · L111](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/mission-delegation.ts#L111) |
| Interfaz | 56 | **79** | Las tarjetas identifican misión y motor y dan acceso a la conversación. Aún falta visibilidad cuando caduca una petición. [Código · L108](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/app/src/components/chat/mission-card.tsx#L108) |
| Uso de PC | 82 | **83** | Detecta si el controlador está ausente o si el elemento de pantalla dejó de ser válido antes de seguir. [Código · L139](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/desktop/src/computer-use-cua-engine.ts#L139) |

## Experiencias y reportes públicos

- [Prueba de un día en note](https://note.com/fukuro_otoku/n/n11370e1b6468?hl=en). La prueba describe cómo el supervisor pudo asignar tareas y el implementador no. El autor cambió a un modelo más ligero por consumo.
- [Reporte en GitHub #708](https://github.com/ai-timon/timon/issues/708) (2026-12-26, abierto al corte). En 0.1.18 se documentó una solicitud que caducó sin aviso mientras el destinatario esperaba una decisión.

## Evidencia por pilar

### ✅ Identidad
  - [Los agentes tienen funciones separadas que se mantienen entre misiones.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/README.md)

### ✅ Computadora propia
  - [Detecta si el controlador está ausente o si el elemento de pantalla dejó de ser válido antes de seguir.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/desktop/src/computer-use-cua-engine.ts#L139)

### ✅ Memoria
  - [Roles con extracción de memoria entre misiones](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/memory-capture.ts#L109)

### ✅ Rutinas
  - [Cron y webhooks del servicio local](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/README.md)

### ✅ Apps reales
  - [Detecta si el controlador está ausente o si el elemento de pantalla dejó de ser válido antes de seguir.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/desktop/src/computer-use-cua-engine.ts#L139)

### ✅ Coordinación
  - [Comprueba la cadena de antecesores y rechaza ciertas modificaciones al delegar. Permite repartir misiones con límites por rol.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/mission-delegation.ts#L111)

### ✅ Aprobaciones
  - [Reglas por comando y por herramienta](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/approval-rules.ts#L631)

### ✅ Desatendido
  - [Clasifica el fallo del turno y conserva el intento y la demora. Una decisión humana pendiente puede frenar otras solicitudes.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/turn-retry.ts#L60)

## Puntuación

Grok Score: **82.9** · Tier **S** · ADN **100**

- **Capacidad** · 84/100
- **Autonomía** · 80/100
- **Uso de PC** · 83/100
- **Memoria** · 82/100
- **Rutinas** · 85/100
- **Bots y equipo** · 89/100
- **Control y permisos** · 84/100
- **Interfaz** · 79/100

## Fortalezas

- Muy buen reparto de responsabilidades en equipos de desarrollo.

## Lo que le falta / riesgos

- Las esperas por una respuesta humana pueden interferir con otras misiones.

## Perfil, rutinas y control

Roles con extracción de memoria entre misiones. Cron y webhooks del servicio local. Reglas por comando y por herramienta.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/ai-timon/timon) · consultado 2026-12-26
- [README de la revisión](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/ai-timon/timon/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/ai-timon/timon/commit/c5d205eaa52e2fdf9c7a445436f30e8089905382) · consultado 2026-12-26
- [Publicación v0.1.18](https://github.com/ai-timon/timon/releases/tag/v0.1.18) · consultado 2026-12-26
- [turn-retry.ts · L60](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/turn-retry.ts#L60) · consultado 2026-12-26
- [mission-delegation.ts · L111](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/mission-delegation.ts#L111) · consultado 2026-12-26
- [mission-card.tsx · L108](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/app/src/components/chat/mission-card.tsx#L108) · consultado 2026-12-26
- [computer-use-cua-engine.ts · L139](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/desktop/src/computer-use-cua-engine.ts#L139) · consultado 2026-12-26
- [approval-rules.ts · L631](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/approval-rules.ts#L631) · consultado 2026-12-26
- [memory-capture.ts · L109](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/memory-capture.ts#L109) · consultado 2026-12-26
- [Prueba de un día en note](https://note.com/fukuro_otoku/n/n11370e1b6468?hl=en) · consultado 2026-12-26
- [Reporte en GitHub #708](https://github.com/ai-timon/timon/issues/708) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
