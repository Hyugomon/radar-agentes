# Emplio — dossier de investigación

- **Repo**: https://github.com/emplio-app/emplio
- **Web oficial**: https://github.com/emplio-app/emplio
- **Licencia**: AGPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: TypeScript
- **Estrellas**: 23 · **Forks**: 3
- **Último push**: 2026-12-26T18:44:12Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 70/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Empleado digital compartido para agencias y firmas. Atiende a varios usuarios, conserva conocimiento de clientes y distribuye trabajo a roles especializados que devuelven sus resultados al gestor.

> Un agente gestor para toda la empresa

## Release revisada

- **Tag**: [v1.4.79](https://github.com/emplio-app/emplio/releases/tag/v1.4.79)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 141
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Añade una opción visible para reconectar aplicaciones y refleja en el panel la desvinculación de WhatsApp desde el teléfono.

**Impacto en la ficha**: Recalificación de 82.10 a 77.95 (-4.15). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v1.4.66` · **Publicaciones detectadas**: 11

- [`v1.4.79`](https://github.com/emplio-app/emplio/releases/tag/v1.4.79) (2026-12-26)
- [`v1.4.78`](https://github.com/emplio-app/emplio/releases/tag/v1.4.78) (2026-12-26)
- [`v1.4.77`](https://github.com/emplio-app/emplio/releases/tag/v1.4.77) (2026-12-26)
- [`v1.4.76`](https://github.com/emplio-app/emplio/releases/tag/v1.4.76) (2026-12-25)
- [`v1.4.75`](https://github.com/emplio-app/emplio/releases/tag/v1.4.75) (2026-12-15)
- [`v1.4.74`](https://github.com/emplio-app/emplio/releases/tag/v1.4.74) (2026-12-14)
- [`v1.4.73`](https://github.com/emplio-app/emplio/releases/tag/v1.4.73) (2026-12-13)
- [`v1.4.72`](https://github.com/emplio-app/emplio/releases/tag/v1.4.72) (2026-12-13)
- [`v1.4.71`](https://github.com/emplio-app/emplio/releases/tag/v1.4.71) (2026-12-12)
- [`v1.4.70`](https://github.com/emplio-app/emplio/releases/tag/v1.4.70) (2026-12-12)
- [`v1.4.69`](https://github.com/emplio-app/emplio/releases/tag/v1.4.69) (2026-12-11)

## Revisión de código y uso

Código examinado en [v1.4.79 · e8dcc80f](https://github.com/emplio-app/emplio/commit/e8dcc80f0e85bef55f740fd28d0db12f75f76383) del 2026-12-26.
La nota anterior del 2026-12-10 fue **82.10**. La nueva es **77.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 84 | **78** | Reúne informes de trabajos que terminaron después de la respuesta y vuelve a ponerlos a disposición del gestor. [Código · L232](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L232) |
| Bots y equipo | 85 | **80** | Resuelve el responsable entre agentes activos y conserva un trabajo por agente en cada conversación. [Código · L940](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L940) |
| Interfaz | 68 | **76** | Distingue la autorización concedida de la acción que terminó fallando. Evita confundir permiso con éxito. [Código · L124](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/frontend/src/components/chat/approval-card.tsx#L124) |
| Uso de PC | 85 | **74** | Controla comandos, archivos y el despertar del entorno remoto. El navegador alojado tiene un ciclo de vida separado. [Código · L44](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/computer.ts#L44) |

## Experiencias y reportes públicos

- [Colaborador en GitHub #542](https://github.com/emplio-app/emplio/issues/542) (2026-12-14, abierto al corte). Un contribuidor trasladó que las vistas previas de PDF y Office podían verse borrosas hasta reabrir el panel.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El gestor asigna trabajo a especialistas de la organización.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/README.md)

### ✅ Computadora propia
  - [Controla comandos, archivos y el despertar del entorno remoto. El navegador alojado tiene un ciclo de vida separado.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/computer.ts#L44)

### ✅ Memoria
  - [Filtra los archivos de conocimiento del espacio según los permisos del usuario.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/knowledge.ts#L43)

### ✅ Rutinas
  - [Trabajos en segundo plano y avisos de finalización](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/README.md)

### ✅ Apps reales
  - [Controla comandos, archivos y el despertar del entorno remoto. El navegador alojado tiene un ciclo de vida separado.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/computer.ts#L44)

### ✅ Coordinación
  - [Resuelve el responsable entre agentes activos y conserva un trabajo por agente en cada conversación.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L940)

### ✅ Aprobaciones
  - [Resultado de la acción separado del permiso](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/frontend/src/components/chat/approval-card.tsx#L124)

### ✅ Desatendido
  - [Reúne informes de trabajos que terminaron después de la respuesta y vuelve a ponerlos a disposición del gestor.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L232)

## Puntuación

Grok Score: **77.95** · Tier **A** · ADN **100**

- **Capacidad** · 81/100
- **Autonomía** · 78/100
- **Uso de PC** · 74/100
- **Memoria** · 80/100
- **Rutinas** · 79/100
- **Bots y equipo** · 80/100
- **Control y permisos** · 77/100
- **Interfaz** · 76/100

## Fortalezas

- Resulta conveniente para equipos que centralizan encargos de clientes.

## Lo que le falta / riesgos

- No hay suficiente evidencia externa para estimar su comportamiento con varias personas trabajando a la vez.

## Perfil, rutinas y control

Roles y conocimiento sobre clientes compartidos. Trabajos en segundo plano y avisos de finalización. Resultado de la acción separado del permiso.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/emplio-app/emplio) · consultado 2026-12-26
- [README de la revisión](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/emplio-app/emplio/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/emplio-app/emplio/commit/e8dcc80f0e85bef55f740fd28d0db12f75f76383) · consultado 2026-12-26
- [Publicación v1.4.79](https://github.com/emplio-app/emplio/releases/tag/v1.4.79) · consultado 2026-12-26
- [jobs.ts · L232](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L232) · consultado 2026-12-26
- [jobs.ts · L940](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L940) · consultado 2026-12-26
- [approval-card.tsx · L124](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/frontend/src/components/chat/approval-card.tsx#L124) · consultado 2026-12-26
- [computer.ts · L44](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/computer.ts#L44) · consultado 2026-12-26
- [browser.ts · L259](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/browser.ts#L259) · consultado 2026-12-26
- [memory-tabs.tsx · L18](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/frontend/src/components/knowledge/memory-tabs.tsx#L18) · consultado 2026-12-26
- [Colaborador en GitHub #542](https://github.com/emplio-app/emplio/issues/542) · consultado 2026-12-26
- [knowledge.ts · L43](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/knowledge.ts#L43) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
