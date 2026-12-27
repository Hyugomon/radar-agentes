# Munder Difflin Classic — dossier de investigación

- **Repo**: https://github.com/HarnessMD/munder-difflin
- **Web oficial**: https://github.com/HarnessMD/munder-difflin
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: JavaScript
- **Estrellas**: 10757 · **Forks**: 1526
- **Último push**: 2026-12-26T18:43:43Z · **Última release**: 2026-10-01
- **Revisado**: 2026-12-26 · **Confianza**: 70/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Oficina visual local donde se contrata a agentes que se ejecutan como procesos separados. Cada miembro tiene su ubicación, su rol, buzón y memoria. Un coordinador dirige el trabajo y los resultados quedan en un tablero.

> Munder Difflin Classic, oficina local para agentes de terminal.

## Release revisada

- **Tag**: [v0.5.5](https://github.com/HarnessMD/munder-difflin/releases/tag/v0.5.5)
- **Fecha**: 2026-10-01 (hace 86 días)
- **Estado**: estable · **Releases en 90 días**: 1
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Classic continúa como código fuente con etiqueta v0.6.0. La última publicación de instaladores en GitHub es 0.5.5 y corresponde a otra entrega.

**Impacto en la ficha**: Recalificación de 72.15 a 69.90 (-2.25). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.6.0` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · 7c699bde](https://github.com/HarnessMD/munder-difflin/commit/7c699bde633fcf72dca6ad0e6e62021ef43f41c1) del 2026-12-26.
La nota anterior del 2026-12-10 fue **72.15**. La nueva es **69.90**. El cambio incluye la revisión de criterios.
Etiqueta de fuente [v0.6.0](https://github.com/HarnessMD/munder-difflin/tree/v0.6.0).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 75 | **72** | Mantiene temporizadores por misión y los sincroniza al cambiar la configuración. La aplicación debe estar activa. [Código · L179](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/automationArming.ts#L179) |
| Bots y equipo | 89 | **84** | Intenta restaurar el equipo y distingue las sesiones perdidas de las recuperadas. Cada miembro depende de su propio motor de terminal. [Código · L243](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/hooks/useRestoreTeam.ts#L243) |
| Interfaz | 65 | **73** | Muestra el siguiente disparo y permite editar horarios. El estado de una consola puede exigir intervención directa. [Código · L248](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/triggers/SchedulesSection.tsx#L248) |
| Uso de PC | 55 | **45** | Recupera la visualización de la terminal local. No verifiqué control general del ratón, ventanas o un escritorio por agente. [Código · L43](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/terminalRecovery.ts#L43) |

## Experiencias y reportes públicos

- [Reporte en GitHub #717](https://github.com/HarnessMD/munder-difflin/issues/717) (2026-10-08, abierto al corte). Un equipo de cuatro agentes en Windows con 0.5.5 valoró la experiencia, pero tuvo que intervenir en un envío y perdió un informe de cierre.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Cada empleado tiene un rol y un buzón para recibir encargos.](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/hooks/useRestoreTeam.ts#L243)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Miembros con memoria y buzones por agente](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/memory.ts#L505)

### ✅ Rutinas
  - [Misiones programadas y webhooks](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/triggers/SchedulesSection.tsx#L248)

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ✅ Coordinación
  - [Intenta restaurar el equipo y distingue las sesiones perdidas de las recuperadas. Cada miembro depende de su propio motor de terminal.](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/hooks/useRestoreTeam.ts#L243)

### ❌ Aprobaciones
  - Evidencia insuficiente para marcar este pilar.

### ✅ Desatendido
  - [Mantiene temporizadores por misión y los sincroniza al cambiar la configuración. La aplicación debe estar activa.](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/automationArming.ts#L179)

## Puntuación

Grok Score: **69.9** · Tier **B** · ADN **58**

- **Capacidad** · 74/100
- **Autonomía** · 72/100
- **Uso de PC** · 45/100
- **Memoria** · 79/100
- **Rutinas** · 77/100
- **Bots y equipo** · 84/100
- **Control y permisos** · 63/100
- **Interfaz** · 73/100

## Fortalezas

- Atractivo para organizar varios motores locales alrededor de un tablero y archivos de memoria.

## Lo que le falta / riesgos

- La experiencia con los instaladores antiguos no se puede extrapolar a Classic compilado desde el repositorio.

## Perfil, rutinas y control

Miembros con memoria y buzones por agente. Misiones programadas y webhooks. Permisos dependientes del motor.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/HarnessMD/munder-difflin) · consultado 2026-12-26
- [README de la revisión](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/HarnessMD/munder-difflin/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/HarnessMD/munder-difflin/commit/7c699bde633fcf72dca6ad0e6e62021ef43f41c1) · consultado 2026-12-26
- [Etiqueta v0.6.0](https://github.com/HarnessMD/munder-difflin/tree/v0.6.0) · consultado 2026-12-26
- [Publicación v0.5.5](https://github.com/HarnessMD/munder-difflin/releases/tag/v0.5.5) · consultado 2026-12-26
- [automationArming.ts · L179](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/automationArming.ts#L179) · consultado 2026-12-26
- [useRestoreTeam.ts · L243](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/hooks/useRestoreTeam.ts#L243) · consultado 2026-12-26
- [SchedulesSection.tsx · L248](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/triggers/SchedulesSection.tsx#L248) · consultado 2026-12-26
- [terminalRecovery.ts · L43](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/terminalRecovery.ts#L43) · consultado 2026-12-26
- [memory.ts · L505](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/memory.ts#L505) · consultado 2026-12-26
- [Reporte en GitHub #717](https://github.com/HarnessMD/munder-difflin/issues/717) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
