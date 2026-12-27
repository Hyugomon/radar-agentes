# OpenMausBot — dossier de investigación

- **Repo**: https://github.com/milind-soni/OpenMausBot
- **Web oficial**: https://www.mausbot.com/
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 33372 · **Forks**: 4825
- **Último push**: 2026-12-26T20:29:42Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Alternativa open source a Grok Bot: un equipo de bots con nombre en una app de chat, cada uno con personalidad, modelo, computadora virtual y apps conectadas, ejecutando Claude o Codex por debajo; para quien quiere su propio equipo de agentes self-hosted.

> Bots con equipos propios y perfiles de navegador separados.

## Release revisada

- **Tag**: [v0.1.221](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.221)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 117
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Permite elegir Brave y usar un perfil propio para los bots sin alterar el perfil de Chrome.

**Impacto en la ficha**: Recalificación de 85.15 a 85.95 (+0.80). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.1.201` · **Publicaciones detectadas**: 22

- [`v0.1.221`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.221) (2026-12-26)
- [`v0.1.220`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.220) (2026-12-26)
- [`v0.1.219`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.219) (2026-12-26)
- [`v0.1.218`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.218) (2026-12-25)
- [`v0.1.217`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.217) (2026-12-25)
- [`v0.1.216`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.216) (2026-12-24)
- [`v0.1.215`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.215) (2026-12-23)
- [`v0.1.213`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.213) (2026-12-20)
- [`v0.1.212`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.212) (2026-12-19)
- [`v0.1.211`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.211) (2026-12-18)
- [`mausbot-sdk-v0.2.0-rc.3`](https://github.com/milind-soni/OpenMausBot/releases/tag/mausbot-sdk-v0.2.0-rc.3) (2026-12-18, pre-release)
- [`mausbot-sdk-v0.2.0-rc.2`](https://github.com/milind-soni/OpenMausBot/releases/tag/mausbot-sdk-v0.2.0-rc.2) (2026-12-18, pre-release)
- [`mausbot-sdk-v0.2.0-rc.1`](https://github.com/milind-soni/OpenMausBot/releases/tag/mausbot-sdk-v0.2.0-rc.1) (2026-12-18, pre-release)
- [`v0.1.210`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.210) (2026-12-17)
- [`v0.1.209`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.209) (2026-12-16)
- [`v0.1.208`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.208) (2026-12-16)
- [`v0.1.207`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.207) (2026-12-15)
- [`v0.1.206`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.206) (2026-12-13)
- [`v0.1.205`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.205) (2026-12-12)
- [`v0.1.204`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.204) (2026-12-12)
- [`v0.1.203`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.203) (2026-12-11)
- [`v0.1.202`](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.202) (2026-12-11)

## Revisión de código y uso

Código examinado en [v0.1.221 · b218b09c](https://github.com/milind-soni/OpenMausBot/commit/b218b09c8f87b1c7e8222853cc6ece6afaf73777) del 2026-12-26.
La nota anterior del 2026-12-10 fue **85.15**. La nueva es **85.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **84** | Clasifica los fallos de rutina y puede esperar al reinicio de la cuota antes de volver a encolar el trabajo. [Código · L271](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/routine-recovery.ts#L271) |
| Bots y equipo | 90 | **85** | El tablero diferencia asignación, devolución y revisión. Una cadena de encargos anidados aún puede quedar pendiente. [Código · L49](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/board/handoff.ts#L49) |
| Interfaz | 77 | **84** | Las tarjetas muestran el estado de la espera y permiten deshacer decisiones en los casos contemplados. [Código · L192](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/src/components/ApprovalCard.tsx#L192) |
| Uso de PC | 85 | **88** | Comprueba la conexión y las herramientas del controlador local. El perfil independiente de navegador reduce cruces con la sesión personal. [Código · L54](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/local-computer.ts#L54) |

## Experiencias y reportes públicos

- [Reddit](https://www.reddit.com/r/GrokBot/comments/1xqs54p/openmausbot_cautiously_optimistic/). Un usuario puso en marcha rutinas de correo con un webhook y encontró la respuesta más lenta que en Grok Bot.
- [Reporte en GitHub #10901](https://github.com/milind-soni/OpenMausBot/issues/10901) (2026-12-26, abierto al corte). Un reporte describe una tarea hija que espera reanudación después de que la raíz ya haya terminado.

## Evidencia por pilar

### ✅ Identidad
  - [Los bots se organizan por perfil y equipo.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/README.md)

### ✅ Computadora propia
  - [Comprueba la conexión y las herramientas del controlador local. El perfil independiente de navegador reduce cruces con la sesión personal.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/local-computer.ts#L54)

### ✅ Memoria
  - [La búsqueda distingue la memoria compartida del equipo y los recuerdos individuales.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/team-memory.ts#L384)

### ✅ Rutinas
  - [Espera de cuota y reintento selectivo](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/routine-recovery.ts#L271)

### ✅ Apps reales
  - [Comprueba la conexión y las herramientas del controlador local. El perfil independiente de navegador reduce cruces con la sesión personal.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/local-computer.ts#L54)

### ✅ Coordinación
  - [El tablero diferencia asignación, devolución y revisión. Una cadena de encargos anidados aún puede quedar pendiente.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/board/handoff.ts#L49)

### ✅ Aprobaciones
  - [Acciones que requieren permiso explícito](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/src/components/ApprovalCard.tsx#L192)

### ✅ Desatendido
  - [Clasifica los fallos de rutina y puede esperar al reinicio de la cuota antes de volver a encolar el trabajo.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/routine-recovery.ts#L271)

## Puntuación

Grok Score: **85.95** · Tier **S** · ADN **100**

- **Capacidad** · 89/100
- **Autonomía** · 84/100
- **Uso de PC** · 88/100
- **Memoria** · 83/100
- **Rutinas** · 88/100
- **Bots y equipo** · 85/100
- **Control y permisos** · 86/100
- **Interfaz** · 84/100

## Fortalezas

- Destaca para rutinas conectadas al correo y al escritorio.

## Lo que le falta / riesgos

- Antes de dejar cadenas largas sin supervisión conviene comprobar la devolución de cada encargo.

## Perfil, rutinas y control

Bots con perfiles y memoria de equipo. Espera de cuota y reintento selectivo. Acciones que requieren permiso explícito.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/milind-soni/OpenMausBot) · consultado 2026-12-26
- [README de la revisión](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/milind-soni/OpenMausBot/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/milind-soni/OpenMausBot/commit/2675e0924c994bad325e47bd765f7c76b667eb25) · consultado 2026-12-26
- [Publicación v0.1.221](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.221) · consultado 2026-12-26
- [routine-recovery.ts · L271](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/routine-recovery.ts#L271) · consultado 2026-12-26
- [handoff.ts · L49](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/board/handoff.ts#L49) · consultado 2026-12-26
- [ApprovalCard.tsx · L192](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/src/components/ApprovalCard.tsx#L192) · consultado 2026-12-26
- [local-computer.ts · L54](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/local-computer.ts#L54) · consultado 2026-12-26
- [auto-approve.ts · L144](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/auto-approve.ts#L144) · consultado 2026-12-26
- [resume-recovery.ts · L38](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/resume-recovery.ts#L38) · consultado 2026-12-26
- [Reddit](https://www.reddit.com/r/GrokBot/comments/1xqs54p/openmausbot_cautiously_optimistic/) · consultado 2026-12-26
- [Reporte en GitHub #10901](https://github.com/milind-soni/OpenMausBot/issues/10901) · consultado 2026-12-26
- [team-memory.ts · L384](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/team-memory.ts#L384) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
