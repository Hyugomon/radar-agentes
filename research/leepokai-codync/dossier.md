# Codync — dossier de investigación

- **Repo**: https://github.com/leepokai/Codync
- **Web oficial**: https://www.codync.dev
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: Rust
- **Estrellas**: 2817 · **Forks**: 312
- **Último push**: 2026-12-26T22:17:35Z · **Última release**: 2026-12-18
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: bot · **Categoría**: teams

## Qué es

Convierte más de 40 agentes CLI (Claude Code, Codex, Gemini, Hermes, OpenCode…) en bots persistentes con memoria, rutinas, trabajo en segundo plano, aprobaciones, pantalla remota, Codync Cloud y apps nativas para macOS, Windows, Linux, iOS y Android.

> Tus agentes CLI, convertidos en bots.

## Release revisada

- **Tag**: [v2.64.3](https://github.com/leepokai/Codync/releases/tag/v2.64.3)
- **Fecha**: 2026-12-18 (hace 8 días)
- **Estado**: reciente · **Releases en 90 días**: 130
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Un hilo puede consultar otro bot del mismo ordenador y conservar la espera aunque se reinicie el anfitrión.

**Impacto en la ficha**: Recalificación de 85.50 a 83.85 (-1.65). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v2.60.0` · **Publicaciones detectadas**: 3

- [`v2.64.3`](https://github.com/leepokai/Codync/releases/tag/v2.64.3) (2026-12-18)
- [`v2.64.0`](https://github.com/leepokai/Codync/releases/tag/v2.64.0) (2026-12-16)
- [`v2.63.0`](https://github.com/leepokai/Codync/releases/tag/v2.63.0) (2026-12-15)

## Revisión de código y uso

Código examinado en [v2.64.3 · 34daa9c4](https://github.com/leepokai/Codync/commit/34daa9c40752b839b3aaf1b5d930c03b557e457e) del 2026-12-18.
La nota anterior del 2026-12-10 fue **85.50**. La nueva es **83.85**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 81 | **83** | Conserva el próximo reintento de una rutina fallida. Hace falta que el equipo anfitrión vuelva a estar disponible. [Código · L54](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/routines/retry.rs#L54) |
| Bots y equipo | 90 | **82** | Registra la entrega entre hilos y devuelve un error al fallar el envío. Quedan dudas sobre las menciones en grupos. [Código · L87](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/chat/handoff.rs#L87) |
| Interfaz | 80 | **85** | El cliente iOS agrupa ejecuciones de rutina dentro del chat y permite atender solicitudes sin cambiar de dispositivo. [Código · L471](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/apps/ios/Kit/Sources/CodyncUI/Chat/ChatView.swift#L471) |
| Uso de PC | 87 | **86** | Verifica el acceso del bot antes de entregar la pantalla al controlador. Requiere activar el control remoto en el equipo. [Código · L142](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/screen/computer.rs#L142) |

## Experiencias y reportes públicos

- [Reporte en GitHub #1645](https://github.com/leepokai/Codync/issues/1645) (2026-12-25, abierto al corte). En Ubuntu con 2.64.3 se notificaron traspasos perdidos al mencionar a un compañero en grupo.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Los bots con nombre se asocian a un motor de ejecución.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/README.md)

### ✅ Computadora propia
  - [Verifica el acceso del bot antes de entregar la pantalla al controlador. Requiere activar el control remoto en el equipo.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/screen/computer.rs#L142)

### ✅ Memoria
  - [Bots con motor propio y memoria configurable](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/agent/own_memory.rs#L37)

### ✅ Rutinas
  - [Rutinas con próximo intento guardado](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/README.md)

### ✅ Apps reales
  - [Verifica el acceso del bot antes de entregar la pantalla al controlador. Requiere activar el control remoto en el equipo.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/screen/computer.rs#L142)

### ✅ Coordinación
  - [Registra la entrega entre hilos y devuelve un error al fallar el envío. Quedan dudas sobre las menciones en grupos.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/chat/handoff.rs#L87)

### ✅ Aprobaciones
  - [Permiso explícito de pantalla](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/README.md)

### ✅ Desatendido
  - [Conserva el próximo reintento de una rutina fallida. Hace falta que el equipo anfitrión vuelva a estar disponible.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/routines/retry.rs#L54)

## Puntuación

Grok Score: **83.85** · Tier **S** · ADN **100**

- **Capacidad** · 85/100
- **Autonomía** · 83/100
- **Uso de PC** · 86/100
- **Memoria** · 80/100
- **Rutinas** · 84/100
- **Bots y equipo** · 82/100
- **Control y permisos** · 84/100
- **Interfaz** · 85/100

## Fortalezas

- Adecuado para dirigir agentes de terminal desde el móvil.

## Lo que le falta / riesgos

- El alcance de la memoria y del control cambia con el motor y el anfitrión.

## Perfil, rutinas y control

Bots con motor propio y memoria configurable. Rutinas con próximo intento guardado. Permiso explícito de pantalla.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/leepokai/Codync) · consultado 2026-12-26
- [README de la revisión](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/leepokai/Codync/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/leepokai/Codync/commit/34daa9c40752b839b3aaf1b5d930c03b557e457e) · consultado 2026-12-26
- [Publicación v2.64.3](https://github.com/leepokai/Codync/releases/tag/v2.64.3) · consultado 2026-12-26
- [retry.rs · L54](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/routines/retry.rs#L54) · consultado 2026-12-26
- [handoff.rs · L87](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/chat/handoff.rs#L87) · consultado 2026-12-26
- [ChatView.swift · L471](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/apps/ios/Kit/Sources/CodyncUI/Chat/ChatView.swift#L471) · consultado 2026-12-26
- [computer.rs · L142](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/screen/computer.rs#L142) · consultado 2026-12-26
- [own_memory.rs · L37](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/agent/own_memory.rs#L37) · consultado 2026-12-26
- [Reporte en GitHub #1645](https://github.com/leepokai/Codync/issues/1645) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
