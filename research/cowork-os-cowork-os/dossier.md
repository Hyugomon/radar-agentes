# CoWork OS — dossier de investigación

- **Repo**: https://github.com/CoWork-OS/CoWork-OS
- **Web oficial**: https://github.com/CoWork-OS/CoWork-OS
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: TypeScript
- **Estrellas**: 588 · **Forks**: 131
- **Último push**: 2026-12-26T22:24:13Z · **Última release**: 2026-12-23
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Agente para documentos, correo, archivos, navegador y tareas recurrentes. Su interfaz muestra actividad en curso, fuentes, archivos y aprobación de acciones. Puede crear bots con su propio modelo, calendario y memoria.

> Agentes de escritorio con navegador visible y rutinas

## Release revisada

- **Tag**: [v0.5.66](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.66)
- **Fecha**: 2026-12-23 (hace 3 días)
- **Estado**: activo · **Releases en 90 días**: 7
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La opción de línea de comandos para quitar el límite de pasos permite prolongar un plan. También exige vigilar tiempo y coste.

**Impacto en la ficha**: Recalificación de 85.15 a 84.60 (-0.55). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.5.64` · **Publicaciones detectadas**: 2

- [`v0.5.66`](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.66) (2026-12-23)
- [`v0.5.65`](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.65) (2026-12-23)

## Revisión de código y uso

Código examinado en [v0.5.66 · 05306889](https://github.com/CoWork-OS/CoWork-OS/commit/0530688913056209b97e614921f814d71f317678) del 2026-12-23.
La nota anterior del 2026-12-10 fue **85.15**. La nueva es **84.60**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 84 | **85** | Recupera el estado guardado y puede repetir la verificación de un paso. Descarta datos de otra ejecución. [Código · L156](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/run-recovery.ts#L156) |
| Bots y equipo | 78 | **78** | Distingue resultados delegados completados, en cola y fallidos. La agregación por sí sola no resuelve el bloqueo de un compañero. [Código · L24](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/delegated-outcome.ts#L24) |
| Interfaz | 80 | **83** | El diálogo deja inspeccionar el permiso por aplicación y distinguir entre mirar y controlar. [Código · L67](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/renderer/components/ComputerUseApprovalDialog.tsx#L67) |
| Uso de PC | 86 | **91** | Rechaza una captura obsoleta y exige observar otra vez antes de actuar. Puede dirigir una ventana concreta. [Código · L894](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/computer-use-tools.ts#L894) |

## Experiencias y reportes públicos

- [Reporte en GitHub #1350](https://github.com/CoWork-OS/CoWork-OS/issues/1350) (2026-12-26, abierto al corte). Se reportó un error al usar nombres de herramientas con caracteres chinos sobre HTTP. El caso afecta a ese transporte.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Se pueden crear bots con modelo y espacio de trabajo propios.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/README.md)

### ✅ Computadora propia
  - [Rechaza una captura obsoleta y exige observar otra vez antes de actuar. Puede dirigir una ventana concreta.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/computer-use-tools.ts#L894)

### ✅ Memoria
  - [Al recuperar recuerdos, comprueba si tiene acceso a la ruta del espacio de trabajo.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/memory-tools.ts#L488)

### ✅ Rutinas
  - [Planificación y reanudación de pasos](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/README.md)

### ✅ Apps reales
  - [Rechaza una captura obsoleta y exige observar otra vez antes de actuar. Puede dirigir una ventana concreta.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/computer-use-tools.ts#L894)

### ✅ Coordinación
  - [Distingue resultados delegados completados, en cola y fallidos. La agregación por sí sola no resuelve el bloqueo de un compañero.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/delegated-outcome.ts#L24)

### ✅ Aprobaciones
  - [Concesión por aplicación y nivel de acceso](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/renderer/components/ComputerUseApprovalDialog.tsx#L67)

### ✅ Desatendido
  - [Recupera el estado guardado y puede repetir la verificación de un paso. Descarta datos de otra ejecución.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/run-recovery.ts#L156)

## Puntuación

Grok Score: **84.6** · Tier **S** · ADN **100**

- **Capacidad** · 87/100
- **Autonomía** · 85/100
- **Uso de PC** · 91/100
- **Memoria** · 80/100
- **Rutinas** · 82/100
- **Bots y equipo** · 78/100
- **Control y permisos** · 87/100
- **Interfaz** · 83/100

## Fortalezas

- Destaca al trabajar con ventanas bajo supervisión.

## Lo que le falta / riesgos

- Algunas integraciones todavía pueden interrumpirse antes de llegar a la herramienta.

## Perfil, rutinas y control

Bots con modelo y espacio de trabajo. Planificación y reanudación de pasos. Concesión por aplicación y nivel de acceso.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/CoWork-OS/CoWork-OS) · consultado 2026-12-26
- [README de la revisión](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/CoWork-OS/CoWork-OS/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/CoWork-OS/CoWork-OS/commit/1414700ddbf93b128ff4a4c4112acf3627b07ed8) · consultado 2026-12-26
- [Publicación v0.5.66](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.66) · consultado 2026-12-26
- [run-recovery.ts · L156](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/run-recovery.ts#L156) · consultado 2026-12-26
- [delegated-outcome.ts · L24](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/delegated-outcome.ts#L24) · consultado 2026-12-26
- [ComputerUseApprovalDialog.tsx · L67](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/renderer/components/ComputerUseApprovalDialog.tsx#L67) · consultado 2026-12-26
- [computer-use-tools.ts · L894](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/computer-use-tools.ts#L894) · consultado 2026-12-26
- [bot-turn-recovery.ts · L66](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agents/bot-turn-recovery.ts#L66) · consultado 2026-12-26
- [Reporte en GitHub #1350](https://github.com/CoWork-OS/CoWork-OS/issues/1350) · consultado 2026-12-26
- [memory-tools.ts · L488](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/memory-tools.ts#L488) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
