# CludeGods — dossier de investigación

- **Repo**: https://github.com/AKamaly/CludeGods
- **Web oficial**: https://github.com/AKamaly/CludeGods
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 58 · **Forks**: 6
- **Último push**: 2026-11-02T15:10:51Z · **Última release**: 2026-11-02
- **Revisado**: 2026-12-26 · **Confianza**: 65/100
- **Tipo**: agent · **Categoría**: personal

## Qué es

Toolkit para macOS que convierte Claude Code en un equipo de workers always-on con voz en tiempo real, computer use, memoria, horarios, espacios, Slack y aprobaciones por clic.

> Claude Code con voz y workers always-on.

## Release revisada

- **Tag**: [v0.5.0](https://github.com/AKamaly/CludeGods/releases/tag/v0.5.0)
- **Fecha**: 2026-11-02 (hace 54 días)
- **Estado**: estable · **Releases en 90 días**: 5
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La publicación incorpora un instalador y comprobaciones de configuración. No hay una versión posterior al corte anterior.

**Impacto en la ficha**: Recalificación de 73.20 a 65.75 (-7.45). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.5.0` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [v0.5.0 · 4226447b](https://github.com/AKamaly/CludeGods/commit/4226447ba6d3a7076073ecc9c5c66eaa92042ab0) del 2026-11-02.
La nota anterior del 2026-12-10 fue **73.20**. La nueva es **65.75**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **68** | Relee el buzón cuando un archivo no está disponible y descarta entregas registradas. Depende de los procesos que mantienen el panel activo. [Código · L134](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L134) |
| Bots y equipo | 55 | **60** | Distribuye entradas a trabajadores definidos en el registro. No verifiqué coordinación entre pares con validación del resultado. [Código · L131](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L131) |
| Interfaz | 54 | **65** | El indicador de macOS identifica el elemento pulsado y abre su acción. Ofrece voz y controles específicos de esa plataforma. [Código · L851](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/skills/gods/bin/pill.swift#L851) |
| Uso de PC | 78 | **53** | Lanza procesos locales y se apoya en Claude Code para las herramientas. No acredité una computadora aislada propia. [Código · L143](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/skills/gods/bin/cludegods#L143) |

## Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Cada trabajador tiene una definición en el registro.](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [El espacio Memory contiene reglas compartidas que el usuario aprueba antes de incorporarlas.](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/README.md)

### ✅ Rutinas
  - [Intervalos y ventanas para activar trabajadores](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/workers-pane/hooks/schedule.ts#L113)

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ❌ Coordinación
  - Evidencia insuficiente para marcar este pilar.

### ✅ Aprobaciones
  - [Revisión de borradores y cambios de memoria](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/README.md)

### ✅ Desatendido
  - [Relee el buzón cuando un archivo no está disponible y descarta entregas registradas. Depende de los procesos que mantienen el panel activo.](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L134)

## Puntuación

Grok Score: **65.75** · Tier **B** · ADN **56**

- **Capacidad** · 69/100
- **Autonomía** · 68/100
- **Uso de PC** · 53/100
- **Memoria** · 71/100
- **Rutinas** · 74/100
- **Bots y equipo** · 60/100
- **Control y permisos** · 70/100
- **Interfaz** · 65/100

## Fortalezas

- Interesante para controlar por voz varios trabajadores de Claude Code.

## Lo que le falta / riesgos

- La dependencia del entorno de macOS y del motor externo limita la portabilidad y la ejecución independiente.

## Perfil, rutinas y control

Trabajadores con reglas compartidas en el espacio de memoria. Intervalos y ventanas para activar trabajadores. Revisión de borradores y cambios de memoria.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/AKamaly/CludeGods) · consultado 2026-12-26
- [README de la revisión](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/AKamaly/CludeGods/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/AKamaly/CludeGods/commit/82ed58ae0005e0270e10fb78b38f0606a59b6def) · consultado 2026-12-26
- [Publicación v0.5.0](https://github.com/AKamaly/CludeGods/releases/tag/v0.5.0) · consultado 2026-12-26
- [register.tsx · L134](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L134) · consultado 2026-12-26
- [register.tsx · L131](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L131) · consultado 2026-12-26
- [pill.swift · L851](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/skills/gods/bin/pill.swift#L851) · consultado 2026-12-26
- [cludegods · L143](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/skills/gods/bin/cludegods#L143) · consultado 2026-12-26
- [schedule.ts · L113](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/workers-pane/hooks/schedule.ts#L113) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
