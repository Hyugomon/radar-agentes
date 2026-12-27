---
title: "Radar de Agentes IA — Ranking 2026 Completo (43 repositorios)"
generated_at: "2026-12-26T22:50:33.664Z"
data_date: "2026-12-26"
live_url: "https://radar-agentes.72.60.159.20.sslip.io/"
source_repo: "https://github.com/Hyugomon/radar-agentes"
counts:
  total: 43
  open_source_osi: 41
  source_available: 2
  personal: 9
  teams: 29
  general: 5
  by_tier:
    S: 17
    A: 21
    B: 5
benchmark_reference: "Grok Bot (xAI, 100/100, Tier SS, cerrado — no compite)"
scoring_formula: "Grok Score = capacidad*0.15 + autonomia*0.15 + computadora*0.15 + memoria*0.10 + rutinas*0.10 + equipo*0.10 + confianza*0.10 + producto*0.15"
tiebreaker: "Grok Score DESC, ADN DESC, full_name ASC"
---

# Radar de Agentes IA — Ranking 2026 Completo (43 repositorios)

> **Guía rápida para lectores y modelos de IA:** Este documento consolida en un solo archivo el catálogo completo del Ranking 2026 generado determinísticamente desde `data/agents.json` y `research/index.json` (fecha de corte: `2026-12-26`).
> - **`Grok Score` (0–100):** Suma ponderada exacta de 8 dimensiones comparadas contra el listón conceptual cerrado (**Grok Bot = 100/100**).
> El ADN suma ocho capacidades verificadas y desempata. Los enlaces apuntan a una revisión concreta del código. Las experiencias de terceros no equivalen a una prueba controlada.
> El catálogo tiene 41 proyectos abiertos y 2 con avisos de licencia.

## 1. Metodología, Rúbrica y Reglas del Ranking 2026

### 1.1 El listón (referencia conceptual fuera de ranking)

- **Nombre:** Grok Bot
- **Creador:** xAI
- **Puntuación de referencia:** 100/100 (Tier SS)
- **Cerrado (no compite):** Sí
- **Documentación oficial:** https://docs.x.ai/grok-bot/overview
- **Definición:** Producto cerrado. No compite en este ranking: es el listón contra el que se miden los repos open source.

### 1.2 Reglas de inclusión, exclusión y excepciones

- **Qué entra:** Agentes, bots, asistentes y equipos instalables o autoalojables con código público (open source OSI, o source-available señalados como punto negativo).
- **Regla de ordenación:** Orden: Grok Score (0-100) de mayor a menor. El ADN desempata. Repos open source (y source-available con código público marcados con aviso); Grok Bot no compite.
- **Excluidos explícitos (frameworks, SDKs y runtimes no evaluados como agentes finales):** LangChain, LangGraph, CrewAI, AutoGen, OpenAI Agents SDK, Vercel AI SDK, Mastra, Pydantic AI, LlamaIndex

**Límites declarados:**

- Prioridad a repos open source con licencia OSI; proyectos source-available con código público (p. ej. PolyForm Noncommercial) pueden entrar marcados con aviso negativo y penalizados por restricción comercial. Grok Bot es cerrado y queda fuera del ranking: se usa como referencia.
- La nota combina revisión estática de código, documentación, versiones y experiencias públicas. No instalamos los agentes ni medimos tasas de éxito.
- Los reportes son casos concretos. El estado de una incidencia no demuestra por sí solo que el fallo persista o se haya resuelto. La falta de reseñas reduce la confianza editorial, sin restar puntos automáticamente.
- Los frameworks, SDKs y runtimes no se puntúan: LangChain, LangGraph, CrewAI, AutoGen, OpenAI Agents SDK y similares no son agentes finales.
- El coste real incluye modelos/API y hosting aparte. Gratis en código no significa gratis en operación.
- Una nota alta no significa que sea seguro para tus datos: revisa permisos, privacidad y aprobaciones.

### 1.3 Las 8 dimensiones del Grok Score (total 100%)

| Clave | Dimensión | Peso | Definición |
|---|---|---:|---|
| `capacidad` | **Capacidad** | 15% | Variedad de tareas completas, herramientas y resultados que se pueden entregar. |
| `autonomia` | **Autonomía** | 15% | Avance sin supervisión, reintentos acotados y recuperación de trabajo tras un fallo. |
| `computadora` | **Uso de PC** | 15% | Acceso efectivo a archivos, terminal, navegador y aplicaciones. Importan la persistencia y el control de pantalla. |
| `memoria` | **Memoria** | 10% | Qué recuerda entre sesiones, cómo lo recupera y si permite editarlo y separar usuarios. |
| `rutinas` | **Rutinas** | 10% | Horarios, eventos, ejecución en segundo plano e historial de trabajos. |
| `equipo` | **Bots y equipo** | 10% | Identidad, roles, delegación, devolución de resultados y control de bucles entre bots. |
| `confianza` | **Control y permisos** | 10% | Alcance de permisos, aprobación, cancelación, trazabilidad y restricciones de uso. |
| `producto` | **Interfaz** | 15% | Facilidad de configuración, seguimiento del trabajo, decisiones, errores y continuidad entre dispositivos. |

| Criterio | 0–39 | 40–59 | 60–79 | 80–100 |
|---|---|---|---|---|
| Autonomía | Necesita instrucciones en cada paso | Encadena pasos durante una sesión | Reintenta y mantiene tareas de fondo | Recupera trabajo, verifica resultados y gestiona efectos inciertos |
| Bots y equipo | Un asistente sin delegación | Perfiles o ayudantes de un solo uso | Asigna encargos por rol y recibe respuestas | Controla permisos, ciclos y traspasos entre varios responsables |
| Interfaz | Flujo opaco o difícil de configurar | Chat o terminal con seguimiento básico | Historial, estado y decisiones accesibles | Permite intervenir, corregir y retomar con contexto en las vistas relevantes |
| Uso de PC | Conectores o lectura de datos | Archivos y terminal local | Opera el navegador o un entorno de trabajo persistente | Controla ventanas o un escritorio y comprueba el estado antes de actuar |

### 1.4 Los 8 pilares del ADN Grok Bot (máximo 100 puntos)

Cada pilar requiere respaldo en código o documentación. Ante la duda queda sin marcar.

| Clave | Pilar | Peso ADN | Criterio |
|---|---|---:|---|
| `identidad` | **Identidad** | 10 | El bot tiene nombre y rol propio; no es solo un chat. |
| `computadora` | **Computadora propia** | 18 | Navegador, terminal, archivos y sesiones que sobreviven a la tarea. |
| `memoria` | **Memoria** | 10 | Recuerda y acumula contexto por bot. |
| `rutinas` | **Rutinas** | 16 | Ejecuta trabajo programado o por evento sin prompt. |
| `apps` | **Apps reales** | 14 | Opera sitios y programas reales, no solo APIs. |
| `coordinacion` | **Coordinación** | 12 | Varios bots se reparten el trabajo y lo entregan juntos. |
| `aprobaciones` | **Aprobaciones** | 10 | Pide permiso antes de publicar, pagar o borrar. |
| `desatendido` | **Desatendido** | 10 | Sigue trabajando mientras no estás conectado. |

### 1.5 Escalera de Tiers, Calibración 2026 y Generaciones

| Tier | Piso Grok Score | Calibración 2026 |
|---|---:|---|
| **SS** | ≥ 92 | **el listón** — Grok Bot (cerrado): varios bots, computadora propia, memoria, rutinas, apps reales y aprobaciones. |
| **S** | ≥ 80 | **casi Grok** — Cobertura amplia y mecanismos concretos de control y recuperación. |
| **A** | ≥ 70 | **excelente** — Resuelve tareas amplias, con límites visibles en ciertas áreas. |
| **B** | ≥ 60 | **bueno** — Útil y con identidad, pero limitado en computadora, equipo o autonomía. |
| **C** | ≥ 50 | **limitado** — Asistente o workspace correcto, pero lejos de trabajar desatendido. |
| **D** | ≥ 40 | **flojo** — Automatización frágil o producto claramente superado. |
| **E** | ≥ 30 | **flojo** — Automatización frágil o producto claramente superado. |
| **F** | ≥ 0 | **flojo** — Automatización frágil o producto claramente superado. |

**Generaciones según puntuación ADN:**

- 🤖 **Bots persistentes (2026)** (`key: bots 2026`, ADN ≥ 70): Identidad, entorno persistente y rutinas: trabajan cuando no estás.
- 🧭 **Agentes autónomos (2025)** (`key: agentes 2025`, ADN ≥ 45): Tareas de varios pasos, pero atados a una sesión o a tu máquina.
- 💬 **Agentes de sesión (2024)** (`key: sesion 2024`, ADN ≥ 0): Prompt → resultado dentro de un IDE o chat, sin persistencia ni rutinas.

## 2. Resumen Estadístico y Tablas Maestras (43 repositorios)

### 2.1 Distribución global

- **Total de repositorios en el ranking:** 43
- **Por tipo de licencia:** 41 Open source (OSI) · 2 Source-available con aviso negativo
- **Por categoría:** 29 Equipos (`teams`) · 9 Bots personales (`personal`) · 5 Agentes generales (`general`)
- **Por Tier:** S: 17 · A: 21 · B: 5
- **Rango de Grok Score:** 64.95 – 86.90 (promedio: 78.18)
- **ADN Grok Bot:** promedio 85.8/100 · 21 repos con ADN completo (100/100, 8/8 pilares)

### 2.2 Tabla Maestra del Ranking (#1 a #43)

| # | Tier | Repositorio | Categoría | Grok Score | ADN | Licencia | Tipo | Uso / Precio | Setup | Madurez | Estrellas | Forks | Issues | Última release | Fecha release | Estado | Próximo tier |
|---:|:---:|---|---|---:|---:|---|---|---|---|---|---:|---:|---:|---|---|---|---:|
| 1 | **S** | **elie222/rakazo** | Equipo | **86.90** | 100 | Apache-2.0 | Open source | Gratis | Medio | Released | 12,650 | 2,263 | 740 | v0.44.1 | 2026-12-26 | activo | +5.10 → SS |
| 2 | **S** | **rerun-build/rerun** | Equipo | **86.55** | 100 | AGPL-3.0 | Open source | Gratis | Técnico | Beta | 1,268 | 181 | 50 | v0.47.0 | 2026-12-26 | activo | +5.45 → SS |
| 3 | **S** | **NousResearch/hermes-agent** | Agente general | **86.30** | 100 | MIT | Open source | Gratis | Técnico | Beta | 276,445 | 63,481 | 59,187 | canary.20261226T205946Z-v1.1.1 | 2026-12-26 | activo | +5.70 → SS |
| 4 | **S** | **milind-soni/OpenMausBot** | Equipo | **85.95** | 100 | Apache-2.0 | Open source | Gratis | Fácil | Released | 33,372 | 4,825 | 471 | v0.1.221 | 2026-12-26 | activo | +6.05 → SS |
| 5 | **S** | **agentes-chat/agentes-chat** | Equipo | **85.45** | 100 | AGPL-3.0 | Open source | Gratis | Medio | Beta | 2,472 | 545 | 613 | desktop-v0.9.28 | 2026-12-26 | activo | +6.55 → SS |
| 6 | **S** | **CoWork-OS/CoWork-OS** | Equipo | **84.60** | 100 | MIT | Open source | Código abierto | Medio | Beta | 588 | 131 | 21 | v0.5.66 | 2026-12-23 | activo | +7.40 → SS |
| 7 | **S** | **leepokai/Codync** | Equipo | **83.85** | 100 | Apache-2.0 | Open source | Gratis | Fácil | Beta | 2,817 | 312 | 237 | v2.64.3 | 2026-12-18 | reciente | +8.15 → SS |
| 8 | **S** | **openbot-hub/openbot** | Equipo | **83.60** | 100 | PolyForm-Noncommercial-1.0.0 | ⚠️ Source-available | Sin coste para uso no comercial | Fácil | Released | 19,606 | 1,957 | 8,753 | v0.96.7 | 2026-12-26 | activo | +8.40 → SS |
| 9 | **S** | **alexsergivan/kwant** | Equipo | **83.40** | 100 | AGPL-3.0 | Open source | Código abierto | Medio | Beta | 746 | 90 | 152 | mac-v0.12.42 | 2026-12-26 | activo | +8.60 → SS |
| 10 | **S** | **ai-timon/timon** | Equipo | **82.90** | 100 | AGPL-3.0 | Open source | Gratis | Medio | Beta | 1,071 | 134 | 169 | v0.1.18 | 2026-12-23 | activo | +9.10 → SS |
| 11 | **S** | **agentscope-ai/QwenPaw** | Equipo | **82.50** | 100 | Apache-2.0 | Open source | Gratis | Medio | Released | 38,763 | 3,387 | 1,326 | v2.3.1.post1 | 2026-12-25 | activo | +9.50 → SS |
| 12 | **S** | **makecindy/cindy** | Equipo | **82.25** | 100 | Apache-2.0 | Open source | Gratis | Medio | Beta | 11,622 | 1,632 | 3,458 | v0.1.209-beta | 2026-12-26 | activo | +9.75 → SS |
| 13 | **S** | **vicotrbb/cubebot** | Equipo | **82.15** | 100 | Apache-2.0 | Open source | Gratis | Técnico | Beta | 175 | 13 | 11 | v0.9.0 | 2026-12-22 | activo | +9.85 → SS |
| 14 | **S** | **netease-youdao/LobsterAI** | Agente general | **81.85** | 82 | MIT | Open source | Gratis | Medio | Beta | 7,021 | 1,087 | 215 | 2026.12.22 | 2026-12-22 | activo | +10.15 → SS |
| 15 | **S** | **rome-os/rome** | Agente general | **81.70** | 100 | MIT | Open source | Gratis | Técnico | Beta | 1,204 | 85 | 413 | v1.1.288 | 2026-12-25 | activo | +10.30 → SS |
| 16 | **S** | **Anil-matcha/suparagent** | Equipo | **81.55** | 100 | Apache-2.0 | Open source | Gratis | Técnico | Beta | 7,426 | 993 | 15 | v0.8.19 | 2026-12-26 | activo | +10.45 → SS |
| 17 | **S** | **zhayujie/CowAgent** | Bot personal | **80.95** | 82 | MIT | Open source | Gratis | Medio | Released | 48,523 | 10,503 | 97 | 2.3.1 | 2026-12-16 | reciente | +11.05 → SS |
| 18 | **A** | **openBitFun/OpenBitFun** | Agente general | **79.80** | 100 | MIT | Open source | Gratis | Medio | Beta | 5,139 | 346 | 155 | v2.0.0-preview.2 | 2026-12-26 | activo | +0.20 → S |
| 19 | **A** | **opencrabs/opencrabs** | Agente general | **79.70** | 100 | MIT | Open source | Gratis | Medio | Beta | 1,070 | 112 | 18 | v0.7.0 | 2026-12-25 | activo | +0.30 → S |
| 20 | **A** | **Fei-Craft/DS-Bot** | Equipo | **79.50** | 100 | Apache-2.0 | Open source | Gratis | Técnico | Beta | 11,056 | 1,146 | 846 | v0.4.16-alpha.12 | 2026-12-26 | activo | +0.50 → S |
| 21 | **A** | **androoAGI/starnet** | Equipo | **79.25** | 100 | MIT | Open source | Gratis | Medio | Beta | 2,135 | 461 | 122 | v0.16.0 | 2026-12-09 | reciente | +0.75 → S |
| 22 | **A** | **ForeactLabs/OpenExecutive** | Equipo | **78.55** | 82 | Apache-2.0 | Open source | Gratis | Medio | Beta | 5,927 | 652 | 18 | v0.8.8 | 2026-12-19 | activo | +1.45 → S |
| 23 | **A** | **clawboo/clawboo** | Equipo | **78.40** | 100 | MIT | Open source | Gratis | Fácil | Beta | 177 | 45 | 7 | clawboo@0.9.2 | 2026-11-26 | reciente | +1.60 → S |
| 24 | **A** | **emplio-app/emplio** | Equipo | **77.95** | 100 | AGPL-3.0 | Open source | Código abierto | Técnico | Beta | 23 | 3 | 57 | v1.4.79 | 2026-12-26 | activo | +2.05 → S |
| 25 | **A** | **cosmicstack-labs/mercury-agent** | Equipo | **77.80** | 82 | MIT | Open source | Gratis | Técnico | Beta | 4,365 | 455 | 41 | v1.5.7 | 2026-12-24 | activo | +2.20 → S |
| 26 | **A** | **rowboatlabs/rowboat** | Equipo | **77.80** | 82 | Apache-2.0 | Open source | Gratis | Medio | Beta | 18,407 | 1,848 | 312 | v1.1.5 | 2026-12-22 | activo | +2.20 → S |
| 27 | **A** | **nano-muse/nanoMuse** | Bot personal | **77.40** | 88 | GPL-3.0 | Open source | Gratis | Medio | Beta | 5,012 | 648 | 248 | v1.0.12 | 2026-12-23 | activo | +2.60 → S |
| 28 | **A** | **microclaw/microclaw** | Bot personal | **76.95** | 82 | MIT | Open source | Gratis | Técnico | Beta | 761 | 144 | 9 | v1.8.7 | 2026-12-10 | reciente | +3.05 → S |
| 29 | **A** | **Orkas-AI/Orkas** | Equipo | **76.60** | 72 | MIT | Open source | Gratis | Fácil | Beta | 5,483 | 387 | 30 | v2026.12.25 | 2026-12-25 | activo | +3.40 → S |
| 30 | **A** | **nanocoai/nanoclaw** | Equipo | **76.30** | 68 | MIT | Open source | Gratis | Medio | Beta | 31,351 | 12,531 | 1,090 | v2026.12.0-beta.1 | 2026-12-23 | activo | +3.70 → S |
| 31 | **A** | **calvincs/Pernix** | Bot personal | **74.95** | 82 | MIT | Open source | Código abierto | Técnico | Beta | 1 | 0 | 0 | — | — | sin releases | +5.05 → S |
| 32 | **A** | **swk-tools/threebot** | Bot personal | **74.70** | 82 | MIT | Open source | Gratis | Medio | Beta | 164 | 38 | 19 | v0.1.67-nightly.20261226.46 | 2026-12-26 | activo | +5.30 → S |
| 33 | **A** | **agentvivekkumar/dontbemichael** | Equipo | **74.45** | 68 | MIT | Open source | Gratis | Fácil | Beta | 1,593 | 629 | 156 | v0.7.4 | 2026-12-26 | activo | +5.55 → S |
| 34 | **A** | **modelflare-ai/AnyModelBot** | Bot personal | **73.60** | 88 | MIT | Open source | Gratis | Medio | Beta | 5,409 | 147 | 3 | v0.1.54 | 2026-12-13 | reciente | +6.40 → S |
| 35 | **A** | **777genius/agent-teams-ai** | Equipo | **72.55** | 58 | AGPL-3.0 | Open source | Gratis | Fácil | Beta | 2,695 | 425 | 65 | v2.19.0 | 2026-11-25 | estable | +7.45 → S |
| 36 | **A** | **anshcantcode/benchhand** | Equipo | **72.40** | 62 | Apache-2.0 | Open source | Código abierto | Fácil | Beta | 5 | 1 | 10 | v0.4.3 | 2026-10-27 | estable | +7.60 → S |
| 37 | **A** | **nitrictech/sugabots** | Equipo | **72.00** | 76 | MIT (texto modificado) | ⚠️ Licencia modificada | Autoalojable | Medio | Beta | 105 | 18 | 10 | v0.5.0 | 2026-11-06 | estable | +8.00 → S |
| 38 | **A** | **Vexillon-ai/MIRA** | Bot personal | **71.50** | 56 | AGPL-3.0-or-later | Open source | Código abierto | Medio | Beta | 23 | 6 | 0 | v0.401.1 | 2026-12-26 | activo | +8.50 → S |
| 39 | **B** | **HarnessMD/munder-difflin** | Equipo | **69.90** | 58 | MIT | Open source | Código abierto | Técnico | Beta | 10,757 | 1,526 | 205 | v0.5.5 | 2026-10-01 | estable | +0.10 → A |
| 40 | **B** | **mandarwagh9/botroster** | Equipo | **68.80** | 90 | Apache-2.0 | Open source | Código abierto | Técnico | Prototipo | 54 | 15 | 1 | v0.6.0 | 2026-10-02 | estable | +1.20 → A |
| 41 | **B** | **replit/amuse** | Bot personal | **67.80** | 70 | Apache-2.0 | Open source | Código abierto | Técnico | Prototipo | 215 | 39 | 2 | — | — | sin releases | +2.20 → A |
| 42 | **B** | **AKamaly/CludeGods** | Bot personal | **65.75** | 56 | MIT | Open source | Gratis | Medio | Beta | 58 | 6 | 0 | v0.5.0 | 2026-11-02 | estable | +4.25 → A |
| 43 | **B** | **Ryder-Sun/Meldwork** | Equipo | **64.95** | 22 | Apache-2.0 | Open source | Gratis | Fácil | Beta | 1,512 | 103 | 7 | Meldwork-V1.0.9 | 2026-11-02 | estable | +5.05 → A |

### 2.3 Matriz Comparativa de Dimensiones (0–100) y Pilares ADN

| # | Repositorio | Total | Cap | Aut | PC | Mem | Rut | Bots | Control | Interfaz | ADN | Id | PC | Mem | Rut | Apps | Coord | Aprob | 24/7 |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | **elie222/rakazo** | **86.90** | 89 | 85 | 84 | 86 | 89 | 88 | 90 | 86 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 2 | **rerun-build/rerun** | **86.55** | 88 | 82 | 90 | 85 | 89 | 84 | 84 | 89 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 3 | **NousResearch/hermes-agent** | **86.30** | 91 | 89 | 86 | 90 | 90 | 83 | 84 | 78 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 4 | **milind-soni/OpenMausBot** | **85.95** | 89 | 84 | 88 | 83 | 88 | 85 | 86 | 84 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 5 | **agentes-chat/agentes-chat** | **85.45** | 87 | 85 | 81 | 83 | 85 | 89 | 89 | 86 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 6 | **CoWork-OS/CoWork-OS** | **84.60** | 87 | 85 | 91 | 80 | 82 | 78 | 87 | 83 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 7 | **leepokai/Codync** | **83.85** | 85 | 83 | 86 | 80 | 84 | 82 | 84 | 85 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 8 | **openbot-hub/openbot** | **83.60** | 87 | 82 | 88 | 85 | 83 | 82 | 76 | 83 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 9 | **alexsergivan/kwant** | **83.40** | 84 | 86 | 76 | 82 | 90 | 90 | 86 | 78 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 10 | **ai-timon/timon** | **82.90** | 84 | 80 | 83 | 82 | 85 | 89 | 84 | 79 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 11 | **agentscope-ai/QwenPaw** | **82.50** | 86 | 83 | 84 | 85 | 84 | 80 | 84 | 75 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 12 | **makecindy/cindy** | **82.25** | 86 | 81 | 83 | 80 | 83 | 80 | 80 | 83 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 13 | **vicotrbb/cubebot** | **82.15** | 85 | 80 | 89 | 80 | 83 | 78 | 84 | 77 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 14 | **netease-youdao/LobsterAI** | **81.85** | 85 | 78 | 86 | 79 | 80 | 82 | 84 | 80 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 15 | **rome-os/rome** | **81.70** | 85 | 79 | 81 | 85 | 84 | 80 | 82 | 79 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 16 | **Anil-matcha/suparagent** | **81.55** | 84 | 78 | 83 | 81 | 81 | 86 | 83 | 78 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 17 | **zhayujie/CowAgent** | **80.95** | 84 | 81 | 84 | 80 | 83 | 79 | 83 | 74 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 18 | **openBitFun/OpenBitFun** | **79.80** | 85 | 82 | 87 | 78 | 78 | 76 | 74 | 74 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 19 | **opencrabs/opencrabs** | **79.70** | 82 | 81 | 70 | 84 | 86 | 81 | 81 | 77 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 20 | **Fei-Craft/DS-Bot** | **79.50** | 84 | 79 | 77 | 83 | 80 | 85 | 79 | 72 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 21 | **androoAGI/starnet** | **79.25** | 81 | 81 | 73 | 82 | 77 | 83 | 84 | 76 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 22 | **ForeactLabs/OpenExecutive** | **78.55** | 80 | 83 | 62 | 81 | 84 | 81 | 85 | 78 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 23 | **clawboo/clawboo** | **78.40** | 79 | 77 | 74 | 78 | 79 | 84 | 81 | 78 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 24 | **emplio-app/emplio** | **77.95** | 81 | 78 | 74 | 80 | 79 | 80 | 77 | 76 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 25 | **cosmicstack-labs/mercury-agent** | **77.80** | 81 | 79 | 65 | 87 | 82 | 76 | 77 | 79 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 26 | **rowboatlabs/rowboat** | **77.80** | 82 | 78 | 66 | 88 | 80 | 75 | 76 | 80 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 27 | **nano-muse/nanoMuse** | **77.40** | 83 | 80 | 86 | 84 | 79 | 41 | 84 | 75 | **88** | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ |
| 28 | **microclaw/microclaw** | **76.95** | 80 | 83 | 65 | 80 | 84 | 78 | 79 | 71 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 29 | **Orkas-AI/Orkas** | **76.60** | 81 | 75 | 67 | 81 | 74 | 85 | 73 | 79 | **72** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ |
| 30 | **nanocoai/nanoclaw** | **76.30** | 80 | 84 | 56 | 80 | 84 | 82 | 88 | 66 | **68** | ✓ | ✕ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 31 | **calvincs/Pernix** | **74.95** | 79 | 78 | 68 | 88 | 82 | 64 | 73 | 70 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 32 | **swk-tools/threebot** | **74.70** | 78 | 77 | 70 | 78 | 80 | 78 | 64 | 73 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 33 | **agentvivekkumar/dontbemichael** | **74.45** | 77 | 74 | 48 | 81 | 77 | 86 | 82 | 80 | **68** | ✓ | ✕ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 34 | **modelflare-ai/AnyModelBot** | **73.60** | 78 | 74 | 78 | 81 | 75 | 43 | 81 | 74 | **88** | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ |
| 35 | **777genius/agent-teams-ai** | **72.55** | 78 | 75 | 51 | 54 | 79 | 87 | 78 | 81 | **58** | ✓ | ✕ | ✕ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 36 | **anshcantcode/benchhand** | **72.40** | 76 | 72 | 80 | 40 | 76 | 74 | 84 | 72 | **62** | ✓ | ✕ | ✕ | ✓ | ✓ | ✓ | ✓ | ✕ |
| 37 | **nitrictech/sugabots** | **72.00** | 76 | 79 | 62 | 46 | 83 | 72 | 81 | 75 | **76** | ✓ | ✓ | ✕ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 38 | **Vexillon-ai/MIRA** | **71.50** | 75 | 76 | 55 | 87 | 81 | 54 | 76 | 72 | **56** | ✓ | ✕ | ✓ | ✓ | ✕ | ✕ | ✓ | ✓ |
| 39 | **HarnessMD/munder-difflin** | **69.90** | 74 | 72 | 45 | 79 | 77 | 84 | 63 | 73 | **58** | ✓ | ✕ | ✓ | ✓ | ✕ | ✓ | ✕ | ✓ |
| 40 | **mandarwagh9/botroster** | **68.80** | 73 | 68 | 72 | 56 | 73 | 70 | 75 | 63 | **90** | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 41 | **replit/amuse** | **67.80** | 73 | 71 | 68 | 73 | 78 | 23 | 78 | 72 | **70** | ✓ | ✕ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ |
| 42 | **AKamaly/CludeGods** | **65.75** | 69 | 68 | 53 | 71 | 74 | 60 | 70 | 65 | **56** | ✓ | ✕ | ✓ | ✓ | ✕ | ✕ | ✓ | ✓ |
| 43 | **Ryder-Sun/Meldwork** | **64.95** | 72 | 72 | 46 | 56 | 39 | 85 | 78 | 71 | **22** | ✕ | ✕ | ✕ | ✕ | ✕ | ✓ | ✓ | ✕ |

## 3. Fichas Detalladas Completas (#1 al #43)

### #01 · elie222/rakazo (Tier S · 86.90/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `rakazo`
- **Ranking:** #1 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** elie222
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/elie222/rakazo
- **Web oficial:** https://rakazo.com
- [Dossier de investigación](./research/rakazo/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · Email · Slack · Voz
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 12,650 estrellas · 2,263 forks · 740 issues abiertos · creado `2026-08-13` · último push `2026-12-26T22:28:55Z`
- **Topics GitHub:** ai-agents, ai-assistant, autonomous-agents, chatgpt, claude, docker, electron, exact, expo, grok, grok-bot, grok-bot-alternative, hermes-agent, llm, mcp, open-source, openclaw-alternative, personal-assistant, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Bots con rutinas y revisión automática de acciones.
- **Resumen:** Equipo autoalojable con memoria, navegador, tareas por horario o evento y aplicaciones web, móviles y de escritorio.
- **Perfil, rutinas y control:** Bots con memoria e historial por hilo. Horarios, correo y webhooks. Revisión automática con escalado al dueño.

#### Revisión de código y uso

Código examinado en [v0.44.1 · a8377575](https://github.com/elie222/rakazo/commit/a8377575f57d0f881803ca7944241062fc5d121f) del 2026-12-26.
La nota anterior del 2026-12-10 fue **87.80**. La nueva es **86.90**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 82 | **85** | El revisor vuelve a intentar una decisión ilegible y escala al dueño. Evita avanzar a ciegas, aunque puede detener el trabajo. [Código · L603](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/approvals/auto-review.ts#L603) |
| Bots y equipo | 90 | **88** | Cuenta los saltos entre bots y distingue una devolución al remitente. Así limita bucles sin perder respuestas. [Código · L255](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/messaging/bot-messages.ts#L255) |
| Interfaz | 84 | **86** | El historial móvil muestra fallos y permite reintentar una rutina desde su ficha. [Código · L61](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/mobile/components/routines/routine-run-history.tsx#L61) |
| Uso de PC | 88 | **84** | Prepara la sincronización del navegador en el entorno del bot. El control del Mac del usuario tiene permisos adicionales. [Código · L237](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/computer.ts#L237) |

#### Experiencias y reportes públicos

- [Reddit](https://www.reddit.com/r/AIToolTalks/comments/1yu8457/is_openai_better_than_rakazo/). Un usuario obtuvo archivos corruptos al pedir contenido multimedia. El caso no identifica el modelo ni permite atribuirle el fallo al agente.
- [Reporte en GitHub #10914](https://github.com/elie222/rakazo/issues/10914) (2026-12-26, abierto al corte). En un Mac enlazado el bot obtenía capturas y ejecutaba comandos, pero se rechazaban clics y escritura.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 89 | 15% | 13.35 |
| **Autonomía** | `autonomia` | 85 | 15% | 12.75 |
| **Uso de PC** | `computadora` | 84 | 15% | 12.60 |
| **Memoria** | `memoria` | 86 | 10% | 8.60 |
| **Rutinas** | `rutinas` | 89 | 10% | 8.90 |
| **Bots y equipo** | `equipo` | 88 | 10% | 8.80 |
| **Control y permisos** | `confianza` | 90 | 10% | 9.00 |
| **Interfaz** | `producto` | 86 | 15% | 12.90 |
| **Grok Score Total** | `total` | **86.90** | **100%** | **Tier S** (+5.10 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada bot recibe un encargo propio y se distingue del remitente.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/messaging/bot-messages.ts#L255)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Prepara la sincronización del navegador en el entorno del bot. El control del Mac del usuario tiene permisos adicionales.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/computer.ts#L237)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Lee documentos de memoria en el contexto del usuario y del bot.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/memory.ts#L94)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Horarios, correo y webhooks](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routines/routines.ts#L267)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Prepara la sincronización del navegador en el entorno del bot. El control del Mac del usuario tiene permisos adicionales.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/apps/api/src/routes/computer.ts#L237)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Cuenta los saltos entre bots y distingue una devolución al remitente. Así limita bucles sin perder respuestas.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/messaging/bot-messages.ts#L255)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Revisión automática con escalado al dueño](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/approvals/auto-review.ts#L603)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [El revisor vuelve a intentar una decisión ilegible y escala al dueño. Evita avanzar a ciegas, aunque puede detener el trabajo.](https://github.com/elie222/rakazo/blob/a8377575f57d0f881803ca7944241062fc5d121f/packages/adapters/src/approvals/auto-review.ts#L603)

#### Fortalezas

- Destaca para encadenar encargos con supervisión.

#### Carencias y Riesgos

- La observación de la pantalla no garantiza que el equipo acepte entradas.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.44.1](https://github.com/elie222/rakazo/releases/tag/v0.44.1) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 51 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La revisión automática pide intervención humana si una tarea iniciada por terceros carece de instrucciones del propietario.
- **Impacto en la ficha:** Recalificación de 87.80 a 86.90 (-0.90). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.44.1` (2026-12-26) — https://github.com/elie222/rakazo/releases/tag/v0.44.1
  - `v0.44.0` (2026-12-26) — https://github.com/elie222/rakazo/releases/tag/v0.44.0
  - `v0.43.0` (2026-12-25) — https://github.com/elie222/rakazo/releases/tag/v0.43.0
  - `v0.42.0` (2026-12-24) — https://github.com/elie222/rakazo/releases/tag/v0.42.0
  - `v0.41.0` (2026-12-23) — https://github.com/elie222/rakazo/releases/tag/v0.41.0
  - `v0.40.0` (2026-12-22) — https://github.com/elie222/rakazo/releases/tag/v0.40.0
  - `v0.39.0` (2026-12-21) — https://github.com/elie222/rakazo/releases/tag/v0.39.0
  - `v0.38.0` (2026-12-20) — https://github.com/elie222/rakazo/releases/tag/v0.38.0
  - `v0.37.0` (2026-12-19) — https://github.com/elie222/rakazo/releases/tag/v0.37.0
  - `v0.36.0` (2026-12-19) — https://github.com/elie222/rakazo/releases/tag/v0.36.0

#### Fuentes de código, documentación y experiencias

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

### #02 · rerun-build/rerun (Tier S · 86.55/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `rerun-build`
- **Ranking:** #2 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** rerun-build
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/rerun-build/rerun
- **Web oficial:** https://rerun.build
- [Dossier de investigación](./research/rerun-build/dossier.md)
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Email · Slack
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,268 estrellas · 181 forks · 50 issues abiertos · creado `2026-10-29` · último push `2026-12-26T19:26:19Z`
- **Topics GitHub:** —
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Compañeros con horarios, escritorio y permisos en el chat.
- **Resumen:** App open source de AI coworkers: el Chief of Staff contrata y coordina agentes con memoria, skills, computadora propia, rutinas, integraciones y aprobaciones, en local o en Rerun Cloud.
- **Perfil, rutinas y control:** Compañeros y recuerdos indexados por agente. Horarios y reanudación sin ventana. Decisión junto al trabajo solicitado.

#### Revisión de código y uso

Código examinado en [v0.47.0 · f8981533](https://github.com/rerun-build/rerun/commit/f8981533038fc719126c758996315a5948747252) del 2026-12-26.
La nota anterior del 2026-12-10 fue **87.30**. La nueva es **86.55**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 83 | **82** | El planificador reactiva ejecuciones pendientes sin ventana. Un objetivo abierto puede requerir otro disparador. [Código · L224](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224) |
| Bots y equipo | 92 | **84** | Reparte subtareas en paralelo y recoge los resultados por índice. Los ayudantes se crean para el encargo. [Código · L146](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/delegate.ts#L146) |
| Interfaz | 81 | **89** | Se puede aprobar en conversación y los botones se bloquean mientras se decide. [Código · L176](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/packages/ui/src/chat/ActionApprovalBlock.tsx#L176) |
| Uso de PC | 89 | **90** | Mueve el puntero y escribe en una pantalla Linux. La herramienta de control deja de actuar al terminar la ejecución. [Código · L137](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137) |

#### Experiencias y reportes públicos

- [Trustpilot](https://www.trustpilot.com/review/rerun.build). Hay reseñas favorables sobre el uso de la misma interfaz en iOS, Android y Mac y el acceso a varias suscripciones.
- [Reporte en GitHub #2893](https://github.com/rerun-build/rerun/issues/2893) (2026-12-21, abierto al corte). Un usuario necesita pedir que continúe aunque el agente ya describió el siguiente paso.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 88 | 15% | 13.20 |
| **Autonomía** | `autonomia` | 82 | 15% | 12.30 |
| **Uso de PC** | `computadora` | 90 | 15% | 13.50 |
| **Memoria** | `memoria` | 85 | 10% | 8.50 |
| **Rutinas** | `rutinas` | 89 | 10% | 8.90 |
| **Bots y equipo** | `equipo` | 84 | 10% | 8.40 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 89 | 15% | 13.35 |
| **Grok Score Total** | `total` | **86.55** | **100%** | **Tier S** (+5.45 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada compañero tiene un puesto y herramientas propias.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Mueve el puntero y escribe en una pantalla Linux. La herramienta de control deja de actuar al terminar la ejecución.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Compañeros y recuerdos indexados por agente](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/db/repos/memories.ts#L32)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Horarios y reanudación sin ventana](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Mueve el puntero y escribe en una pantalla Linux. La herramienta de control deja de actuar al terminar la ejecución.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Reparte subtareas en paralelo y recoge los resultados por índice. Los ayudantes se crean para el encargo.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/delegate.ts#L146)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Decisión junto al trabajo solicitado](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/packages/ui/src/chat/ActionApprovalBlock.tsx#L176)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [El planificador reactiva ejecuciones pendientes sin ventana. Un objetivo abierto puede requerir otro disparador.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224)

#### Fortalezas

- Buena opción para supervisar trabajo gráfico desde varios dispositivos.

#### Carencias y Riesgos

- Continuar una meta tras cerrar una ejecución puede exigir una rutina específica.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.47.0](https://github.com/rerun-build/rerun/releases/tag/v0.47.0) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 110 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La bandeja móvil permite marcar pendientes como leídos con un gesto y se ajusta la presentación visual.
- **Impacto en la ficha:** Recalificación de 87.30 a 86.55 (-0.75). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.47.0` (2026-12-26) — https://github.com/rerun-build/rerun/releases/tag/v0.47.0
  - `v0.46.2` (2026-12-24) — https://github.com/rerun-build/rerun/releases/tag/v0.46.2
  - `v0.46.1` (2026-12-23) — https://github.com/rerun-build/rerun/releases/tag/v0.46.1
  - `v0.46.0` (2026-12-22) — https://github.com/rerun-build/rerun/releases/tag/v0.46.0
  - `v0.45.0` (2026-12-21) — https://github.com/rerun-build/rerun/releases/tag/v0.45.0
  - `v0.44.0` (2026-12-20) — https://github.com/rerun-build/rerun/releases/tag/v0.44.0
  - `v0.43.0` (2026-12-19) — https://github.com/rerun-build/rerun/releases/tag/v0.43.0
  - `v0.42.1` (2026-12-18) — https://github.com/rerun-build/rerun/releases/tag/v0.42.1
  - `v0.42.0` (2026-12-18) — https://github.com/rerun-build/rerun/releases/tag/v0.42.0
  - `v0.41.1` (2026-12-17) — https://github.com/rerun-build/rerun/releases/tag/v0.41.1

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/rerun-build/rerun) · consultado 2026-12-26
- [README de la revisión](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/rerun-build/rerun/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/rerun-build/rerun/commit/34a34594f6150be7b467acf690a69410d116c584) · consultado 2026-12-26
- [Publicación v0.47.0](https://github.com/rerun-build/rerun/releases/tag/v0.47.0) · consultado 2026-12-26
- [scheduler.ts · L224](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224) · consultado 2026-12-26
- [delegate.ts · L146](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/delegate.ts#L146) · consultado 2026-12-26
- [ActionApprovalBlock.tsx · L176](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/packages/ui/src/chat/ActionApprovalBlock.tsx#L176) · consultado 2026-12-26
- [control.ts · L137](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137) · consultado 2026-12-26
- [computer.ts · L170](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/computer.ts#L170) · consultado 2026-12-26
- [memories.ts · L32](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/db/repos/memories.ts#L32) · consultado 2026-12-26
- [Trustpilot](https://www.trustpilot.com/review/rerun.build) · consultado 2026-12-26
- [Reporte en GitHub #2893](https://github.com/rerun-build/rerun/issues/2893) · consultado 2026-12-26

---

### #03 · NousResearch/hermes-agent (Tier S · 86.30/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `nousresearch-hermes-agent`
- **Ranking:** #3 de 43
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** NousResearch
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/NousResearch/hermes-agent
- **Web oficial:** https://hermes-agent.nousresearch.com
- [Dossier de investigación](./research/nousresearch-hermes-agent/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Escritorio · Telegram · Slack · Discord · Web · CLI
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 276,445 estrellas · 63,481 forks · 59,187 issues abiertos · creado `2025-07-22` · último push `2026-12-26T22:26:27Z`
- **Topics GitHub:** ai, ai-agent, ai-agents, anthropic, chatgpt, claude, claude-code, codex, hermes, hermes-agent, llm, nous-research, openai
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Agente con memoria, herramientas, escritorio y trabajos programados.
- **Resumen:** Agente de código de Nous Research con bucle de autoaprendizaje: crea y mejora sus propias skills a partir de la experiencia y las persiste. Se usa como app de escritorio o CLI y apunta a desarrolladores y power users que quieren un agente que acumule conocimiento con el uso.
- **Perfil, rutinas y control:** Perfiles, recuerdos y habilidades reutilizables. Cron con entrega por canal. Modo configurable por responsable.

#### Revisión de código y uso

Código examinado en [canary.20261226T205946Z-v1.1.1 · 2b5aa1cc](https://github.com/NousResearch/hermes-agent/commit/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208) del 2026-12-26.
La nota anterior del 2026-12-10 fue **85.50**. La nueva es **86.30**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v1.1.1](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **89** | Puede cambiar de alternativa tras un fallo del servicio y ejecuta trabajos programados en procesos separados. [Código · L1755](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/agent/turn_recovery.py#L1755) |
| Bots y equipo | 90 | **83** | Permite crear, redirigir, detener y continuar subagentes. La profundidad y la configuración limitan la orquestación. [Código · L194](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/tools/delegate_task_tool.py#L194) |
| Interfaz | 83 | **78** | Permite cambiar el modo de aprobación desde el escritorio. La información visible depende también del canal de mensajería. [Código · L140](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/apps/desktop/src/app/shell/approval-mode-menu.tsx#L140) |
| Uso de PC | 86 | **86** | El controlador valida el objetivo antes de pulsar y admite coordenadas. Requiere tener el controlador instalado. [Código · L199](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/tools/computer_use/cua_backend_input.py#L199) |

#### Experiencias y reportes públicos

- [Reddit · 30 días de uso](https://www.reddit.com/r/hermesagent/comments/1tsxuqc). Un usuario cuenta que la caída de un conector externo interrumpió sus trabajos programados. Es un antecedente de dependencia operativa.
- [Reporte en GitHub #176956](https://github.com/NousResearch/hermes-agent/issues/176956) (2026-12-26, abierto al corte). Un informe técnico describe tarjetas de mensajería que recortan el motivo de una aprobación. No equivale a un fallo demostrado en todos los canales.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 91 | 15% | 13.65 |
| **Autonomía** | `autonomia` | 89 | 15% | 13.35 |
| **Uso de PC** | `computadora` | 86 | 15% | 12.90 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Bots y equipo** | `equipo` | 83 | 10% | 8.30 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 78 | 15% | 11.70 |
| **Grok Score Total** | `total` | **86.30** | **100%** | **Tier S** (+5.70 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El agente usa perfiles y puede crear ayudantes especializados.](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [El controlador valida el objetivo antes de pulsar y admite coordenadas. Requiere tener el controlador instalado.](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/tools/computer_use/cua_backend_input.py#L199)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Consulta a cada proveedor para informar de los recuerdos recuperados durante el turno.](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/agent/memory_manager.py#L437)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Cron con entrega por canal](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/cron/scheduler.py#L3661)
- ✅ **Apps reales** (`apps`, peso 14):
  - [El controlador valida el objetivo antes de pulsar y admite coordenadas. Requiere tener el controlador instalado.](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/tools/computer_use/cua_backend_input.py#L199)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Permite crear, redirigir, detener y continuar subagentes. La profundidad y la configuración limitan la orquestación.](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/tools/delegate_task_tool.py#L194)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Modo configurable por responsable](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/apps/desktop/src/app/shell/approval-mode-menu.tsx#L140)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Puede cambiar de alternativa tras un fallo del servicio y ejecuta trabajos programados en procesos separados.](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/agent/turn_recovery.py#L1755)

#### Fortalezas

- Fuerte en recuperación, automatización y memoria configurable.

#### Carencias y Riesgos

- Las capacidades de escritorio y las tareas con conectores requieren configuración y servicios disponibles.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [canary.20261226T205946Z-v1.1.1](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T205946Z-v1.1.1) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 49 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** El canal canary añade contexto sobre el hardware y el propósito de cada máquina, junto con cambios en la compactación de conversaciones.
- **Impacto en la ficha:** Recalificación de 85.50 a 86.30 (+0.80). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `canary.20261226T205946Z-v1.1.1` (2026-12-26) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T205946Z-v1.1.1
  - `canary.20261226T064437Z-v1.1.1` (2026-12-26) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T064437Z-v1.1.1
  - `canary.20261225T064627Z-v1.1.1` (2026-12-25) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261225T064627Z-v1.1.1
  - `canary.20261224T205128Z-v1.1.1` (2026-12-24) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261224T205128Z-v1.1.1
  - `v1.1.1` (2026-12-24) — https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1
  - `canary.20261224T064601Z-v1.1.0` (2026-12-24) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261224T064601Z-v1.1.0
  - `canary.20261223T203905Z-v1.1.0` (2026-12-23) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261223T203905Z-v1.1.0
  - `v1.1.0` (2026-12-23) — https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0
  - `canary.20261222T064612Z-v1.0.8` (2026-12-22) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261222T064612Z-v1.0.8
  - `canary.20261221T065238Z-v1.0.8` (2026-12-21) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261221T065238Z-v1.0.8

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/NousResearch/hermes-agent) · consultado 2026-12-26
- [README de la revisión](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/NousResearch/hermes-agent/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/NousResearch/hermes-agent/commit/03c5a0cdb689c5e3ef92aca6bb24964ca8ed01f9) · consultado 2026-12-26
- [Publicación canary.20261226T205946Z-v1.1.1](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261226T205946Z-v1.1.1) · consultado 2026-12-26
- [Última estable localizada](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1) · consultado 2026-12-26
- [turn_recovery.py · L1755](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/agent/turn_recovery.py#L1755) · consultado 2026-12-26
- [delegate_task_tool.py · L194](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/tools/delegate_task_tool.py#L194) · consultado 2026-12-26
- [approval-mode-menu.tsx · L140](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/apps/desktop/src/app/shell/approval-mode-menu.tsx#L140) · consultado 2026-12-26
- [cua_backend_input.py · L199](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/tools/computer_use/cua_backend_input.py#L199) · consultado 2026-12-26
- [scheduler.py · L3661](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/cron/scheduler.py#L3661) · consultado 2026-12-26
- [Reddit · 30 días de uso](https://www.reddit.com/r/hermesagent/comments/1tsxuqc) · consultado 2026-12-26
- [Reporte en GitHub #176956](https://github.com/NousResearch/hermes-agent/issues/176956) · consultado 2026-12-26
- [memory_manager.py · L437](https://github.com/NousResearch/hermes-agent/blob/2b5aa1cc6f53fb1422c080a5df6e24e5a81ad208/agent/memory_manager.py#L437) · consultado 2026-12-26

---

### #04 · milind-soni/OpenMausBot (Tier S · 85.95/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `milind-soni-openmausbot`
- **Ranking:** #4 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** milind-soni
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/milind-soni/OpenMausBot
- **Web oficial:** https://www.mausbot.com/
- [Dossier de investigación](./research/milind-soni-openmausbot/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · WhatsApp · Telegram · Slack
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 33,372 estrellas · 4,825 forks · 471 issues abiertos · creado `2026-08-11` · último push `2026-12-26T20:29:42Z`
- **Topics GitHub:** ai-agents, claude-code, codex, computer-use, docker, electron, grok, grok-bot, grok-bot-alternative, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Bots con equipos propios y perfiles de navegador separados.
- **Resumen:** Alternativa open source a Grok Bot: un equipo de bots con nombre en una app de chat, cada uno con personalidad, modelo, computadora virtual y apps conectadas, ejecutando Claude o Codex por debajo; para quien quiere su propio equipo de agentes self-hosted.
- **Perfil, rutinas y control:** Bots con perfiles y memoria de equipo. Espera de cuota y reintento selectivo. Acciones que requieren permiso explícito.

#### Revisión de código y uso

Código examinado en [v0.1.221 · b218b09c](https://github.com/milind-soni/OpenMausBot/commit/b218b09c8f87b1c7e8222853cc6ece6afaf73777) del 2026-12-26.
La nota anterior del 2026-12-10 fue **85.15**. La nueva es **85.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **84** | Clasifica los fallos de rutina y puede esperar al reinicio de la cuota antes de volver a encolar el trabajo. [Código · L271](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/routine-recovery.ts#L271) |
| Bots y equipo | 90 | **85** | El tablero diferencia asignación, devolución y revisión. Una cadena de encargos anidados aún puede quedar pendiente. [Código · L49](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/board/handoff.ts#L49) |
| Interfaz | 77 | **84** | Las tarjetas muestran el estado de la espera y permiten deshacer decisiones en los casos contemplados. [Código · L192](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/src/components/ApprovalCard.tsx#L192) |
| Uso de PC | 85 | **88** | Comprueba la conexión y las herramientas del controlador local. El perfil independiente de navegador reduce cruces con la sesión personal. [Código · L54](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/local-computer.ts#L54) |

#### Experiencias y reportes públicos

- [Reddit](https://www.reddit.com/r/GrokBot/comments/1xqs54p/openmausbot_cautiously_optimistic/). Un usuario puso en marcha rutinas de correo con un webhook y encontró la respuesta más lenta que en Grok Bot.
- [Reporte en GitHub #10901](https://github.com/milind-soni/OpenMausBot/issues/10901) (2026-12-26, abierto al corte). Un reporte describe una tarea hija que espera reanudación después de que la raíz ya haya terminado.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 89 | 15% | 13.35 |
| **Autonomía** | `autonomia` | 84 | 15% | 12.60 |
| **Uso de PC** | `computadora` | 88 | 15% | 13.20 |
| **Memoria** | `memoria` | 83 | 10% | 8.30 |
| **Rutinas** | `rutinas` | 88 | 10% | 8.80 |
| **Bots y equipo** | `equipo` | 85 | 10% | 8.50 |
| **Control y permisos** | `confianza` | 86 | 10% | 8.60 |
| **Interfaz** | `producto` | 84 | 15% | 12.60 |
| **Grok Score Total** | `total` | **85.95** | **100%** | **Tier S** (+6.05 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los bots se organizan por perfil y equipo.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Comprueba la conexión y las herramientas del controlador local. El perfil independiente de navegador reduce cruces con la sesión personal.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/local-computer.ts#L54)
- ✅ **Memoria** (`memoria`, peso 10):
  - [La búsqueda distingue la memoria compartida del equipo y los recuerdos individuales.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/team-memory.ts#L384)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Espera de cuota y reintento selectivo](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/routine-recovery.ts#L271)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Comprueba la conexión y las herramientas del controlador local. El perfil independiente de navegador reduce cruces con la sesión personal.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/local-computer.ts#L54)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [El tablero diferencia asignación, devolución y revisión. Una cadena de encargos anidados aún puede quedar pendiente.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/board/handoff.ts#L49)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Acciones que requieren permiso explícito](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/src/components/ApprovalCard.tsx#L192)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Clasifica los fallos de rutina y puede esperar al reinicio de la cuota antes de volver a encolar el trabajo.](https://github.com/milind-soni/OpenMausBot/blob/b218b09c8f87b1c7e8222853cc6ece6afaf73777/server/routine-recovery.ts#L271)

#### Fortalezas

- Destaca para rutinas conectadas al correo y al escritorio.

#### Carencias y Riesgos

- Antes de dejar cadenas largas sin supervisión conviene comprobar la devolución de cada encargo.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.221](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.221) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 117 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Permite elegir Brave y usar un perfil propio para los bots sin alterar el perfil de Chrome.
- **Impacto en la ficha:** Recalificación de 85.15 a 85.95 (+0.80). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.1.221` (2026-12-26) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.221
  - `v0.1.220` (2026-12-26) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.220
  - `v0.1.219` (2026-12-26) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.219
  - `v0.1.218` (2026-12-25) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.218
  - `v0.1.217` (2026-12-25) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.217
  - `v0.1.216` (2026-12-24) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.216
  - `v0.1.215` (2026-12-23) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.215
  - `v0.1.213` (2026-12-20) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.213
  - `v0.1.212` (2026-12-19) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.212
  - `v0.1.211` (2026-12-18) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.211

#### Fuentes de código, documentación y experiencias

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

### #05 · agentes-chat/agentes-chat (Tier S · 85.45/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `agentes-chat`
- **Ranking:** #5 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** agentes-chat
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/agentes-chat/agentes-chat
- **Web oficial:** https://agentes.chat
- [Dossier de investigación](./research/agentes-chat/dossier.md)
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · Email · Slack · Web
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,472 estrellas · 545 forks · 613 issues abiertos · creado `2026-11-09` · último push `2026-12-26T22:28:00Z`
- **Topics GitHub:** agentic-ai, ai-agents, browser-automation, chat, claude, claude-code, codex, collaboration, computer-use, docker-compose, gemini, grok, grok-bot-alternative, human-in-the-loop, llm, mcp, multi-agent, openai, self-hosted, team-chat
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Canales de equipo para personas y agentes.
- **Resumen:** Alternativa open source a Slack donde personas y agentes comparten canales y DMs: cada agente tiene rol, presupuesto, computadora, navegador, memoria, rutinas, MCP y aprobaciones; web, escritorio y móvil.
- **Perfil, rutinas y control:** Agentes por canal con presupuesto y memoria. Cola de trabajos y cron. Decisiones auditadas por actor.

#### Revisión de código y uso

Código examinado en [desktop-v0.9.28 · 6683d2ed](https://github.com/agentes-chat/agentes-chat/commit/6683d2edeaff43e92d7dca313615656b351891f6) del 2026-12-26.
La nota anterior del 2026-12-10 fue **86.90**. La nueva es **85.45**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 82 | **85** | Intenta reanudar ejecuciones fallidas y comunica los cambios al canal. El servidor debe seguir disponible. [Código · L341](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/recovery.ts#L341) |
| Bots y equipo | 92 | **89** | Selecciona compañeros según el solicitante y los participantes previos. Es útil para decidir quién retoma un hilo. [Código · L459](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459) |
| Interfaz | 80 | **86** | La vista de aprobación permite inspeccionar el trabajo anterior y posterior a una solicitud. [Código · L952](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/web/src/pages/ApprovalsPage.tsx#L952) |
| Uso de PC | 88 | **81** | Serializa operaciones por sesión del navegador y permite ejecutar acciones sobre la página. También hay comandos de terminal. [Código · L5645](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645) |

#### Experiencias y reportes públicos

- [Migración de Tarcísio](https://tarcisiopgs.dev/en/blog/from-openbot-to-agentes-chat-the-migration-step-by-step). Quien migró desde OpenBot explica que cerrar la aplicación también detenía el servidor integrado. Para operar continuamente lo alojó por separado.
- [Reporte en GitHub #3311](https://github.com/agentes-chat/agentes-chat/issues/3311) (2026-12-23, abierto al corte). El reporte de avisos ausentes en Mac sigue abierto, pero el equipo confirma la corrección en 0.9.28.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 87 | 15% | 13.05 |
| **Autonomía** | `autonomia` | 85 | 15% | 12.75 |
| **Uso de PC** | `computadora` | 81 | 15% | 12.15 |
| **Memoria** | `memoria` | 83 | 10% | 8.30 |
| **Rutinas** | `rutinas` | 85 | 10% | 8.50 |
| **Bots y equipo** | `equipo` | 89 | 10% | 8.90 |
| **Control y permisos** | `confianza` | 89 | 10% | 8.90 |
| **Interfaz** | `producto` | 86 | 15% | 12.90 |
| **Grok Score Total** | `total` | **85.45** | **100%** | **Tier S** (+6.55 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El asistente se configura mediante perfiles y puede invocar subagentes.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Serializa operaciones por sesión del navegador y permite ejecutar acciones sobre la página. También hay comandos de terminal.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Restringe el acceso al informe de memoria al responsable o al revisor autorizado.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/src/routes/app/memory.ts#L676)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Cola de trabajos y cron](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Serializa operaciones por sesión del navegador y permite ejecutar acciones sobre la página. También hay comandos de terminal.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Selecciona compañeros según el solicitante y los participantes previos. Es útil para decidir quién retoma un hilo.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Decisiones auditadas por actor](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/web/src/pages/ApprovalsPage.tsx#L952)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Intenta reanudar ejecuciones fallidas y comunica los cambios al canal. El servidor debe seguir disponible.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/recovery.ts#L341)

#### Fortalezas

- Especialmente útil para decisiones compartidas con rastro de auditoría.

#### Carencias y Riesgos

- La edición con servidor integrado depende de que la aplicación siga en marcha.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [desktop-v0.9.28](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.28) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 90 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** El cliente de escritorio corrige las notificaciones en macOS y la recepción de llamadas con la ventana cerrada.
- **Impacto en la ficha:** Recalificación de 86.90 a 85.45 (-1.45). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `desktop-v0.9.28` (2026-12-26) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.28
  - `v0.1.39` (2026-12-26) — https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.39
  - `v0.1.38` (2026-12-25) — https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.38
  - `speech-helper-v0.1.1` (2026-12-25) — https://github.com/agentes-chat/agentes-chat/releases/tag/speech-helper-v0.1.1
  - `desktop-v0.9.27` (2026-12-25) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.27
  - `v0.1.37` (2026-12-25) — https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.37
  - `desktop-v0.9.26` (2026-12-24) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.26
  - `v0.1.36` (2026-12-24) — https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.36
  - `v0.1.35` (2026-12-24) — https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.35
  - `desktop-v0.9.24` (2026-12-24) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.24

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/agentes-chat/agentes-chat) · consultado 2026-12-26
- [README de la revisión](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/agentes-chat/agentes-chat/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/agentes-chat/agentes-chat/commit/bea97560194d1c875ca6aaac8c430fde219836fd) · consultado 2026-12-26
- [Publicación desktop-v0.9.28](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.28) · consultado 2026-12-26
- [recovery.ts · L341](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/recovery.ts#L341) · consultado 2026-12-26
- [team.ts · L459](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459) · consultado 2026-12-26
- [ApprovalsPage.tsx · L952](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/web/src/pages/ApprovalsPage.tsx#L952) · consultado 2026-12-26
- [browser.ts · L5645](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645) · consultado 2026-12-26
- [approvals.ts · L1239](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/approvals.ts#L1239) · consultado 2026-12-26
- [delegated-tools.ts · L807](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/delegated-tools.ts#L807) · consultado 2026-12-26
- [Migración de Tarcísio](https://tarcisiopgs.dev/en/blog/from-openbot-to-agentes-chat-the-migration-step-by-step) · consultado 2026-12-26
- [Reporte en GitHub #3311](https://github.com/agentes-chat/agentes-chat/issues/3311) · consultado 2026-12-26
- [memory.ts · L676](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/src/routes/app/memory.ts#L676) · consultado 2026-12-26

---

### #06 · CoWork-OS/CoWork-OS (Tier S · 84.60/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `cowork-os-cowork-os`
- **Ranking:** #6 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** CoWork-OS
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/CoWork-OS/CoWork-OS
- **Web oficial:** https://github.com/CoWork-OS/CoWork-OS
- [Dossier de investigación](./research/cowork-os-cowork-os/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Escritorio · Telegram · Slack · WhatsApp · Discord
- **Modelos compatibles:** OpenAI, Anthropic, Gemini, OpenRouter y Ollama
- **Estadísticas GitHub:** 588 estrellas · 131 forks · 21 issues abiertos · creado `2026-01-24` · último push `2026-12-26T22:24:13Z`
- **Topics GitHub:** ai-assistants, ai-automation, claude, desktop-app, discord-bot, electron, gemini, guardrails, llm, local-first, macos, mcp, model-context-protocol, openai, personal-ai, security, self-hosted, slack-bot, telegram, whatsapp-bot
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Agentes de escritorio con navegador visible y rutinas
- **Resumen:** Agente para documentos, correo, archivos, navegador y tareas recurrentes. Su interfaz muestra actividad en curso, fuentes, archivos y aprobación de acciones. Puede crear bots con su propio modelo, calendario y memoria.
- **Perfil, rutinas y control:** Bots con modelo y espacio de trabajo. Planificación y reanudación de pasos. Concesión por aplicación y nivel de acceso.

#### Revisión de código y uso

Código examinado en [v0.5.66 · 05306889](https://github.com/CoWork-OS/CoWork-OS/commit/0530688913056209b97e614921f814d71f317678) del 2026-12-23.
La nota anterior del 2026-12-10 fue **85.15**. La nueva es **84.60**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 84 | **85** | Recupera el estado guardado y puede repetir la verificación de un paso. Descarta datos de otra ejecución. [Código · L156](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/run-recovery.ts#L156) |
| Bots y equipo | 78 | **78** | Distingue resultados delegados completados, en cola y fallidos. La agregación por sí sola no resuelve el bloqueo de un compañero. [Código · L24](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/delegated-outcome.ts#L24) |
| Interfaz | 80 | **83** | El diálogo deja inspeccionar el permiso por aplicación y distinguir entre mirar y controlar. [Código · L67](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/renderer/components/ComputerUseApprovalDialog.tsx#L67) |
| Uso de PC | 86 | **91** | Rechaza una captura obsoleta y exige observar otra vez antes de actuar. Puede dirigir una ventana concreta. [Código · L894](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/computer-use-tools.ts#L894) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #1350](https://github.com/CoWork-OS/CoWork-OS/issues/1350) (2026-12-26, abierto al corte). Se reportó un error al usar nombres de herramientas con caracteres chinos sobre HTTP. El caso afecta a ese transporte.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 87 | 15% | 13.05 |
| **Autonomía** | `autonomia` | 85 | 15% | 12.75 |
| **Uso de PC** | `computadora` | 91 | 15% | 13.65 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 82 | 10% | 8.20 |
| **Bots y equipo** | `equipo` | 78 | 10% | 7.80 |
| **Control y permisos** | `confianza` | 87 | 10% | 8.70 |
| **Interfaz** | `producto` | 83 | 15% | 12.45 |
| **Grok Score Total** | `total` | **84.60** | **100%** | **Tier S** (+7.40 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Se pueden crear bots con modelo y espacio de trabajo propios.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Rechaza una captura obsoleta y exige observar otra vez antes de actuar. Puede dirigir una ventana concreta.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/computer-use-tools.ts#L894)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Al recuperar recuerdos, comprueba si tiene acceso a la ruta del espacio de trabajo.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/memory-tools.ts#L488)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Planificación y reanudación de pasos](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Rechaza una captura obsoleta y exige observar otra vez antes de actuar. Puede dirigir una ventana concreta.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/tools/computer-use-tools.ts#L894)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Distingue resultados delegados completados, en cola y fallidos. La agregación por sí sola no resuelve el bloqueo de un compañero.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/delegated-outcome.ts#L24)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Concesión por aplicación y nivel de acceso](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/renderer/components/ComputerUseApprovalDialog.tsx#L67)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Recupera el estado guardado y puede repetir la verificación de un paso. Descarta datos de otra ejecución.](https://github.com/CoWork-OS/CoWork-OS/blob/0530688913056209b97e614921f814d71f317678/src/electron/agent/runtime/run-recovery.ts#L156)

#### Fortalezas

- Destaca al trabajar con ventanas bajo supervisión.

#### Carencias y Riesgos

- Algunas integraciones todavía pueden interrumpirse antes de llegar a la herramienta.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.5.66](https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.66) · **Fecha:** 2026-12-23 (hace 3 días)
- **Estado:** activo · **Releases en 90 días:** 7 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La opción de línea de comandos para quitar el límite de pasos permite prolongar un plan. También exige vigilar tiempo y coste.
- **Impacto en la ficha:** Recalificación de 85.15 a 84.60 (-0.55). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.5.66` (2026-12-23) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.66
  - `v0.5.65` (2026-12-23) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.65
  - `v0.5.64` (2026-12-05) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.64
  - `v0.5.63` (2026-11-16) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.63
  - `v0.5.62` (2026-10-31) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.62
  - `v0.5.61` (2026-10-18) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.61
  - `v0.5.60` (2026-10-08) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.60
  - `v0.5.54` (2026-09-20) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.54
  - `v0.5.52` (2026-08-27) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.52
  - `v0.5.51` (2026-08-17) — https://github.com/CoWork-OS/CoWork-OS/releases/tag/v0.5.51

#### Fuentes de código, documentación y experiencias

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

### #07 · leepokai/Codync (Tier S · 83.85/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `leepokai-codync`
- **Ranking:** #7 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** leepokai
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/leepokai/Codync
- **Web oficial:** https://www.codync.dev
- [Dossier de investigación](./research/leepokai-codync/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · Voz · Móvil
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,817 estrellas · 312 forks · 237 issues abiertos · creado `2026-03-18` · último push `2026-12-26T22:17:35Z`
- **Topics GitHub:** acp, agent-client-protocol, ai-agents, ai-assistant, claude, claude-code, codex, coding-agents, cursor, gemini, gemini-cli, grok-bot-alternative, ios, iphone, linux, macos, mcp, open-source, rust, self-hosted
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Tus agentes CLI, convertidos en bots.
- **Resumen:** Convierte más de 40 agentes CLI (Claude Code, Codex, Gemini, Hermes, OpenCode…) en bots persistentes con memoria, rutinas, trabajo en segundo plano, aprobaciones, pantalla remota, Codync Cloud y apps nativas para macOS, Windows, Linux, iOS y Android.
- **Perfil, rutinas y control:** Bots con motor propio y memoria configurable. Rutinas con próximo intento guardado. Permiso explícito de pantalla.

#### Revisión de código y uso

Código examinado en [v2.64.3 · 34daa9c4](https://github.com/leepokai/Codync/commit/34daa9c40752b839b3aaf1b5d930c03b557e457e) del 2026-12-18.
La nota anterior del 2026-12-10 fue **85.50**. La nueva es **83.85**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 81 | **83** | Conserva el próximo reintento de una rutina fallida. Hace falta que el equipo anfitrión vuelva a estar disponible. [Código · L54](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/routines/retry.rs#L54) |
| Bots y equipo | 90 | **82** | Registra la entrega entre hilos y devuelve un error al fallar el envío. Quedan dudas sobre las menciones en grupos. [Código · L87](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/chat/handoff.rs#L87) |
| Interfaz | 80 | **85** | El cliente iOS agrupa ejecuciones de rutina dentro del chat y permite atender solicitudes sin cambiar de dispositivo. [Código · L471](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/apps/ios/Kit/Sources/CodyncUI/Chat/ChatView.swift#L471) |
| Uso de PC | 87 | **86** | Verifica el acceso del bot antes de entregar la pantalla al controlador. Requiere activar el control remoto en el equipo. [Código · L142](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/screen/computer.rs#L142) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #1645](https://github.com/leepokai/Codync/issues/1645) (2026-12-25, abierto al corte). En Ubuntu con 2.64.3 se notificaron traspasos perdidos al mencionar a un compañero en grupo.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 83 | 15% | 12.45 |
| **Uso de PC** | `computadora` | 86 | 15% | 12.90 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Bots y equipo** | `equipo` | 82 | 10% | 8.20 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 85 | 15% | 12.75 |
| **Grok Score Total** | `total` | **83.85** | **100%** | **Tier S** (+8.15 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los bots con nombre se asocian a un motor de ejecución.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Verifica el acceso del bot antes de entregar la pantalla al controlador. Requiere activar el control remoto en el equipo.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/screen/computer.rs#L142)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Bots con motor propio y memoria configurable](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/agent/own_memory.rs#L37)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Rutinas con próximo intento guardado](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Verifica el acceso del bot antes de entregar la pantalla al controlador. Requiere activar el control remoto en el equipo.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/screen/computer.rs#L142)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Registra la entrega entre hilos y devuelve un error al fallar el envío. Quedan dudas sobre las menciones en grupos.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/chat/handoff.rs#L87)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Permiso explícito de pantalla](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/README.md)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Conserva el próximo reintento de una rutina fallida. Hace falta que el equipo anfitrión vuelva a estar disponible.](https://github.com/leepokai/Codync/blob/34daa9c40752b839b3aaf1b5d930c03b557e457e/host/src/routines/retry.rs#L54)

#### Fortalezas

- Adecuado para dirigir agentes de terminal desde el móvil.

#### Carencias y Riesgos

- El alcance de la memoria y del control cambia con el motor y el anfitrión.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.64.3](https://github.com/leepokai/Codync/releases/tag/v2.64.3) · **Fecha:** 2026-12-18 (hace 8 días)
- **Estado:** reciente · **Releases en 90 días:** 130 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Un hilo puede consultar otro bot del mismo ordenador y conservar la espera aunque se reinicie el anfitrión.
- **Impacto en la ficha:** Recalificación de 85.50 a 83.85 (-1.65). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v2.64.3` (2026-12-18) — https://github.com/leepokai/Codync/releases/tag/v2.64.3
  - `v2.64.0` (2026-12-16) — https://github.com/leepokai/Codync/releases/tag/v2.64.0
  - `v2.63.0` (2026-12-15) — https://github.com/leepokai/Codync/releases/tag/v2.63.0
  - `v2.60.0` (2026-12-10) — https://github.com/leepokai/Codync/releases/tag/v2.60.0
  - `v2.59.1` (2026-12-09) — https://github.com/leepokai/Codync/releases/tag/v2.59.1
  - `v2.58.3` (2026-12-07) — https://github.com/leepokai/Codync/releases/tag/v2.58.3
  - `v2.58.2` (2026-12-06) — https://github.com/leepokai/Codync/releases/tag/v2.58.2
  - `v2.57.2` (2026-12-03) — https://github.com/leepokai/Codync/releases/tag/v2.57.2
  - `v2.56.0` (2026-12-01) — https://github.com/leepokai/Codync/releases/tag/v2.56.0
  - `v2.55.0` (2026-11-30) — https://github.com/leepokai/Codync/releases/tag/v2.55.0

#### Fuentes de código, documentación y experiencias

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

### #08 · openbot-hub/openbot (Tier S · 83.60/100 · ADN 100/100)

> **⚠️ AVISO NEGATIVO — LICENCIA Y USO COMERCIAL (Source-available · PolyForm-Noncommercial-1.0.0):** El repositorio publica el código bajo PolyForm Noncommercial 1.0.0. El proyecto exige una licencia separada para uso comercial. La nota de control y permisos incluye esta restricción.

#### Metadatos clave

- **Slug:** `nightly-labs-openbot`
- **Ranking:** #8 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** openbot-hub
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/openbot-hub/openbot
- **Web oficial:** https://openbot.run/
- [Dossier de investigación](./research/nightly-labs-openbot/dossier.md)
- **Licencia:** `PolyForm-Noncommercial-1.0.0` (**Tipo:** Source-available)
- **Modelo de precio:** `freemium` · **Uso / Precio:** Sin coste para uso no comercial
- **Detalle de uso (personal vs. business / costos):** Según el proyecto, el uso comercial requiere una licencia aparte. Los modelos y el alojamiento pueden tener costes adicionales.
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · Web · Móvil
- **Modelos compatibles:** Codex, Claude Code, Grok CLI, Gemini, OpenCode, Cursor, Cline, Kimi, Devin, Copilot, Mistral, Hermes, Ollama/LM Studio, ACP
- **Estadísticas GitHub:** 19,606 estrellas · 1,957 forks · 8,753 issues abiertos · creado `2026-08-12` · último push `2026-12-26T22:29:44Z`
- **Topics GitHub:** ai-agents, bun, codex, electron, local-first, macos, solidjs, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **80/100**

#### Descripción y evaluación

- **Tagline:** Equipos de bots con escritorio y rutinas en local o en servidor.
- **Resumen:** Espacio multiagente con escritorio, móvil, navegador integrado, rutinas, memoria y control de equipos conectados. Puede funcionar en una máquina local o en un servidor.
- **Perfil, rutinas y control:** Memoria por agente con presupuesto de contexto. Política de ejecuciones omitidas. Controles del plan y de creación de medios.

#### Revisión de código y uso

Código examinado en [v0.96.7 · d762e930](https://github.com/openbot-hub/openbot/commit/d762e9302829710f423bdddc946d9e0f708d395d) del 2026-12-26.
La nota anterior del 2026-12-10 fue **79.30**. La nueva es **83.60**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 81 | **82** | La política de ejecuciones omitidas permite recuperar una sola vez o saltar intervalos al despertar el equipo. [Código · L638](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/routine-scheduler.ts#L638) |
| Bots y equipo | 90 | **82** | Comprueba qué agentes permite el servidor antes de enviarles mensajes delegados. [Código · L55](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/mcp-delegation.ts#L55) |
| Interfaz | 69 | **83** | La tarjeta de medios estima los créditos y conserva preferencias. El control móvil depende de la conexión al servidor. [Código · L99](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/packages/ui/src/features/conversation/MediaApprovalCard.tsx#L99) |
| Uso de PC | 87 | **88** | El cliente abre una sesión de escritorio, gestiona capturas y devuelve la negativa del controlador cuando no puede actuar. [Código · L265](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/main/client-computer-use.ts#L265) |

#### Experiencias y reportes públicos

- [Reddit](https://www.reddit.com/r/OpenBot_/comments/1ymtc9g/how_are_you_guys_actually_using_openbot_finding/). En un hilo sobre automatización aparecen tanto valoraciones positivas de la elección de modelos como negativas por acciones que el agente rehusó realizar.
- [Colaborador en GitHub #42058](https://github.com/openbot-hub/openbot/issues/42058) (2026-12-26, cerrado al corte). Un contribuidor notificó avances de horario durante el despertar parcial de macOS en 0.96.7. El caso quedó cerrado el día del corte.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 87 | 15% | 13.05 |
| **Autonomía** | `autonomia` | 82 | 15% | 12.30 |
| **Uso de PC** | `computadora` | 88 | 15% | 13.20 |
| **Memoria** | `memoria` | 85 | 10% | 8.50 |
| **Rutinas** | `rutinas` | 83 | 10% | 8.30 |
| **Bots y equipo** | `equipo` | 82 | 10% | 8.20 |
| **Control y permisos** | `confianza` | 76 | 10% | 7.60 |
| **Interfaz** | `producto` | 83 | 15% | 12.45 |
| **Grok Score Total** | `total` | **83.60** | **100%** | **Tier S** (+8.40 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los agentes del espacio se identifican por separado al delegar.](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [El cliente abre una sesión de escritorio, gestiona capturas y devuelve la negativa del controlador cuando no puede actuar.](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/main/client-computer-use.ts#L265)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Memoria por agente con presupuesto de contexto](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/agent-memories.ts#L399)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Política de ejecuciones omitidas](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/routine-scheduler.ts#L638)
- ✅ **Apps reales** (`apps`, peso 14):
  - [El cliente abre una sesión de escritorio, gestiona capturas y devuelve la negativa del controlador cuando no puede actuar.](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/main/client-computer-use.ts#L265)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Comprueba qué agentes permite el servidor antes de enviarles mensajes delegados.](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/mcp-delegation.ts#L55)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Controles del plan y de creación de medios](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/packages/ui/src/features/conversation/MediaApprovalCard.tsx#L99)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [La política de ejecuciones omitidas permite recuperar una sola vez o saltar intervalos al despertar el equipo.](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/routine-scheduler.ts#L638)

#### Fortalezas

- Integra control de PC y rutinas con varios modelos en un mismo espacio.

#### Carencias y Riesgos

- La licencia restringe el uso comercial. Conviene revisar también la política de suspensión de la máquina.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.96.7](https://github.com/openbot-hub/openbot/releases/tag/v0.96.7) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 124 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Aclara los números de WhatsApp sin cuenta y evita insistir con una cuenta de respaldo sin cuota. El repositorio pasó a openbot-hub.
- **Impacto en la ficha:** Recalificación de 79.30 a 83.60 (+4.30). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.96.7` (2026-12-26) — https://github.com/openbot-hub/openbot/releases/tag/v0.96.7
  - `v0.96.6` (2026-12-26) — https://github.com/openbot-hub/openbot/releases/tag/v0.96.6
  - `remote-desktop-runtime-ab016f9c475435544eeceab738c7790f0cfd3e0a1ed1b1a30ed9904f13dc4bba` (2026-12-26) _(pre-release)_ — https://github.com/openbot-hub/openbot/releases/tag/remote-desktop-runtime-ab016f9c475435544eeceab738c7790f0cfd3e0a1ed1b1a30ed9904f13dc4bba
  - `remote-desktop-runtime-2a987ce6c66667e4730f6a897df58df9c615883653f1e4cd8cc83297bb557d15` (2026-12-26) _(pre-release)_ — https://github.com/openbot-hub/openbot/releases/tag/remote-desktop-runtime-2a987ce6c66667e4730f6a897df58df9c615883653f1e4cd8cc83297bb557d15
  - `v0.96.5` (2026-12-25) — https://github.com/openbot-hub/openbot/releases/tag/v0.96.5
  - `v0.96.4` (2026-12-25) — https://github.com/openbot-hub/openbot/releases/tag/v0.96.4
  - `v0.96.3` (2026-12-25) — https://github.com/openbot-hub/openbot/releases/tag/v0.96.3
  - `remote-desktop-runtime-da136638e4388628272c34443a97c6aef7551a1a3e9d9444b024e7e0f9543411` (2026-12-24) _(pre-release)_ — https://github.com/openbot-hub/openbot/releases/tag/remote-desktop-runtime-da136638e4388628272c34443a97c6aef7551a1a3e9d9444b024e7e0f9543411
  - `v0.96.2` (2026-12-24) — https://github.com/openbot-hub/openbot/releases/tag/v0.96.2
  - `android-v1.4.19` (2026-12-24) _(pre-release)_ — https://github.com/openbot-hub/openbot/releases/tag/android-v1.4.19

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/openbot-hub/openbot) · consultado 2026-12-26
- [README de la revisión](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/openbot-hub/openbot/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/openbot-hub/openbot/commit/d4cc3ac074c498d1d41d8014583cf03f45312b3e) · consultado 2026-12-26
- [Publicación v0.96.7](https://github.com/openbot-hub/openbot/releases/tag/v0.96.7) · consultado 2026-12-26
- [routine-scheduler.ts · L638](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/routine-scheduler.ts#L638) · consultado 2026-12-26
- [mcp-delegation.ts · L55](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/mcp-delegation.ts#L55) · consultado 2026-12-26
- [MediaApprovalCard.tsx · L99](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/packages/ui/src/features/conversation/MediaApprovalCard.tsx#L99) · consultado 2026-12-26
- [client-computer-use.ts · L265](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/main/client-computer-use.ts#L265) · consultado 2026-12-26
- [agent-memories.ts · L399](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/agent-memories.ts#L399) · consultado 2026-12-26
- [plan-approval.ts · L14](https://github.com/openbot-hub/openbot/blob/d762e9302829710f423bdddc946d9e0f708d395d/src/backend/agent/plan-approval.ts#L14) · consultado 2026-12-26
- [Reddit](https://www.reddit.com/r/OpenBot_/comments/1ymtc9g/how_are_you_guys_actually_using_openbot_finding/) · consultado 2026-12-26
- [Colaborador en GitHub #42058](https://github.com/openbot-hub/openbot/issues/42058) · consultado 2026-12-26

---

### #09 · alexsergivan/kwant (Tier S · 83.40/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `alexsergivan-kwant`
- **Ranking:** #9 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** alexsergivan
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/alexsergivan/kwant
- **Web oficial:** https://github.com/alexsergivan/kwant
- [Dossier de investigación](./research/alexsergivan-kwant/dossier.md)
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Linux · Windows · Web · iOS · Android
- **Canales:** Chat web · Escritorio · Web móvil
- **Modelos compatibles:** Claude, Codex, Grok CLI y APIs compatibles
- **Estadísticas GitHub:** 746 estrellas · 90 forks · 152 issues abiertos · creado `2026-10-22` · último push `2026-12-26T22:29:05Z`
- **Topics GitHub:** ai-agents, ai-assistant, ai-bot, automation, bmad, bmad-method, bots-team, claude-duet, grok, grok-bot, grok-bot-alternative, harness, local-llm, multi-agent, openai-dots, openclaw-alternative, personal-agent, rust, self-hosted, selfhosted-ai
- **Revisión editorial:** fecha `2026-12-26` · confianza **70/100**

#### Descripción y evaluación

- **Tagline:** Bots con espacios, traspasos y aprobaciones
- **Resumen:** Equipo de bots con roles, voz, modelo y reglas por espacio. Funciona con sesiones de Claude, Codex y Grok vía CLI o claves API. Un líder distribuye encargos y una bandeja reúne decisiones, resultados y fallos.
- **Perfil, rutinas y control:** Roles por espacio y limpieza de recuerdos por bot. Recuperación de horarios perdidos. Permisos de terminal por equipo.

#### Revisión de código y uso

Código examinado en [mac-v0.12.42 · d766bf69](https://github.com/alexsergivan/kwant/commit/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7) del 2026-12-26.
La nota anterior del 2026-12-10 fue **86.05**. La nueva es **83.40**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 87 | **86** | Distingue entre recuperar una ejecución tardía y saltarla. Reduce repeticiones tras una desconexión. [Código · L1496](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/scheduler.rs#L1496) |
| Bots y equipo | 91 | **90** | Comprueba si el especialista está permitido antes de delegar y contempla una alternativa si falla. [Código · L373](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/delegation.rs#L373) |
| Interfaz | 76 | **78** | El aviso de autorización informa si el bot retoma el encargo en otro turno. La instalación de escritorio todavía añade fricción. [Código · L98](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/frontend/src/approvals.ts#L98) |
| Uso de PC | 86 | **76** | Ofrece ejecución local o en máquina virtual y controla la concesión de terminal. La interacción gráfica revisada se concentra en el navegador. [Código · L287](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/computer.rs#L287) |

#### Experiencias y reportes públicos

- [DEV · caso publicado](https://dev.to/ale_ukr/i-hit-grok-bots-usage-wall-two-mornings-in-a-row-so-i-moved-the-routine-onto-a-self-hosted-team-52jg). La rutina descrita prepara borradores y separa al autor del verificador. La publicación promociona el proyecto, por lo que solo aporta contexto.
- [Colaborador en GitHub #1622](https://github.com/alexsergivan/kwant/issues/1622) (2026-12-04, cerrado al corte). Un contribuidor documentó el coste inicial de las herramientas del equipo. El proyecto indica que redujo ese consumo desde 0.12.9.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 84 | 15% | 12.60 |
| **Autonomía** | `autonomia` | 86 | 15% | 12.90 |
| **Uso de PC** | `computadora` | 76 | 15% | 11.40 |
| **Memoria** | `memoria` | 82 | 10% | 8.20 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Bots y equipo** | `equipo` | 90 | 10% | 9.00 |
| **Control y permisos** | `confianza` | 86 | 10% | 8.60 |
| **Interfaz** | `producto` | 78 | 15% | 11.70 |
| **Grok Score Total** | `total` | **83.40** | **100%** | **Tier S** (+8.60 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los bots tienen funciones y espacios asignados.](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Ofrece ejecución local o en máquina virtual y controla la concesión de terminal. La interacción gráfica revisada se concentra en el navegador.](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/computer.rs#L287)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Roles por espacio y limpieza de recuerdos por bot](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/memory_tidy.rs#L210)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Recuperación de horarios perdidos](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/scheduler.rs#L1496)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Ofrece ejecución local o en máquina virtual y controla la concesión de terminal. La interacción gráfica revisada se concentra en el navegador.](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/computer.rs#L287)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Comprueba si el especialista está permitido antes de delegar y contempla una alternativa si falla.](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/delegation.rs#L373)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Permisos de terminal por equipo](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/frontend/src/approvals.ts#L98)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Distingue entre recuperar una ejecución tardía y saltarla. Reduce repeticiones tras una desconexión.](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/scheduler.rs#L1496)

#### Fortalezas

- Sobresale en delegación por rol y recuperación de horarios.

#### Carencias y Riesgos

- La instalación y las capacidades gráficas varían entre sistemas.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [mac-v0.12.42](https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.42) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 156 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La publicación incluye Mac, Linux y Windows. Los dos últimos siguen en beta y la instalación en Mac aún exige confirmación del sistema.
- **Impacto en la ficha:** Recalificación de 86.05 a 83.40 (-2.65). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `mac-v0.12.42` (2026-12-26) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.42
  - `mac-v0.12.41` (2026-12-25) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.41
  - `mac-v0.12.40` (2026-12-25) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.40
  - `mac-v0.12.39` (2026-12-25) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.39
  - `mac-v0.12.38` (2026-12-24) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.38
  - `mac-v0.12.37` (2026-12-23) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.37
  - `mac-v0.12.36` (2026-12-23) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.36
  - `mac-v0.12.35` (2026-12-22) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.35
  - `mac-v0.12.34` (2026-12-22) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.34
  - `mac-v0.12.33` (2026-12-22) — https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.33

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/alexsergivan/kwant) · consultado 2026-12-26
- [README de la revisión](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/alexsergivan/kwant/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/alexsergivan/kwant/commit/d65ddf8cfe953ff37ebd6615871304e1697425a1) · consultado 2026-12-26
- [Publicación mac-v0.12.42](https://github.com/alexsergivan/kwant/releases/tag/mac-v0.12.42) · consultado 2026-12-26
- [scheduler.rs · L1496](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/scheduler.rs#L1496) · consultado 2026-12-26
- [delegation.rs · L373](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/delegation.rs#L373) · consultado 2026-12-26
- [approvals.ts · L98](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/frontend/src/approvals.ts#L98) · consultado 2026-12-26
- [computer.rs · L287](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/computer.rs#L287) · consultado 2026-12-26
- [browser_input.rs · L340](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/browser_input.rs#L340) · consultado 2026-12-26
- [memory_tidy.rs · L210](https://github.com/alexsergivan/kwant/blob/d766bf69d4812575f8cf7ba6ccaab89323c7d1d7/src/server/memory_tidy.rs#L210) · consultado 2026-12-26
- [DEV · caso publicado](https://dev.to/ale_ukr/i-hit-grok-bots-usage-wall-two-mornings-in-a-row-so-i-moved-the-routine-onto-a-self-hosted-team-52jg) · consultado 2026-12-26
- [Colaborador en GitHub #1622](https://github.com/alexsergivan/kwant/issues/1622) · consultado 2026-12-26

---

### #10 · ai-timon/timon (Tier S · 82.90/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `ai-timon-timon`
- **Ranking:** #10 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** ai-timon
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/ai-timon/timon
- **Web oficial:** https://github.com/ai-timon/timon
- [Dossier de investigación](./research/ai-timon-timon/dossier.md)
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Telegram · CLI
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,071 estrellas · 134 forks · 169 issues abiertos · creado `2026-11-06` · último push `2026-12-26T21:30:06Z`
- **Topics GitHub:** ai-agents, claude-code, codex, deepseek-harness, dsh, dsh-plugin, harness, hermes, hermes-agent, hermes-plugin, kimi, openclaw, orchestrator, timon
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Tu equipo de agentes local.
- **Resumen:** Equipo de agentes de IA que corre en tu propia máquina, trabaja con las suscripciones CLI que ya pagas, revisa el código que produce y pide aprobación antes de lo importante. Para desarrolladores que quieren avanzar trabajo mientras duermen sin montar infraestructura.
- **Perfil, rutinas y control:** Roles con extracción de memoria entre misiones. Cron y webhooks del servicio local. Reglas por comando y por herramienta.

#### Revisión de código y uso

Código examinado en [v0.1.18 · 7765f860](https://github.com/ai-timon/timon/commit/7765f860eb29093f13ee97829eb2bb2b0d5aea07) del 2026-12-23.
La nota anterior del 2026-12-10 fue **77.80**. La nueva es **82.90**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **80** | Clasifica el fallo del turno y conserva el intento y la demora. Una decisión humana pendiente puede frenar otras solicitudes. [Código · L60](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/turn-retry.ts#L60) |
| Bots y equipo | 90 | **89** | Comprueba la cadena de antecesores y rechaza ciertas modificaciones al delegar. Permite repartir misiones con límites por rol. [Código · L111](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/mission-delegation.ts#L111) |
| Interfaz | 56 | **79** | Las tarjetas identifican misión y motor y dan acceso a la conversación. Aún falta visibilidad cuando caduca una petición. [Código · L108](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/app/src/components/chat/mission-card.tsx#L108) |
| Uso de PC | 82 | **83** | Detecta si el controlador está ausente o si el elemento de pantalla dejó de ser válido antes de seguir. [Código · L139](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/desktop/src/computer-use-cua-engine.ts#L139) |

#### Experiencias y reportes públicos

- [Prueba de un día en note](https://note.com/fukuro_otoku/n/n11370e1b6468?hl=en). La prueba describe cómo el supervisor pudo asignar tareas y el implementador no. El autor cambió a un modelo más ligero por consumo.
- [Reporte en GitHub #708](https://github.com/ai-timon/timon/issues/708) (2026-12-26, abierto al corte). En 0.1.18 se documentó una solicitud que caducó sin aviso mientras el destinatario esperaba una decisión.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 84 | 15% | 12.60 |
| **Autonomía** | `autonomia` | 80 | 15% | 12.00 |
| **Uso de PC** | `computadora` | 83 | 15% | 12.45 |
| **Memoria** | `memoria` | 82 | 10% | 8.20 |
| **Rutinas** | `rutinas` | 85 | 10% | 8.50 |
| **Bots y equipo** | `equipo` | 89 | 10% | 8.90 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 79 | 15% | 11.85 |
| **Grok Score Total** | `total` | **82.90** | **100%** | **Tier S** (+9.10 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los agentes tienen funciones separadas que se mantienen entre misiones.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Detecta si el controlador está ausente o si el elemento de pantalla dejó de ser válido antes de seguir.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/desktop/src/computer-use-cua-engine.ts#L139)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Roles con extracción de memoria entre misiones](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/memory-capture.ts#L109)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Cron y webhooks del servicio local](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Detecta si el controlador está ausente o si el elemento de pantalla dejó de ser válido antes de seguir.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/desktop/src/computer-use-cua-engine.ts#L139)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Comprueba la cadena de antecesores y rechaza ciertas modificaciones al delegar. Permite repartir misiones con límites por rol.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/mission-delegation.ts#L111)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Reglas por comando y por herramienta](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/approval-rules.ts#L631)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Clasifica el fallo del turno y conserva el intento y la demora. Una decisión humana pendiente puede frenar otras solicitudes.](https://github.com/ai-timon/timon/blob/7765f860eb29093f13ee97829eb2bb2b0d5aea07/orchestrator/src/turn-retry.ts#L60)

#### Fortalezas

- Muy buen reparto de responsabilidades en equipos de desarrollo.

#### Carencias y Riesgos

- Las esperas por una respuesta humana pueden interferir con otras misiones.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.18](https://github.com/ai-timon/timon/releases/tag/v0.1.18) · **Fecha:** 2026-12-23 (hace 3 días)
- **Estado:** activo · **Releases en 90 días:** 12 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Selecciona cuenta y modelo en función de la cuota disponible e incorpora voz experimental mediante Codex CLI.
- **Impacto en la ficha:** Recalificación de 77.80 a 82.90 (+5.10). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.1.18` (2026-12-23) — https://github.com/ai-timon/timon/releases/tag/v0.1.18
  - `v0.1.17` (2026-12-18) — https://github.com/ai-timon/timon/releases/tag/v0.1.17
  - `v0.1.16` (2026-12-12) — https://github.com/ai-timon/timon/releases/tag/v0.1.16
  - `v0.1.15` (2026-12-10) — https://github.com/ai-timon/timon/releases/tag/v0.1.15
  - `v0.1.14` (2026-12-06) — https://github.com/ai-timon/timon/releases/tag/v0.1.14
  - `v0.1.13` (2026-12-01) — https://github.com/ai-timon/timon/releases/tag/v0.1.13
  - `v0.1.12` (2026-11-28) — https://github.com/ai-timon/timon/releases/tag/v0.1.12
  - `v0.1.11` (2026-11-24) — https://github.com/ai-timon/timon/releases/tag/v0.1.11
  - `v0.1.10` (2026-11-24) — https://github.com/ai-timon/timon/releases/tag/v0.1.10
  - `v0.1.9` (2026-11-18) — https://github.com/ai-timon/timon/releases/tag/v0.1.9

#### Fuentes de código, documentación y experiencias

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

### #11 · agentscope-ai/QwenPaw (Tier S · 82.50/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `agentscope-ai-qwenpaw`
- **Ranking:** #11 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** agentscope-ai
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/agentscope-ai/QwenPaw
- **Web oficial:** http://qwenpaw.agentscope.io/
- [Dossier de investigación](./research/agentscope-ai-qwenpaw/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Web · Telegram · Discord · DingTalk · WeChat · QQ · iMessage
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 38,763 estrellas · 3,387 forks · 1,326 issues abiertos · creado `2026-02-24` · último push `2026-12-25T08:35:23Z`
- **Topics GitHub:** agent, agent-harness, agentscope, ai-agent, ai-agents, chatbot, harness-engineering, llm-tools, llms, loop-engineering, mcp, personal-ai-assistant, self-hosted, skills, super-agent, webui
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Asistente personal open source.
- **Resumen:** Asistente open source de AgentScope (local o en la nube) con memoria en tres capas (ReMe), browser-use y computer-use, tareas programadas (cron), subagentes y protocolo ACP, modelos locales Piccolo para revisión de herramientas y conexión a Telegram, Discord, DingTalk, Lark, WeChat y QQ.
- **Perfil, rutinas y control:** Agentes con historial separado y memoria consultable. Tareas por horario y zona horaria. Solicitud vinculada a la aplicación.

#### Revisión de código y uso

Código examinado en [v2.3.1.post1 · 4f833b72](https://github.com/agentscope-ai/QwenPaw/commit/4f833b729b179b76714ddff5bd1fcb6385bdf652) del 2026-12-25.
La nota anterior del 2026-12-10 fue **78.05**. La nueva es **82.50**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **83** | Descuenta cada recuperación del mismo presupuesto cuando se desborda el contexto. Impide que el proveedor provoque un ciclo sin fin. [Código · L65](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/context/overflow_recovery.py#L65) |
| Bots y equipo | 78 | **80** | Valida qué destinos admite cada rol antes de delegar. Las herramientas de terminal mantienen sesiones por propietario. [Código · L88](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/plugins/apps/qwenpaw-creator/backend/services/file_agent_runtime/subagents.py#L88) |
| Interfaz | 70 | **75** | La consola conserva las autorizaciones pendientes en un contexto común. La lectura de historiales extensos aún presenta fricción. [Código · L14](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src/contexts/ApprovalContext.tsx#L14) |
| Uso de PC | 81 | **84** | Gestiona el proceso auxiliar y la cesión del foco de escritorio. La autorización para usar una aplicación se solicita por separado. [Código · L1142](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #9505](https://github.com/agentscope-ai/QwenPaw/issues/9505) (2026-12-26, abierto al corte). En Windows con 2.3.1.post1 se reportaron saltos de desplazamiento al cargar mensajes antiguos.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 86 | 15% | 12.90 |
| **Autonomía** | `autonomia` | 83 | 15% | 12.45 |
| **Uso de PC** | `computadora` | 84 | 15% | 12.60 |
| **Memoria** | `memoria` | 85 | 10% | 8.50 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Bots y equipo** | `equipo` | 80 | 10% | 8.00 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 75 | 15% | 11.25 |
| **Grok Score Total** | `total` | **82.50** | **100%** | **Tier S** (+9.50 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Las funciones de los agentes delimitan a quién pueden delegar.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Gestiona el proceso auxiliar y la cesión del foco de escritorio. La autorización para usar una aplicación se solicita por separado.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142)
- ✅ **Memoria** (`memoria`, peso 10):
  - [La búsqueda acepta etiquetas y puntuación mínima y admite reordenar candidatos.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/memory/reme_light_memory_manager.py#L1011)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas por horario y zona horaria](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Gestiona el proceso auxiliar y la cesión del foco de escritorio. La autorización para usar una aplicación se solicita por separado.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Valida qué destinos admite cada rol antes de delegar. Las herramientas de terminal mantienen sesiones por propietario.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/plugins/apps/qwenpaw-creator/backend/services/file_agent_runtime/subagents.py#L88)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Solicitud vinculada a la aplicación](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src/contexts/ApprovalContext.tsx#L14)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Descuenta cada recuperación del mismo presupuesto cuando se desborda el contexto. Impide que el proveedor provoque un ciclo sin fin.](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/context/overflow_recovery.py#L65)

#### Fortalezas

- Buen equilibrio entre automatización programada, permisos y acceso al equipo.

#### Carencias y Riesgos

- Las conversaciones de varios días pueden ser difíciles de revisar en el cliente de escritorio.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.3.1.post1](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1.post1) · **Fecha:** 2026-12-25 (hace 1 días)
- **Estado:** activo · **Releases en 90 días:** 16 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Corrige el cálculo de fechas límite de tareas repetidas entre zonas horarias y actualiza las herramientas de creación de vídeo.
- **Impacto en la ficha:** Recalificación de 78.05 a 82.50 (+4.45). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v2.3.1.post1` (2026-12-25) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1.post1
  - `v2.3.1` (2026-12-15) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1
  - `v2.3.1-beta.3` (2026-12-11) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.3
  - `v2.3.1-beta.2` (2026-12-03) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.2
  - `v2.3.1-beta.1` (2026-11-23) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.1
  - `v2.3.0.post1` (2026-11-18) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0.post1
  - `v2.3.0` (2026-11-11) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0
  - `v2.3.0-beta.4` (2026-11-10) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0-beta.4
  - `v2.3.0-beta.3` (2026-11-09) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0-beta.3
  - `v2.3.0-beta.2` (2026-11-02) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0-beta.2

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/agentscope-ai/QwenPaw) · consultado 2026-12-26
- [README de la revisión](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/agentscope-ai/QwenPaw/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/agentscope-ai/QwenPaw/commit/1810938888e16c0362632ad46ef8753db2788974) · consultado 2026-12-26
- [Publicación v2.3.1.post1](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1.post1) · consultado 2026-12-26
- [overflow_recovery.py · L65](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/context/overflow_recovery.py#L65) · consultado 2026-12-26
- [subagents.py · L88](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/plugins/apps/qwenpaw-creator/backend/services/file_agent_runtime/subagents.py#L88) · consultado 2026-12-26
- [ApprovalContext.tsx · L14](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src/contexts/ApprovalContext.tsx#L14) · consultado 2026-12-26
- [computer_use_runtime.rs · L1142](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_runtime.rs#L1142) · consultado 2026-12-26
- [approval.rs · L39](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/console/src-tauri/src/computer_use_server/approval.rs#L39) · consultado 2026-12-26
- [terminal.py · L84](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/services/terminal.py#L84) · consultado 2026-12-26
- [Reporte en GitHub #9505](https://github.com/agentscope-ai/QwenPaw/issues/9505) · consultado 2026-12-26
- [reme_light_memory_manager.py · L1011](https://github.com/agentscope-ai/QwenPaw/blob/4f833b729b179b76714ddff5bd1fcb6385bdf652/src/qwenpaw/agents/memory/reme_light_memory_manager.py#L1011) · consultado 2026-12-26

---

### #12 · makecindy/cindy (Tier S · 82.25/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `makecindy-cindy`
- **Ranking:** #12 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** makecindy
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/makecindy/cindy
- **Web oficial:** https://cindy.app
- [Dossier de investigación](./research/makecindy-cindy/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · Móvil · Slack · Telegram · Discord · WeChat · iMessage
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 11,622 estrellas · 1,632 forks · 3,458 issues abiertos · creado `2026-07-22` · último push `2026-12-26T22:28:34Z`
- **Topics GitHub:** agent, ai-agent, ai-assistant, android, claude-code, codex, electron, ios, llm, macos, react-native, typescript, windows
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Agente de escritorio y móvil.
- **Resumen:** Agente y equipo de compañeros open source multiplataforma (macOS, Windows, Linux, iOS y Android) con escritorio remoto desde móvil, hosts en la nube, Lead/Workers colaborativos en grupo, memoria sincronizada, automatizaciones por evento/horario y motor de plugins.
- **Perfil, rutinas y control:** Compañeros con memoria ligada al propietario. Control del equipo responsable de la rutina. Interacciones pendientes en la bandeja.

#### Revisión de código y uso

Código examinado en [v0.1.209-beta · 891d0c32](https://github.com/makecindy/cindy/commit/891d0c32db986dea3be2464b5f0f79a43566e1c5) del 2026-12-26.
La nota anterior del 2026-12-10 fue **82.05**. La nueva es **82.25**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v0.1.206](https://github.com/makecindy/cindy/releases/tag/v0.1.206).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **81** | El planificador comprueba quién controla la ejecución y la interrumpe si cambia ese responsable. [Código · L598](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/scheduler.ts#L598) |
| Bots y equipo | 88 | **80** | Lanza ayudantes en procesos separados y comunica fallos de arranque. El resultado depende del motor elegido. [Código · L41](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/pi-subagent-runner.ts#L41) |
| Interfaz | 75 | **83** | La bandeja agrupa sesiones que requieren configuración o intervención y calcula cuántas siguen pendientes. [Código · L83](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/desktop/src/renderer/features/cc-agent/sidebar/TaskInbox.tsx#L83) |
| Uso de PC | 84 | **83** | Traduce acciones como el doble clic a las que anuncia el controlador instalado. Algunas funciones dependen de su versión. [Código · L53](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/desktop/src/main/mcp-integrations/computer-driver-compat.ts#L53) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #26526](https://github.com/makecindy/cindy/issues/26526) (2026-12-26, abierto al corte). En 0.1.206 una persona terminó de importar un CSV, pero tuvo que reiniciar la ventana de Mac. Fue un caso aislado sin causa confirmada.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 86 | 15% | 12.90 |
| **Autonomía** | `autonomia` | 81 | 15% | 12.15 |
| **Uso de PC** | `computadora` | 83 | 15% | 12.45 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 83 | 10% | 8.30 |
| **Bots y equipo** | `equipo` | 80 | 10% | 8.00 |
| **Control y permisos** | `confianza` | 80 | 10% | 8.00 |
| **Interfaz** | `producto` | 83 | 15% | 12.45 |
| **Grok Score Total** | `total` | **82.25** | **100%** | **Tier S** (+9.75 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los compañeros trabajan con roles de líder o ayudante.](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Traduce acciones como el doble clic a las que anuncia el controlador instalado. Algunas funciones dependen de su versión.](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/desktop/src/main/mcp-integrations/computer-driver-compat.ts#L53)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Compañeros con memoria ligada al propietario](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/memory.ts#L36)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Control del equipo responsable de la rutina](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/scheduler.ts#L598)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Traduce acciones como el doble clic a las que anuncia el controlador instalado. Algunas funciones dependen de su versión.](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/desktop/src/main/mcp-integrations/computer-driver-compat.ts#L53)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Lanza ayudantes en procesos separados y comunica fallos de arranque. El resultado depende del motor elegido.](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/pi-subagent-runner.ts#L41)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Interacciones pendientes en la bandeja](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/README.md)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [El planificador comprueba quién controla la ejecución y la interrumpe si cambia ese responsable.](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/scheduler.ts#L598)

#### Fortalezas

- Facilita revisar encargos que pasan del escritorio al teléfono.

#### Carencias y Riesgos

- La compatibilidad del controlador puede limitar tareas gráficas incluso cuando la sesión está conectada.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.209-beta](https://github.com/makecindy/cindy/releases/tag/v0.1.209-beta) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 97 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La beta reorganiza los dispositivos, permite aplazar las actualizaciones hasta que el equipo esté libre y reúne comentarios de varios archivos.
- **Impacto en la ficha:** Recalificación de 82.05 a 82.25 (+0.20). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.1.209-beta` (2026-12-26) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.209-beta
  - `v0.1.208-beta` (2026-12-26) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.208-beta
  - `v0.1.207-beta` (2026-12-25) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.207-beta
  - `v0.1.206` (2026-12-25) — https://github.com/makecindy/cindy/releases/tag/v0.1.206
  - `v0.1.205-beta` (2026-12-24) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.205-beta
  - `v0.1.204` (2026-12-24) — https://github.com/makecindy/cindy/releases/tag/v0.1.204
  - `v0.1.203-beta` (2026-12-23) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.203-beta
  - `v0.1.202` (2026-12-23) — https://github.com/makecindy/cindy/releases/tag/v0.1.202
  - `v0.1.201-beta` (2026-12-22) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.201-beta
  - `v0.1.200` (2026-12-22) — https://github.com/makecindy/cindy/releases/tag/v0.1.200

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/makecindy/cindy) · consultado 2026-12-26
- [README de la revisión](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/makecindy/cindy/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/makecindy/cindy/commit/5aab60d8784497481d3b88e44f8ca55cdf7fbe8f) · consultado 2026-12-26
- [Publicación v0.1.209-beta](https://github.com/makecindy/cindy/releases/tag/v0.1.209-beta) · consultado 2026-12-26
- [Última estable localizada](https://github.com/makecindy/cindy/releases/tag/v0.1.206) · consultado 2026-12-26
- [scheduler.ts · L598](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/scheduler.ts#L598) · consultado 2026-12-26
- [pi-subagent-runner.ts · L41](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/pi-subagent-runner.ts#L41) · consultado 2026-12-26
- [TaskInbox.tsx · L83](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/desktop/src/renderer/features/cc-agent/sidebar/TaskInbox.tsx#L83) · consultado 2026-12-26
- [computer-driver-compat.ts · L53](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/desktop/src/main/mcp-integrations/computer-driver-compat.ts#L53) · consultado 2026-12-26
- [memory.ts · L36](https://github.com/makecindy/cindy/blob/891d0c32db986dea3be2464b5f0f79a43566e1c5/apps/host/src/agent/memory.ts#L36) · consultado 2026-12-26
- [Reporte en GitHub #26526](https://github.com/makecindy/cindy/issues/26526) · consultado 2026-12-26

---

### #13 · vicotrbb/cubebot (Tier S · 82.15/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `cubebot`
- **Ranking:** #13 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** vicotrbb
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/vicotrbb/cubebot
- **Web oficial:** https://cubebot.io
- [Dossier de investigación](./research/cubebot/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Linux · macOS · Web
- **Canales:** Chat · Voz
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 175 estrellas · 13 forks · 11 issues abiertos · creado `2026-10-25` · último push `2026-12-23T00:10:59Z`
- **Topics GitHub:** agent-platform, ai-agents, docker, kubernetes, kvm, llm, mcp, multi-agent, rust, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **65/100**

#### Descripción y evaluación

- **Tagline:** Agentes persistentes en tu propia infraestructura.
- **Resumen:** Plataforma self-hosted para un equipo de agentes persistentes: cada uno con memoria, workspace y computadora aislada (KVM o contenedor), salas, equipos, tareas, rutinas, conectores y aprobaciones.
- **Perfil, rutinas y control:** Agentes con espacio y recuerdos editables. Calendario y eventos de conexiones. Tarjetas de acción por solicitud.

#### Revisión de código y uso

Código examinado en [v0.9.0 · 41db90e3](https://github.com/vicotrbb/cubebot/commit/41db90e30a7b1bb73c7bbf9763f956acece84b19) del 2026-12-22.
La nota anterior del 2026-12-10 fue **85.50**. La nueva es **82.15**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **80** | El orquestador solicita retirar ejecuciones que quedaron en mal estado. Esto ayuda a recuperar el servicio sin garantizar que termine el encargo. [Código · L31](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/agents/kubernetes/recovery.rs#L31) |
| Bots y equipo | 90 | **78** | Construye y modifica equipos desde una herramienta. La evidencia sobre entrega automática completa es más limitada. [Código · L253](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/teams/tool.rs#L253) |
| Interfaz | 70 | **77** | La tarjeta de acción envía la negativa al servidor y distingue una solicitud usada de una aprobada. [Código · L51](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/web/src/features/chat/ActionApproval.tsx#L51) |
| Uso de PC | 92 | **89** | Convierte desplazamientos en eventos de ratón y limita su amplitud. Se comunica con una computadora aislada. [Código · L266](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266) |

#### Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 80 | 15% | 12.00 |
| **Uso de PC** | `computadora` | 89 | 15% | 13.35 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 83 | 10% | 8.30 |
| **Bots y equipo** | `equipo` | 78 | 10% | 7.80 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 77 | 15% | 11.55 |
| **Grok Score Total** | `total` | **82.15** | **100%** | **Tier S** (+9.85 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada agente dispone de su propio espacio de trabajo.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Convierte desplazamientos en eventos de ratón y limita su amplitud. Se comunica con una computadora aislada.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Agentes con espacio y recuerdos editables](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/api/memories.rs#L109)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Calendario y eventos de conexiones](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/routines.rs#L881)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Convierte desplazamientos en eventos de ratón y limita su amplitud. Se comunica con una computadora aislada.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Construye y modifica equipos desde una herramienta. La evidencia sobre entrega automática completa es más limitada.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/teams/tool.rs#L253)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Tarjetas de acción por solicitud](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/web/src/features/chat/ActionApproval.tsx#L51)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [El orquestador solicita retirar ejecuciones que quedaron en mal estado. Esto ayuda a recuperar el servicio sin garantizar que termine el encargo.](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/agents/kubernetes/recovery.rs#L31)

#### Fortalezas

- Especialmente interesante para quien administra sus propios entornos de ejecución.

#### Carencias y Riesgos

- La infraestructura y la falta de experiencias independientes dejan dudas sobre el uso cotidiano.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.9.0](https://github.com/vicotrbb/cubebot/releases/tag/v0.9.0) · **Fecha:** 2026-12-22 (hace 4 días)
- **Estado:** activo · **Releases en 90 días:** 64 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Rediseña la consola y separa los recursos personales, las cuentas gestionadas por agente y la vista del auditor.
- **Impacto en la ficha:** Recalificación de 85.50 a 82.15 (-3.35). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.9.0` (2026-12-22) — https://github.com/vicotrbb/cubebot/releases/tag/v0.9.0
  - `v0.8.1` (2026-12-16) — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.1
  - `v0.8.0` (2026-12-10) — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0
  - `v0.8.0-rc.3` (2026-12-09) _(pre-release)_ — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc.3
  - `v0.8.0-rc.2` (2026-12-09) _(pre-release)_ — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc.2
  - `v0.8.0-rc` (2026-12-08) _(pre-release)_ — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc
  - `v0.7.4` (2026-12-02) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.4
  - `v0.7.3` (2026-12-02) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.3
  - `v0.7.2` (2026-11-30) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.2
  - `v0.7.1` (2026-11-30) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.1

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/vicotrbb/cubebot) · consultado 2026-12-26
- [README de la revisión](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/vicotrbb/cubebot/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/vicotrbb/cubebot/commit/0097a71276140f6e9320ae995a04995d18bdd872) · consultado 2026-12-26
- [Publicación v0.9.0](https://github.com/vicotrbb/cubebot/releases/tag/v0.9.0) · consultado 2026-12-26
- [recovery.rs · L31](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/agents/kubernetes/recovery.rs#L31) · consultado 2026-12-26
- [tool.rs · L253](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/teams/tool.rs#L253) · consultado 2026-12-26
- [ActionApproval.tsx · L51](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/web/src/features/chat/ActionApproval.tsx#L51) · consultado 2026-12-26
- [computer.rs · L266](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/agent/src/tools/computer.rs#L266) · consultado 2026-12-26
- [routines.rs · L881](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/work/routines.rs#L881) · consultado 2026-12-26
- [memories.rs · L109](https://github.com/vicotrbb/cubebot/blob/41db90e30a7b1bb73c7bbf9763f956acece84b19/apps/orchestrator/src/api/memories.rs#L109) · consultado 2026-12-26

---

### #14 · netease-youdao/LobsterAI (Tier S · 81.85/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `netease-youdao-lobsterai`
- **Ranking:** #14 de 43
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** netease-youdao
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/netease-youdao/LobsterAI
- **Web oficial:** https://lobsterai.youdao.com
- [Dossier de investigación](./research/netease-youdao-lobsterai/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Escritorio · Móvil · Mensajería
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 7,021 estrellas · 1,087 forks · 215 issues abiertos · creado `2026-02-12` · último push `2026-12-25T09:58:11Z`
- **Topics GitHub:** ai-agents, ai-assistants, automations, autonomous-agents-, browser-automation, computer-use, deepseek-harness, desktop-apps, dsh, llms, local-first, model-context-protocol, multi-agent, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Agente de escritorio con DeepSeek Harness y control móvil.
- **Resumen:** Asistente de escritorio para archivos, navegación, documentos y tareas programadas. Integra traspasos en DeepSeek Harness y supervisión mediante clientes móviles y mensajería.
- **Perfil, rutinas y control:** Agentes con archivos de memoria y consolidación opcional. Tareas con entrega al canal de origen. Decisiones locales y remotas diferenciadas.

#### Revisión de código y uso

Código examinado en [2026.12.22 · 87c83fba](https://github.com/netease-youdao/LobsterAI/commit/87c83fba5bd7ee2711b323f5580934651270f7dc) del 2026-12-22.
La nota anterior del 2026-12-10 fue **71.85**. La nueva es **81.85**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 77 | **78** | Consulta preguntas pendientes y las vuelve a poner en cola. Recupera la intervención que faltaba, aunque no asegura el éxito de todo el plan. [Código · L31](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/renderer/services/nativeQuestionRecovery.ts#L31) |
| Bots y equipo | 78 | **82** | Vincula ejecuciones hijas a la sesión principal y registra si se conservaron sus mensajes. [Código · L165](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/subagentRunStore.ts#L165) |
| Interfaz | 68 | **80** | La interfaz móvil previsualiza los próximos disparos y valida que el primero esté en el futuro. [Código · L326](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/apps/ios/LobsterAI/Cloud/ScheduleChat.swift#L326) |
| Uso de PC | 60 | **86** | El servidor de herramientas enumera ventanas y envía teclas. Las decisiones que exigen presencia local se distinguen de las remotas. [Código · L1026](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseMcpServer.ts#L1026) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #3594](https://github.com/netease-youdao/LobsterAI/issues/3594) (2026-12-26, abierto al corte). En Windows se informó de un proceso de red que terminaba al arrancar, dejando el control telefónico fuera de servicio.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Uso de PC** | `computadora` | 86 | 15% | 12.90 |
| **Memoria** | `memoria` | 79 | 10% | 7.90 |
| **Rutinas** | `rutinas` | 80 | 10% | 8.00 |
| **Bots y equipo** | `equipo` | 82 | 10% | 8.20 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 80 | 15% | 12.00 |
| **Grok Score Total** | `total` | **81.85** | **100%** | **Tier S** (+10.15 puntos para Tier SS) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El agente principal se distingue de los destinatarios de los trabajos delegados.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Cuando la memoria está activa, añade un resumen de la tarea delegada a la nota diaria del agente.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/dsh/dshDelegatedMemoryRecorder.ts#L128)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas con entrega al canal de origen](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/apps/ios/LobsterAI/Cloud/ScheduleChat.swift#L326)
- ✅ **Apps reales** (`apps`, peso 14):
  - [El servidor de herramientas enumera ventanas y envía teclas. Las decisiones que exigen presencia local se distinguen de las remotas.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseMcpServer.ts#L1026)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Vincula ejecuciones hijas a la sesión principal y registra si se conservaron sus mensajes.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/subagentRunStore.ts#L165)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Decisiones locales y remotas diferenciadas](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/agentEngine/approvalDecisionService.ts#L611)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Consulta preguntas pendientes y las vuelve a poner en cola. Recupera la intervención que faltaba, aunque no asegura el éxito de todo el plan.](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/renderer/services/nativeQuestionRecovery.ts#L31)

#### Fortalezas

- Buena opción para combinar acciones en aplicaciones de escritorio y supervisión desde el móvil.

#### Carencias y Riesgos

- El servicio de control remoto es un componente adicional que puede fallar aunque el agente local funcione.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [2026.12.22](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22) · **Fecha:** 2026-12-22 (hace 4 días)
- **Estado:** activo · **Releases en 90 días:** 14 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Añade traspasos entre agentes de DeepSeek Harness, edición visual de Markdown y entrega de tareas programadas al canal de mensajería de origen.
- **Impacto en la ficha:** Recalificación de 71.85 a 81.85 (+10.00). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `2026.12.22` (2026-12-22) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22
  - `2026.12.17` (2026-12-18) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.17
  - `2026.12.11` (2026-12-11) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.11
  - `2026.12.9` (2026-12-11) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.9
  - `2026.12.3` (2026-12-04) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3
  - `2026.11.30` (2026-11-30) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.30
  - `2026.11.27` (2026-11-27) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27
  - `2026.11.20` (2026-11-21) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.20
  - `2026.11.16` (2026-11-16) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.16
  - `2026.11.6` (2026-11-06) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.6

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/netease-youdao/LobsterAI) · consultado 2026-12-26
- [README de la revisión](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/netease-youdao/LobsterAI/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/netease-youdao/LobsterAI/commit/9b71ed3698bf740acd9dd4c624d41ef552f075ff) · consultado 2026-12-26
- [Publicación 2026.12.22](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.22) · consultado 2026-12-26
- [nativeQuestionRecovery.ts · L31](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/renderer/services/nativeQuestionRecovery.ts#L31) · consultado 2026-12-26
- [subagentRunStore.ts · L165](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/subagentRunStore.ts#L165) · consultado 2026-12-26
- [ScheduleChat.swift · L326](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/apps/ios/LobsterAI/Cloud/ScheduleChat.swift#L326) · consultado 2026-12-26
- [computerUseMcpServer.ts · L1026](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseMcpServer.ts#L1026) · consultado 2026-12-26
- [approvalDecisionService.ts · L611](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/agentEngine/approvalDecisionService.ts#L611) · consultado 2026-12-26
- [computerUseRuntime.ts · L533](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/computerUse/computerUseRuntime.ts#L533) · consultado 2026-12-26
- [Reporte en GitHub #3594](https://github.com/netease-youdao/LobsterAI/issues/3594) · consultado 2026-12-26
- [dshDelegatedMemoryRecorder.ts · L128](https://github.com/netease-youdao/LobsterAI/blob/87c83fba5bd7ee2711b323f5580934651270f7dc/src/main/libs/dsh/dshDelegatedMemoryRecorder.ts#L128) · consultado 2026-12-26

---

### #15 · rome-os/rome (Tier S · 81.70/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `rome-os-rome`
- **Ranking:** #15 de 43
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** rome-os
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/rome-os/rome
- **Web oficial:** https://romeos.cc
- [Dossier de investigación](./research/rome-os-rome/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · Linux · iOS · Android · macOS
- **Canales:** Chat · Voz · Slack · Discord
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,204 estrellas · 85 forks · 413 issues abiertos · creado `2026-08-23` · último push `2026-12-26T22:28:12Z`
- **Topics GitHub:** agent, agent-os, ai-agent, ai-assistant, claude-code, codex, grok-bot-alternative, llm, muse-alternative, open-source, personal-ai, self-hosted, workflow-automation
- **Revisión editorial:** fecha `2026-12-26` · confianza **70/100**

#### Descripción y evaluación

- **Tagline:** Agentes persistentes con perfiles, rutinas y aplicaciones.
- **Resumen:** Rome es un agente personal de código abierto (agent OS) que vive en un entorno persistente, ejecuta tareas programadas, orquesta agentes recursivos y puede lanzar programas en tu Mac, presentándose como alternativa open source a Grok Bot y Meta's Muse. Está pensado para usuarios que quieren un agente propio en la nube de Rome o autoalojado, no para desarrolladores que construyen agentes desde cero.
- **Perfil, rutinas y control:** Perfiles con memoria separada por carpeta. Rutinas por evento y horario. Seguimiento de la decisión y la ejecución.

#### Revisión de código y uso

Código examinado en [v1.1.288 · a4b53b3d](https://github.com/rome-os/rome/commit/a4b53b3decf186526bea4c8118b1fe976614f6c7) del 2026-12-25.
La nota anterior del 2026-12-10 fue **73.35**. La nueva es **81.70**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 73 | **79** | Marca como interrumpidas las rutinas que estaban en curso y señala resultados inciertos al reiniciar. No presupone que pueda repetirlas. [Código · L30](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/apps/actions/restart-recovery.ts#L30) |
| Bots y equipo | 55 | **80** | Verifica que la sesión a reanudar pertenezca al proyecto y relaciona la llamada con el registro del padre. [Código · L85](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/agent/domain/subagent.ts#L85) |
| Interfaz | 66 | **79** | Actualiza la tarjeta del chat para reflejar si se concedió el permiso y si la acción se está ejecutando. [Código · L100](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/webchat/approval-cards.ts#L100) |
| Uso de PC | 82 | **81** | Conecta con una sesión de navegador por CDP y guarda conexiones a equipos. El control del escritorio depende del servicio asociado. [Código · L159](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/app-runtime-sdk/src/browser.ts#L159) |

#### Experiencias y reportes públicos

- [Colaborador en GitHub #4247](https://github.com/rome-os/rome/issues/4247) (2026-12-25, abierto al corte). Un contribuidor informó de bloqueos por imágenes grandes en Rome Cloud. Las notas de 1.1.288 incluyen la reducción de imágenes y la apertura de otro hilo.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 79 | 15% | 11.85 |
| **Uso de PC** | `computadora` | 81 | 15% | 12.15 |
| **Memoria** | `memoria` | 85 | 10% | 8.50 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Bots y equipo** | `equipo` | 80 | 10% | 8.00 |
| **Control y permisos** | `confianza` | 82 | 10% | 8.20 |
| **Interfaz** | `producto` | 79 | 15% | 11.85 |
| **Grok Score Total** | `total` | **81.70** | **100%** | **Tier S** (+10.30 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los perfiles organizan agentes persistentes por proyecto.](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Conecta con una sesión de navegador por CDP y guarda conexiones a equipos. El control del escritorio depende del servicio asociado.](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/app-runtime-sdk/src/browser.ts#L159)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Perfiles con memoria separada por carpeta](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/profile-memory.ts#L112)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Rutinas por evento y horario](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/api/routes/routines.ts#L169)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Conecta con una sesión de navegador por CDP y guarda conexiones a equipos. El control del escritorio depende del servicio asociado.](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/app-runtime-sdk/src/browser.ts#L159)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Verifica que la sesión a reanudar pertenezca al proyecto y relaciona la llamada con el registro del padre.](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/agent/domain/subagent.ts#L85)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Seguimiento de la decisión y la ejecución](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/webchat/approval-cards.ts#L100)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Marca como interrumpidas las rutinas que estaban en curso y señala resultados inciertos al reiniciar. No presupone que pueda repetirlas.](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/apps/actions/restart-recovery.ts#L30)

#### Fortalezas

- Integra memoria de perfil, delegación y rutinas en un entorno persistente.

#### Carencias y Riesgos

- Algunos cortes requieren verificar el resultado antes de continuar en un hilo nuevo.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.1.288](https://github.com/rome-os/rome/releases/tag/v1.1.288) · **Fecha:** 2026-12-25 (hace 1 días)
- **Estado:** activo · **Releases en 90 días:** 234 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** El motor añade varias conexiones de Slack y Shopify y reduce imágenes grandes. También se publicó Android 1.0.2, un cliente distinto.
- **Impacto en la ficha:** Recalificación de 73.35 a 81.70 (+8.35). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `android-v1.0.2` (2026-12-26) — https://github.com/rome-os/rome/releases/tag/android-v1.0.2
  - `v1.1.288` (2026-12-25) — https://github.com/rome-os/rome/releases/tag/v1.1.288
  - `v1.1.287` (2026-12-25) — https://github.com/rome-os/rome/releases/tag/v1.1.287
  - `desktop-v1.2.9` (2026-12-24) — https://github.com/rome-os/rome/releases/tag/desktop-v1.2.9
  - `v1.1.286` (2026-12-24) — https://github.com/rome-os/rome/releases/tag/v1.1.286
  - `v1.1.285` (2026-12-24) — https://github.com/rome-os/rome/releases/tag/v1.1.285
  - `ios-v1.0.0-202612231924` (2026-12-23) _(pre-release)_ — https://github.com/rome-os/rome/releases/tag/ios-v1.0.0-202612231924
  - `v1.1.284` (2026-12-23) — https://github.com/rome-os/rome/releases/tag/v1.1.284
  - `ios-v1.0.0-202612222121` (2026-12-22) _(pre-release)_ — https://github.com/rome-os/rome/releases/tag/ios-v1.0.0-202612222121
  - `v1.1.283` (2026-12-22) — https://github.com/rome-os/rome/releases/tag/v1.1.283

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/rome-os/rome) · consultado 2026-12-26
- [README de la revisión](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/rome-os/rome/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/rome-os/rome/commit/910f329fa96e6f8ac8f54e751253c41d24d7121e) · consultado 2026-12-26
- [Cliente Android 1.0.2](https://github.com/rome-os/rome/releases/tag/android-v1.0.2) · consultado 2026-12-26
- [Publicación v1.1.288](https://github.com/rome-os/rome/releases/tag/v1.1.288) · consultado 2026-12-26
- [restart-recovery.ts · L30](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/apps/actions/restart-recovery.ts#L30) · consultado 2026-12-26
- [subagent.ts · L85](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/agent/domain/subagent.ts#L85) · consultado 2026-12-26
- [approval-cards.ts · L100](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/webchat/approval-cards.ts#L100) · consultado 2026-12-26
- [browser.ts · L159](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/app-runtime-sdk/src/browser.ts#L159) · consultado 2026-12-26
- [routines.ts · L169](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/api/routes/routines.ts#L169) · consultado 2026-12-26
- [computer-use.ts · L181](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/desktops/computer-use.ts#L181) · consultado 2026-12-26
- [profile-memory.ts · L112](https://github.com/rome-os/rome/blob/a4b53b3decf186526bea4c8118b1fe976614f6c7/packages/core/src/profile-memory.ts#L112) · consultado 2026-12-26
- [Colaborador en GitHub #4247](https://github.com/rome-os/rome/issues/4247) · consultado 2026-12-26

---

### #16 · Anil-matcha/suparagent (Tier S · 81.55/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `anil-matcha-open-duet`
- **Ranking:** #16 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** Anil-matcha
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/Anil-matcha/suparagent
- **Web oficial:** https://suparagent.ai
- [Dossier de investigación](./research/anil-matcha-open-duet/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Telegram
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 7,426 estrellas · 993 forks · 15 issues abiertos · creado `2023-05-25` · último push `2026-12-26T12:31:35Z`
- **Topics GitHub:** agentic-ai, ai-agent, ai-assistant, ai-coworker, ai-employees, ai-workspace, chatgpt-agent, claude-cowork, claude-duet, computer-use, computer-use-agent, grok-bot, grok-bot-alternative, manus-cue, meta-muse, open-source, open-source-alternative, personal-ai-agent, self-hosted, self-hosted-ai
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Equipo de agentes con computadoras aisladas.
- **Resumen:** Alternativa open source y autoalojable a Grok Bot y Claude Duet: agentes con nombre, memoria, rutinas, computadora aislada propia y aprobación antes de actuar; ahora con espacios compartidos, roles y permisos.
- **Perfil, rutinas y control:** Agentes con memoria temática. Un planificador activo por servicio. Caducidad y cancelación de permisos locales.

#### Revisión de código y uso

Código examinado en [v0.8.19 · d14648b5](https://github.com/Anil-matcha/suparagent/commit/d14648b5cea8439a2ffc1387c50bea9e71c27e8f) del 2026-12-26.
La nota anterior del 2026-12-10 fue **85.10**. La nueva es **81.55**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 81 | **78** | Un bloqueo elige qué proceso ejecuta el planificador. La continuidad depende de que ese servicio siga activo. [Código · L60](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60) |
| Bots y equipo | 90 | **86** | Registra quién aceptó el trabajo y el número de intento. Permite rastrear encargos que cambian de responsable. [Código · L290](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/work_dispatcher.py#L290) |
| Interfaz | 71 | **78** | El panel carga el historial, enlaza al hilo de ejecución y permite cancelar una tarea. [Código · L76](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/frontend/components/chat/WorkExecutionPanel.tsx#L76) |
| Uso de PC | 88 | **83** | Serializa el acceso al controlador y limita las acciones de pantalla por turno. Mantiene además un entorno por usuario. [Código · L134](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #206](https://github.com/Anil-matcha/suparagent/issues/206) (2026-10-24, cerrado al corte). Un reporte antiguo de Duet describía dependencia de la ventana abierta. Se cerró y no demuestra ese comportamiento en 0.8.19.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 84 | 15% | 12.60 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Uso de PC** | `computadora` | 83 | 15% | 12.45 |
| **Memoria** | `memoria` | 81 | 10% | 8.10 |
| **Rutinas** | `rutinas` | 81 | 10% | 8.10 |
| **Bots y equipo** | `equipo` | 86 | 10% | 8.60 |
| **Control y permisos** | `confianza` | 83 | 10% | 8.30 |
| **Interfaz** | `producto` | 78 | 15% | 11.70 |
| **Grok Score Total** | `total` | **81.55** | **100%** | **Tier S** (+10.45 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El equipo se compone de agentes con nombre y funciones asignadas.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Serializa el acceso al controlador y limita las acciones de pantalla por turno. Mantiene además un entorno por usuario.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Agentes con memoria temática](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/agent_memory.py#L286)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Un planificador activo por servicio](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Serializa el acceso al controlador y limita las acciones de pantalla por turno. Mantiene además un entorno por usuario.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Registra quién aceptó el trabajo y el número de intento. Permite rastrear encargos que cambian de responsable.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/work_dispatcher.py#L290)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Caducidad y cancelación de permisos locales](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/local_approval_broker.py#L137)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Un bloqueo elige qué proceso ejecuta el planificador. La continuidad depende de que ese servicio siga activo.](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60)

#### Fortalezas

- Ofrece buen seguimiento del responsable de cada trabajo.

#### Carencias y Riesgos

- La publicación es preliminar y la ejecución continua depende del modo de instalación.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.8.19](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.19) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 32 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La comparación con 0.8.18 incorpora un asistente web, rutinas que pueden avanzar sin esperar y recuperación de actualizaciones de escritorio.
- **Impacto en la ficha:** Recalificación de 85.10 a 81.55 (-3.55). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.8.19` (2026-12-26) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.19
  - `v0.8.18` (2026-12-26) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.18
  - `v0.8.17` (2026-12-24) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.17
  - `v0.8.16` (2026-12-22) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.16
  - `v0.8.15` (2026-12-19) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.15
  - `v0.8.14` (2026-12-07) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.14
  - `v0.8.13` (2026-12-07) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.13
  - `v0.8.12` (2026-12-07) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.12
  - `v0.8.11` (2026-12-04) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.11
  - `v0.8.10` (2026-12-01) _(pre-release)_ — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.10

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/Anil-matcha/suparagent) · consultado 2026-12-26
- [README de la revisión](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Anil-matcha/suparagent/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Anil-matcha/suparagent/commit/52a19a9237868535da80023732d6687c6f3cbf7c) · consultado 2026-12-26
- [Comparación con 0.8.18](https://github.com/Anil-matcha/suparagent/compare/v0.8.18...v0.8.19) · consultado 2026-12-26
- [Publicación v0.8.19](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.19) · consultado 2026-12-26
- [scheduler_lock.py · L60](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/core/scheduler_lock.py#L60) · consultado 2026-12-26
- [work_dispatcher.py · L290](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/work_dispatcher.py#L290) · consultado 2026-12-26
- [WorkExecutionPanel.tsx · L76](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/frontend/components/chat/WorkExecutionPanel.tsx#L76) · consultado 2026-12-26
- [local_browser_server.py · L134](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/computers/local_browser_server.py#L134) · consultado 2026-12-26
- [user_sandbox_service.py · L97](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/user_sandbox_service.py#L97) · consultado 2026-12-26
- [local_approval_broker.py · L137](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/local_approval_broker.py#L137) · consultado 2026-12-26
- [agent_memory.py · L286](https://github.com/Anil-matcha/suparagent/blob/d14648b5cea8439a2ffc1387c50bea9e71c27e8f/backend/app/services/agent_memory.py#L286) · consultado 2026-12-26
- [Reporte en GitHub #206](https://github.com/Anil-matcha/suparagent/issues/206) · consultado 2026-12-26

---

### #17 · zhayujie/CowAgent (Tier S · 80.95/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `zhayujie-cowagent`
- **Ranking:** #17 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** zhayujie
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/zhayujie/CowAgent
- **Web oficial:** https://cowagent.ai
- [Dossier de investigación](./research/zhayujie-cowagent/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** Web · Linux · macOS · Windows
- **Canales:** WeChat · WhatsApp · Telegram · Discord · Web · Escritorio
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 48,523 estrellas · 10,503 forks · 97 issues abiertos · creado `2022-08-07` · último push `2026-12-26T03:36:34Z`
- **Topics GitHub:** ai, ai-agent, ai-agents, chatgpt-on-wechat, claude, claude-code, codex, cowagent, deepseek, harness, llm, mcp, multi-agent, openai, openclaw, personal-agent, skills
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Mensajería, tareas de fondo y control del PC y del teléfono.
- **Resumen:** Asistente con memoria, programación y delegación. La edición de escritorio permite operar aplicaciones locales y responder a solicitudes desde el chat.
- **Perfil, rutinas y control:** Asistente con archivos diarios y memoria por espacio. Tareas únicas y recurrentes con zona horaria. Tarjeta de confirmación y reanudación.

#### Revisión de código y uso

Código examinado en [2.3.1 · d1a22809](https://github.com/zhayujie/CowAgent/commit/d1a2280953970264888d8aa37a89151842f01a00) del 2026-12-16.
La nota anterior del 2026-12-10 fue **68.45**. La nueva es **80.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 58 | **81** | Reanuda la acción aprobada en un hilo separado y registra si falla. El calendario contempla tareas únicas y periódicas. [Código · L102](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102) |
| Bots y equipo | 90 | **79** | Conserva la sesión raíz al delegar y valida las reglas antes de enviar el encargo. El canal condiciona cómo se dirige el equipo. [Código · L587](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/agent_delegate/agent_delegate.py#L587) |
| Interfaz | 80 | **74** | El chat admite confirmar o rechazar con una tarjeta. El entorno de escritorio incorpora un control para detener la actividad. [Código · L45](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/channel/web/api/chat.py#L45) |
| Uso de PC | 55 | **84** | Ejecuta clics sobre el centro de elementos observados y permite cancelar la operación. Requiere los componentes del escritorio anfitrión. [Código · L271](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/computer/computer_tool.py#L271) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #4477](https://github.com/zhayujie/CowAgent/issues/4477) (2026-12-20, abierto al corte). Se informó que tras un límite de cuota la indexación volvía a empezar. El mantenedor reprodujo el reenvío y enlazó un cambio posterior.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 84 | 15% | 12.60 |
| **Autonomía** | `autonomia` | 81 | 15% | 12.15 |
| **Uso de PC** | `computadora` | 84 | 15% | 12.60 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 83 | 10% | 8.30 |
| **Bots y equipo** | `equipo` | 79 | 10% | 7.90 |
| **Control y permisos** | `confianza` | 83 | 10% | 8.30 |
| **Interfaz** | `producto` | 74 | 15% | 11.10 |
| **Grok Score Total** | `total` | **80.95** | **100%** | **Tier S** (+11.05 puntos para Tier SS) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Un asistente personal responde por varios canales.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Limita los archivos de memoria al espacio de trabajo configurado.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/memory/manager.py#L329)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas únicas y recurrentes con zona horaria](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/scheduler/scheduler_service.py#L286)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Ejecuta clics sobre el centro de elementos observados y permite cancelar la operación. Requiere los componentes del escritorio anfitrión.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/computer/computer_tool.py#L271)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Conserva la sesión raíz al delegar y valida las reglas antes de enviar el encargo. El canal condiciona cómo se dirige el equipo.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/agent_delegate/agent_delegate.py#L587)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Tarjeta de confirmación y reanudación](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Reanuda la acción aprobada en un hilo separado y registra si falla. El calendario contempla tareas únicas y periódicas.](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102)

#### Fortalezas

- La actualización amplía de forma sustancial lo que se puede hacer desde mensajería.

#### Carencias y Riesgos

- Con grandes volúmenes de memoria hay que vigilar si la sincronización llega a completar todos los lotes.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1) · **Fecha:** 2026-12-16 (hace 10 días)
- **Estado:** reciente · **Releases en 90 días:** 5 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La 2.3.1 añade tareas de fondo con aprobación, automatización de PC y teléfono, historial de datos y agentes externos.
- **Impacto en la ficha:** Recalificación de 68.45 a 80.95 (+12.50). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `2.3.1` (2026-12-16) — https://github.com/zhayujie/CowAgent/releases/tag/2.3.1
  - `2.3.0` (2026-11-26) — https://github.com/zhayujie/CowAgent/releases/tag/2.3.0
  - `2.2.2` (2026-10-30) — https://github.com/zhayujie/CowAgent/releases/tag/2.2.2
  - `2.2.1` (2026-10-14) — https://github.com/zhayujie/CowAgent/releases/tag/2.2.1
  - `2.2.0` (2026-09-30) — https://github.com/zhayujie/CowAgent/releases/tag/2.2.0
  - `2.1.9` (2026-09-14) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.9
  - `2.1.8` (2026-09-11) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.8
  - `2.1.7` (2026-08-21) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.7
  - `2.1.6` (2026-08-12) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.6
  - `2.1.5` (2026-07-29) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.5

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/zhayujie/CowAgent) · consultado 2026-12-26
- [README de la revisión](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/zhayujie/CowAgent/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/zhayujie/CowAgent/commit/d174b6c5be77666b5433b650ad324803958062ca) · consultado 2026-12-26
- [Publicación 2.3.1](https://github.com/zhayujie/CowAgent/releases/tag/2.3.1) · consultado 2026-12-26
- [approval.py · L102](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/task/approval.py#L102) · consultado 2026-12-26
- [agent_delegate.py · L587](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/agent_delegate/agent_delegate.py#L587) · consultado 2026-12-26
- [chat.py · L45](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/channel/web/api/chat.py#L45) · consultado 2026-12-26
- [computer_tool.py · L271](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/computer/computer_tool.py#L271) · consultado 2026-12-26
- [scheduler_service.py · L286](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/tools/scheduler/scheduler_service.py#L286) · consultado 2026-12-26
- [manager.py · L331](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/memory/manager.py#L331) · consultado 2026-12-26
- [computer.py · L22](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/channel/web/api/computer.py#L22) · consultado 2026-12-26
- [Reporte en GitHub #4477](https://github.com/zhayujie/CowAgent/issues/4477) · consultado 2026-12-26
- [manager.py · L329](https://github.com/zhayujie/CowAgent/blob/d1a2280953970264888d8aa37a89151842f01a00/agent/memory/manager.py#L329) · consultado 2026-12-26

---

### #18 · openBitFun/OpenBitFun (Tier A · 79.80/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `gcwing-openbitfun`
- **Ranking:** #18 de 43
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** openBitFun
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/openBitFun/OpenBitFun
- **Web oficial:** https://openbitfun.com
- [Dossier de investigación](./research/gcwing-openbitfun/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Telegram · WeChat · Feishu
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 5,139 estrellas · 346 forks · 155 issues abiertos · creado `2026-02-02` · último push `2026-12-26T17:51:36Z`
- **Topics GitHub:** agent-teams, agentic, agentic-os, agentic-runtime, ai-coding, ai-ide, ai-sdk, bitfun, computer-use-agent, cowork, dsh-plugin, openclaw, vibe-coding
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Workspace de agentes con computer-use.
- **Resumen:** Workspace de agentes de escritorio con runtime Rust, capacidades de computer-use y equipos de agentes. Apunta a usuarios que quieren un agente generalista más allá del código.
- **Perfil, rutinas y control:** Sesiones recuperables y memoria de largo plazo. Rutinas configurables desde el entorno. Solicitudes con alcance de sesión.

#### Revisión de código y uso

Código examinado en [v2.0.0-preview.2 · bbb64d0a](https://github.com/openBitFun/OpenBitFun/commit/bbb64d0a043df98692bf3112101d790958df35d0) del 2026-12-25.
La nota anterior del 2026-12-10 fue **73.90**. La nueva es **79.80**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v1.0.13](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 72 | **82** | Comprueba la propiedad del proceso hijo antes de recuperarlo y contempla plazos de espera. El planificador conserva una cola de turnos. [Código · L263](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/coordinator/native_subagent_recovery.rs#L263) |
| Bots y equipo | 55 | **76** | Abre la sesión persistida del subagente y distingue una intervención posterior de la llamada inicial. [Código · L60](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L60) |
| Interfaz | 67 | **74** | Evita abrir una respuesta de navegación obsoleta al cambiar de sesión. Hay fricción documentada en Android. [Código · L34](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L34) |
| Uso de PC | 81 | **87** | Resuelve objetivos por nodo y envía eventos nativos de puntero desde el servicio de escritorio. [Código · L695](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #4297](https://github.com/openBitFun/OpenBitFun/issues/4297) (2026-12-24, abierto al corte). Un reporte del cliente Android 2.0 describe que el teclado tapa el texto que se está escribiendo.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 82 | 15% | 12.30 |
| **Uso de PC** | `computadora` | 87 | 15% | 13.05 |
| **Memoria** | `memoria` | 78 | 10% | 7.80 |
| **Rutinas** | `rutinas` | 78 | 10% | 7.80 |
| **Bots y equipo** | `equipo` | 76 | 10% | 7.60 |
| **Control y permisos** | `confianza` | 74 | 10% | 7.40 |
| **Interfaz** | `producto` | 74 | 15% | 11.10 |
| **Grok Score Total** | `total` | **79.80** | **100%** | **Tier A** (+0.20 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Un subagente configurable recibe identificador, nombre, instrucciones, herramientas y modelo.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/desktop/src/api/custom_agent_api.rs#L281)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Resuelve objetivos por nodo y envía eventos nativos de puntero desde el servicio de escritorio.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Incorpora el resumen guardado de los recuerdos si contiene información y recorta su longitud.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/memories/read_path.rs#L25)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Rutinas configurables desde el entorno](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/scheduler.rs#L1304)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Resuelve objetivos por nodo y envía eventos nativos de puntero desde el servicio de escritorio.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Abre la sesión persistida del subagente y distingue una intervención posterior de la llamada inicial.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L60)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Solicitudes con alcance de sesión](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/cli/src/runtime/approval.rs#L49)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Comprueba la propiedad del proceso hijo antes de recuperarlo y contempla plazos de espera. El planificador conserva una cola de turnos.](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/coordinator/native_subagent_recovery.rs#L263)

#### Fortalezas

- Especialmente útil para controlar aplicaciones gráficas desde un flujo de trabajo de escritorio.

#### Carencias y Riesgos

- La experiencia entre pantallas y los permisos de los agentes secundarios requieren atención.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.0.0-preview.2](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview.2) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 23 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La vista previa unifica paneles de sesión y corrige acciones del acompañante de escritorio. El nombre de la etiqueta identifica el canal preliminar.
- **Impacto en la ficha:** Recalificación de 73.90 a 79.80 (+5.90). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v2.0.0-preview.2` (2026-12-26) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview.2
  - `v2.0.0-preview` (2026-12-17) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview
  - `channel-v2-preview` (2026-12-16) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/channel-v2-preview
  - `v2.0.0-beta.6` (2026-12-16) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.6
  - `v2.0.0-beta.5` (2026-12-14) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.5
  - `v2.0.0-beta.3` (2026-12-10) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.3
  - `v2.0.0-beta.2` (2026-12-07) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.2
  - `v1.0.13` (2026-12-04) — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13
  - `channel-v2-beta` (2026-12-04) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/channel-v2-beta
  - `v2.0.0-beta.1` (2026-12-04) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.1

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/openBitFun/OpenBitFun) · consultado 2026-12-26
- [README de la revisión](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/openBitFun/OpenBitFun/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/openBitFun/OpenBitFun/commit/c9902760a8815f34aeabc32ff9a0d50d9d0136c3) · consultado 2026-12-26
- [Publicación v2.0.0-preview.2](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-preview.2) · consultado 2026-12-26
- [Última estable localizada](https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13) · consultado 2026-12-26
- [native_subagent_recovery.rs · L263](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/coordinator/native_subagent_recovery.rs#L263) · consultado 2026-12-26
- [subagentNavigation.ts · L60](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L60) · consultado 2026-12-26
- [subagentNavigation.ts · L34](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/nsh-ui/src/subagentNavigation.ts#L34) · consultado 2026-12-26
- [pointer_input.rs · L695](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/services/computer-use/src/computer_use/desktop_host/pointer_input.rs#L695) · consultado 2026-12-26
- [scheduler.rs · L1304](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/coordination/scheduler.rs#L1304) · consultado 2026-12-26
- [approval.rs · L49](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/cli/src/runtime/approval.rs#L49) · consultado 2026-12-26
- [Reporte en GitHub #4297](https://github.com/openBitFun/OpenBitFun/issues/4297) · consultado 2026-12-26
- [custom_agent_api.rs · L281](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/apps/desktop/src/api/custom_agent_api.rs#L281) · consultado 2026-12-26
- [read_path.rs · L25](https://github.com/openBitFun/OpenBitFun/blob/bbb64d0a043df98692bf3112101d790958df35d0/src/crates/assembly/core/src/agentic/memories/read_path.rs#L25) · consultado 2026-12-26

---

### #19 · opencrabs/opencrabs (Tier A · 79.70/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `opencrabs-opencrabs`
- **Ranking:** #19 de 43
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** opencrabs
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/opencrabs/opencrabs
- **Web oficial:** https://opencrabs.com
- [Dossier de investigación](./research/opencrabs-opencrabs/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Linux · Windows
- **Canales:** Chat · CLI · Escritorio
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,070 estrellas · 112 forks · 18 issues abiertos · creado `2026-02-14` · último push `2026-12-25T08:17:06Z`
- **Topics GitHub:** agent-orchestration, agentic-ai, agentic-framework, autonomous-agents, harness, harness-framework, open-source, opencrabs, orchestration-framework, recursive-self-improvement, rsi, self-healing, self-learning
- **Revisión editorial:** fecha `2026-12-26` · confianza **70/100**

#### Descripción y evaluación

- **Tagline:** Agente en Rust con terminal, escritorio y sesiones remotas.
- **Resumen:** Agente autónomo de autoalojamiento escrito en Rust que, en un único binario con TUI, CLI y daemon, construye apps y backends, gestiona archivos, investiga y programa tareas, y se conecta a canales de chat como Discord o Telegram. Está pensado para usuarios técnicos que quieren un agente personal persistente sin telemetría ni dependencia de un proveedor.
- **Perfil, rutinas y control:** Perfiles y recuperación de fragmentos de MEMORY.md. Planificador con disparadores y registro de resultados. Autorizaciones ligadas a sesión y solicitud.

#### Revisión de código y uso

Código examinado en [v0.7.0 · 477022df](https://github.com/opencrabs/opencrabs/commit/477022df8185bcd871c611c1fddfa240b5f36173) del 2026-12-25.
La nota anterior del 2026-12-10 fue **77.05**. La nueva es **79.70**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 77 | **81** | Recupera avisos pendientes tras reiniciar e identifica trabajos interrumpidos. Informar del corte no garantiza finalizar el trabajo. [Código · L326](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/agent/service/restart_recovery.rs#L326) |
| Bots y equipo | 82 | **81** | Crea subagentes con un proveedor y estado de ejecución propio. La persistencia del estado facilita el seguimiento. [Código · L712](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/subagent/spawn.rs#L712) |
| Interfaz | 68 | **77** | Envía las decisiones de aprobación a la sesión remota elegida y admite autorizar por turno. [Código · L182](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/gui/remote_approval.rs#L182) |
| Uso de PC | 80 | **70** | Compara capturas de la página para advertir si la acción anterior no cambió el resultado. Solo verifiqué esta capacidad en el navegador. [Código · L142](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142) |

#### Experiencias y reportes públicos

- [Colaborador en GitHub #3562](https://github.com/opencrabs/opencrabs/issues/3562) (2026-12-25, abierto al corte). Un contribuidor describe propuestas de habilidades que el comando de aplicación omite o rechaza.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 82 | 15% | 12.30 |
| **Autonomía** | `autonomia` | 81 | 15% | 12.15 |
| **Uso de PC** | `computadora` | 70 | 15% | 10.50 |
| **Memoria** | `memoria` | 84 | 10% | 8.40 |
| **Rutinas** | `rutinas` | 86 | 10% | 8.60 |
| **Bots y equipo** | `equipo` | 81 | 10% | 8.10 |
| **Control y permisos** | `confianza` | 81 | 10% | 8.10 |
| **Interfaz** | `producto` | 77 | 15% | 11.55 |
| **Grok Score Total** | `total` | **79.70** | **100%** | **Tier A** (+0.30 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los perfiles separan al agente principal de los ayudantes.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Compara capturas de la página para advertir si la acción anterior no cambió el resultado. Solo verifiqué esta capacidad en el navegador.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Perfiles y recuperación de fragmentos de MEMORY.md](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/memory_recall.rs#L149)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Planificador con disparadores y registro de resultados](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/cron/scheduler.rs#L768)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Compara capturas de la página para advertir si la acción anterior no cambió el resultado. Solo verifiqué esta capacidad en el navegador.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Crea subagentes con un proveedor y estado de ejecución propio. La persistencia del estado facilita el seguimiento.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/subagent/spawn.rs#L712)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Autorizaciones ligadas a sesión y solicitud](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/gui/remote_approval.rs#L182)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Recupera avisos pendientes tras reiniciar e identifica trabajos interrumpidos. Informar del corte no garantiza finalizar el trabajo.](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/agent/service/restart_recovery.rs#L326)

#### Fortalezas

- Buen candidato para automatización remota con recuperación de avisos y memoria consultable.

#### Carencias y Riesgos

- El mecanismo de aplicar mejoras propuestas todavía presenta casos sin resolver.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.7.0](https://github.com/opencrabs/opencrabs/releases/tag/v0.7.0) · **Fecha:** 2026-12-25 (hace 1 días)
- **Estado:** activo · **Releases en 90 días:** 11 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Las conversaciones remotas se abren en paneles separados y admiten acciones sobre el equipo enlazado desde el escritorio.
- **Impacto en la ficha:** Recalificación de 77.05 a 79.70 (+2.65). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.7.0` (2026-12-25) — https://github.com/opencrabs/opencrabs/releases/tag/v0.7.0
  - `v0.6.2` (2026-12-06) — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.2
  - `v0.6.1` (2026-11-28) — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.1
  - `v0.6.0` (2026-11-15) — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.0
  - `v0.5.15` (2026-10-27) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.15
  - `v0.5.14` (2026-10-25) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.14
  - `v0.5.13` (2026-10-24) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.13
  - `v0.5.12` (2026-10-21) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.12
  - `v0.5.11` (2026-10-16) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.11
  - `v0.5.10` (2026-10-16) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.10

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/opencrabs/opencrabs) · consultado 2026-12-26
- [README de la revisión](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/LICENSE.md) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/opencrabs/opencrabs/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/opencrabs/opencrabs/commit/477022df8185bcd871c611c1fddfa240b5f36173) · consultado 2026-12-26
- [Publicación v0.7.0](https://github.com/opencrabs/opencrabs/releases/tag/v0.7.0) · consultado 2026-12-26
- [restart_recovery.rs · L326](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/agent/service/restart_recovery.rs#L326) · consultado 2026-12-26
- [spawn.rs · L712](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/subagent/spawn.rs#L712) · consultado 2026-12-26
- [remote_approval.rs · L182](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/gui/remote_approval.rs#L182) · consultado 2026-12-26
- [screenshot.rs · L142](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/tools/browser/screenshot.rs#L142) · consultado 2026-12-26
- [scheduler.rs · L768](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/cron/scheduler.rs#L768) · consultado 2026-12-26
- [memory_recall.rs · L149](https://github.com/opencrabs/opencrabs/blob/477022df8185bcd871c611c1fddfa240b5f36173/src/brain/memory_recall.rs#L149) · consultado 2026-12-26
- [Colaborador en GitHub #3562](https://github.com/opencrabs/opencrabs/issues/3562) · consultado 2026-12-26

---

### #20 · Fei-Craft/DS-Bot (Tier A · 79.50/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `fei2411-ds-bot`
- **Ranking:** #20 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** Fei-Craft
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/Fei-Craft/DS-Bot
- **Web oficial:** https://github.com/Fei-Craft/DS-Bot
- [Dossier de investigación](./research/fei2411-ds-bot/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web · Android
- **Canales:** Chat · Telegram · Discord · Slack · WeChat · Feishu · DingTalk
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 11,056 estrellas · 1,146 forks · 846 issues abiertos · creado `2026-10-07` · último push `2026-12-26T22:26:55Z`
- **Topics GitHub:** bot, deepseek-harness, dsh-plugin, multi-agent
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Bots de larga vida sobre DeepSeek Harness.
- **Resumen:** App de escritorio y Android open source sobre DeepSeek Harness (Fei-Craft/DS-Bot) para crear bots y chats grupales con memoria, navegador aislado por bot, computer use, tareas asíncronas en segundo plano, 25+ CLIs locales (incluido Antigravity), aprobaciones e integración IM.
- **Perfil, rutinas y control:** Bots con memoria y archivo de grupo. Horarios asociados al grupo. Reanudación tras la decisión sobre una acción.

#### Revisión de código y uso

Código examinado en [v0.4.16-alpha.12 · 5287dc86](https://github.com/Fei-Craft/DS-Bot/commit/5287dc8654a4c1dbf2342aa6241e7943c5b40340) del 2026-12-26.
La nota anterior del 2026-12-10 fue **74.85**. La nueva es **79.50**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v0.4.15](https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.15).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 70 | **79** | Impide operar ciertas rutinas si la información del grupo está bloqueada y limita la espera para programarlas. [Código · L414](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/schedules.js#L414) |
| Bots y equipo | 90 | **85** | Comprueba solapamientos entre encargos y vuelve a activar el planificador. También contabiliza esperas sin progreso. [Código · L1268](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/handoffs.js#L1268) |
| Interfaz | 68 | **72** | Permite seguir la pila de subagentes e identificar el turno actual. Las decisiones extensas en móvil necesitan especial atención. [Código · L60](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/app/ui/src/subagent-viewer.js#L60) |
| Uso de PC | 79 | **77** | Mantiene una cola de operaciones de navegador por cliente y corta la espera si la aplicación de escritorio no contesta. [Código · L165](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/browser.js#L165) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #4751](https://github.com/Fei-Craft/DS-Bot/issues/4751) (2026-12-26, abierto al corte). En 0.4.15 desde Android se describieron botones de permiso fuera de pantalla. No se confirmó que la alfa mantenga ese problema.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 84 | 15% | 12.60 |
| **Autonomía** | `autonomia` | 79 | 15% | 11.85 |
| **Uso de PC** | `computadora` | 77 | 15% | 11.55 |
| **Memoria** | `memoria` | 83 | 10% | 8.30 |
| **Rutinas** | `rutinas` | 80 | 10% | 8.00 |
| **Bots y equipo** | `equipo` | 85 | 10% | 8.50 |
| **Control y permisos** | `confianza` | 79 | 10% | 7.90 |
| **Interfaz** | `producto` | 72 | 15% | 10.80 |
| **Grok Score Total** | `total` | **79.50** | **100%** | **Tier A** (+0.50 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los bots se identifican en conversaciones individuales y de grupo.](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Mantiene una cola de operaciones de navegador por cliente y corta la espera si la aplicación de escritorio no contesta.](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/browser.js#L165)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Bots con memoria y archivo de grupo](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/memory.js#L522)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Horarios asociados al grupo](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/schedules.js#L414)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Mantiene una cola de operaciones de navegador por cliente y corta la espera si la aplicación de escritorio no contesta.](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/browser.js#L165)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Comprueba solapamientos entre encargos y vuelve a activar el planificador. También contabiliza esperas sin progreso.](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/handoffs.js#L1268)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Reanudación tras la decisión sobre una acción](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/approvals.js#L798)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Impide operar ciertas rutinas si la información del grupo está bloqueada y limita la espera para programarlas.](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/schedules.js#L414)

#### Fortalezas

- Potente para seguir trabajos grupales con varios niveles de delegación.

#### Carencias y Riesgos

- El control desde el teléfono depende del cliente y de la versión de DeepSeek Harness.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.4.16-alpha.12](https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.12) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 71 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La versión alfa actualiza agentes locales y conexiones de control remoto y cancela solicitudes pendientes al retirar miembros.
- **Impacto en la ficha:** Recalificación de 74.85 a 79.50 (+4.65). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.4.16-alpha.12` (2026-12-26) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.12
  - `v0.4.16-alpha.11` (2026-12-25) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.11
  - `v0.4.16-alpha.10` (2026-12-25) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.10
  - `v0.4.16-alpha.9` (2026-12-24) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.9
  - `v0.4.16-alpha.8` (2026-12-24) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.8
  - `v0.4.16-alpha.7` (2026-12-23) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.7
  - `v0.4.16-alpha.6` (2026-12-23) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.6
  - `v0.4.16-alpha.5` (2026-12-22) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.5
  - `v0.4.16-alpha.4` (2026-12-22) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.4
  - `v0.4.16-alpha.3` (2026-12-22) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.3

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/Fei-Craft/DS-Bot) · consultado 2026-12-26
- [README de la revisión](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Fei-Craft/DS-Bot/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Fei-Craft/DS-Bot/commit/e818174f1d48b06150989ee21239c2ed5bf05e66) · consultado 2026-12-26
- [Publicación v0.4.16-alpha.12](https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.16-alpha.12) · consultado 2026-12-26
- [Última estable localizada](https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.15) · consultado 2026-12-26
- [schedules.js · L414](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/schedules.js#L414) · consultado 2026-12-26
- [handoffs.js · L1268](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/handoffs.js#L1268) · consultado 2026-12-26
- [subagent-viewer.js · L60](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/app/ui/src/subagent-viewer.js#L60) · consultado 2026-12-26
- [browser.js · L165](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/browser.js#L165) · consultado 2026-12-26
- [approvals.js · L798](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/approvals.js#L798) · consultado 2026-12-26
- [memory.js · L522](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/host/memory.js#L522) · consultado 2026-12-26
- [computer.js · L758](https://github.com/Fei-Craft/DS-Bot/blob/5287dc8654a4c1dbf2342aa6241e7943c5b40340/ds-bot/src/client/computer.js#L758) · consultado 2026-12-26
- [Reporte en GitHub #4751](https://github.com/Fei-Craft/DS-Bot/issues/4751) · consultado 2026-12-26

---

### #21 · androoAGI/starnet (Tier A · 79.25/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `androoagi-starnet`
- **Ranking:** #21 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** androoAGI
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/androoAGI/starnet
- **Web oficial:** https://github.com/androoAGI/starnet-releases/releases/latest
- [Dossier de investigación](./research/androoagi-starnet/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Chat · Telegram · Discord · Slack · Signal · Matrix
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,135 estrellas · 461 forks · 122 issues abiertos · creado `2026-06-14` · último push `2026-12-09T05:57:33Z`
- **Topics GitHub:** agent-harness, ai, ai-agents, byok, desktop-app, game-ui, llm, local-first, multi-agent, openrouter, pixel-art, tauri
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Una tripulación de agentes en tu escritorio.
- **Resumen:** StarNet es una app de escritorio local-first donde creas una tripulación de agentes de IA con clases, roles, memoria y permisos propios, y la ves trabajar de verdad con modelos y herramientas reales dentro de una estación pixel-art. Está pensada para usuarios técnicos que quieren un equipo multiagente en su propia máquina con su clave (BYOK).
- **Perfil, rutinas y control:** Tripulantes con memoria y preferencias en disco. Recetas y turnos periódicos. Alcance limitado de la autorización remota.

#### Revisión de código y uso

Código examinado en [v0.16.0 · 9e6b45c9](https://github.com/androoAGI/starnet/commit/9e6b45c9d78dc24815656131853732ffc798b7ee) del 2026-12-09.
La nota anterior del 2026-12-10 fue **77.45**. La nueva es **79.25**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 70 | **81** | Exige aclarar efectos inciertos antes de continuar y contempla una recuperación diferente para lecturas. Es una distinción útil tras un fallo. [Código · L50](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/run-recovery.js#L50) |
| Bots y equipo | 90 | **83** | Conserva la generación de cada ayudante y detecta trabajadores que dejan de responder. [Código · L581](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/subagents.js#L581) |
| Interfaz | 64 | **76** | La aprobación remota reduce a un solo uso ciertos permisos de sesión. El calendario ayuda a entender el gasto por agente. [Código · L84](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/remote/approvals.js#L84) |
| Uso de PC | 79 | **73** | Envía eventos de teclado al navegador y permite adjuntar Chrome. Requiere una sesión preparada para ese modo. [Código · L3228](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228) |

#### Experiencias y reportes públicos

- [Prueba de Julian Goldie](https://juliangoldie.com/starnet-ai-agent/). El autor probó agentes separados por salas y observó que cada uno genera su propio consumo. Es una reseña entusiasta sin medición comparativa.
- [Reporte en GitHub #237](https://github.com/androoAGI/starnet/issues/237) (2026-12-26, abierto al corte). Un usuario de Windows con 0.16.0 señala que una rutina sin trabajo pendiente queda registrada de forma inesperada.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 81 | 15% | 12.15 |
| **Autonomía** | `autonomia` | 81 | 15% | 12.15 |
| **Uso de PC** | `computadora` | 73 | 15% | 10.95 |
| **Memoria** | `memoria` | 82 | 10% | 8.20 |
| **Rutinas** | `rutinas` | 77 | 10% | 7.70 |
| **Bots y equipo** | `equipo` | 83 | 10% | 8.30 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 76 | 15% | 11.40 |
| **Grok Score Total** | `total` | **79.25** | **100%** | **Tier A** (+0.75 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada tripulante tiene clase y personalidad configurables.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Envía eventos de teclado al navegador y permite adjuntar Chrome. Requiere una sesión preparada para ese modo.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Tripulantes con memoria y preferencias en disco](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/feedbackmemory.js#L136)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Recetas y turnos periódicos](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Envía eventos de teclado al navegador y permite adjuntar Chrome. Requiere una sesión preparada para ese modo.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Conserva la generación de cada ayudante y detecta trabajadores que dejan de responder.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/subagents.js#L581)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Alcance limitado de la autorización remota](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/remote/approvals.js#L84)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Exige aclarar efectos inciertos antes de continuar y contempla una recuperación diferente para lecturas. Es una distinción útil tras un fallo.](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/run-recovery.js#L50)

#### Fortalezas

- Destaca la distinción entre repetir una lectura y repetir una acción con efectos externos.

#### Carencias y Riesgos

- La actividad mostrada por el panel puede requerir comprobar el resultado real de una rutina.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.16.0](https://github.com/androoAGI/starnet/releases/tag/v0.16.0) · **Fecha:** 2026-12-09 (hace 17 días)
- **Estado:** reciente · **Releases en 90 días:** 14 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Mantiene la versión anterior, con calendario de consumo y organización por tarjetas en configuración y expedientes.
- **Impacto en la ficha:** Recalificación de 77.45 a 79.25 (+1.80). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.16.0` (2026-12-09) — https://github.com/androoAGI/starnet/releases/tag/v0.16.0
  - `v0.15.5` (2026-11-30) — https://github.com/androoAGI/starnet/releases/tag/v0.15.5
  - `v0.15.4` (2026-11-20) — https://github.com/androoAGI/starnet/releases/tag/v0.15.4
  - `v0.15.3` (2026-11-19) — https://github.com/androoAGI/starnet/releases/tag/v0.15.3
  - `v0.15.0` (2026-11-07) — https://github.com/androoAGI/starnet/releases/tag/v0.15.0
  - `v0.14.2` (2026-10-31) — https://github.com/androoAGI/starnet/releases/tag/v0.14.2
  - `v0.14.1` (2026-10-26) — https://github.com/androoAGI/starnet/releases/tag/v0.14.1
  - `v0.14.0` (2026-10-25) — https://github.com/androoAGI/starnet/releases/tag/v0.14.0
  - `v0.13.5` (2026-10-16) — https://github.com/androoAGI/starnet/releases/tag/v0.13.5
  - `v0.13.3` (2026-10-13) — https://github.com/androoAGI/starnet/releases/tag/v0.13.3

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/androoAGI/starnet) · consultado 2026-12-26
- [README de la revisión](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/androoAGI/starnet/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/androoAGI/starnet/commit/9e6b45c9d78dc24815656131853732ffc798b7ee) · consultado 2026-12-26
- [Publicación v0.16.0](https://github.com/androoAGI/starnet/releases/tag/v0.16.0) · consultado 2026-12-26
- [run-recovery.js · L50](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/run-recovery.js#L50) · consultado 2026-12-26
- [subagents.js · L581](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/subagents.js#L581) · consultado 2026-12-26
- [approvals.js · L84](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/remote/approvals.js#L84) · consultado 2026-12-26
- [browser.js · L3228](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/tools/builtin/browser.js#L3228) · consultado 2026-12-26
- [feedbackmemory.js · L136](https://github.com/androoAGI/starnet/blob/9e6b45c9d78dc24815656131853732ffc798b7ee/sidecar/feedbackmemory.js#L136) · consultado 2026-12-26
- [Prueba de Julian Goldie](https://juliangoldie.com/starnet-ai-agent/) · consultado 2026-12-26
- [Reporte en GitHub #237](https://github.com/androoAGI/starnet/issues/237) · consultado 2026-12-26

---

### #22 · ForeactLabs/OpenExecutive (Tier A · 78.55/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `sentelabsai-openexecutive`
- **Ranking:** #22 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** ForeactLabs
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/ForeactLabs/OpenExecutive
- **Web oficial:** https://openexecutive.ai
- [Dossier de investigación](./research/sentelabsai-openexecutive/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web
- **Canales:** Chat · Email · Slack · Telegram · Discord · Google Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 5,927 estrellas · 652 forks · 18 issues abiertos · creado `2026-06-11` · último push `2026-12-22T23:38:24Z`
- **Topics GitHub:** ai, anthropic, claude, fastapi, llm, multi-agent, nextjs, python, rag, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Un equipo ejecutivo de agentes.
- **Resumen:** Equipo ejecutivo open source (ahora bajo ForeactLabs) con una voz unificada, memoria episódica en SQLite, scheduler integrado, aprobaciones por montos/reglas, extensión de Chrome para operar webs e integraciones con Slack, Google Chat, Email, Google Workspace, Microsoft 365 y MCP.
- **Perfil, rutinas y control:** Ejecutivo con memoria episódica y revisores. Flujos reanudables con pausa y límite de intentos. Alerta con identidad de quien aprueba.

#### Revisión de código y uso

Código examinado en [v0.8.8 · 217957cb](https://github.com/ForeactLabs/OpenExecutive/commit/217957cba650cd9090799bcf15699feff8a04226) del 2026-12-19.
La nota anterior del 2026-12-10 fue **80.25**. La nueva es **78.55**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **83** | Busca trabajos a la espera de resultados y limita los intentos para reanudarlos. Respeta la pausa del ejecutivo. [Código · L393](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/workflows/resumer.py#L393) |
| Bots y equipo | 90 | **81** | Reúne revisores por especialidad y completa el comité si faltan perfiles. Las decisiones se concentran en el ejecutivo. [Código · L64](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/orchestrator/committee.py#L64) |
| Interfaz | 73 | **78** | La solicitud incluye un enlace para seguir la ejecución y un estado visible durante la espera. [Código · L45](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/ui/src/lib/approvals.ts#L45) |
| Uso de PC | 66 | **62** | Encola pasos del navegador y recibe capturas por una conexión intermediaria. No acredité control general de aplicaciones nativas. [Código · L229](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/browser/relay.py#L229) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #661](https://github.com/ForeactLabs/OpenExecutive/issues/661) (2026-10-30, cerrado al corte). Una prueba con Gemini 3 y OpenRouter encontró que el flujo terminaba tras la primera herramienta. El informe se cerró en octubre.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 80 | 15% | 12.00 |
| **Autonomía** | `autonomia` | 83 | 15% | 12.45 |
| **Uso de PC** | `computadora` | 62 | 15% | 9.30 |
| **Memoria** | `memoria` | 81 | 10% | 8.10 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Bots y equipo** | `equipo` | 81 | 10% | 8.10 |
| **Control y permisos** | `confianza` | 85 | 10% | 8.50 |
| **Interfaz** | `producto` | 78 | 15% | 11.70 |
| **Grok Score Total** | `total` | **78.55** | **100%** | **Tier A** (+1.45 puntos para Tier S) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Un ejecutivo central coordina revisores especializados.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Reúne hechos, cálculos, lecciones, notas y habilidades por persona.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/memory/changes.py#L212)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Flujos reanudables con pausa y límite de intentos](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Encola pasos del navegador y recibe capturas por una conexión intermediaria. No acredité control general de aplicaciones nativas.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/browser/relay.py#L229)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Reúne revisores por especialidad y completa el comité si faltan perfiles. Las decisiones se concentran en el ejecutivo.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/orchestrator/committee.py#L64)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Alerta con identidad de quien aprueba](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/ui/src/lib/approvals.ts#L45)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Busca trabajos a la espera de resultados y limita los intentos para reanudarlos. Respeta la pausa del ejecutivo.](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/workflows/resumer.py#L393)

#### Fortalezas

- Encaja bien con procesos que requieren dictamen y aprobación antes de ejecutarse.

#### Carencias y Riesgos

- La compatibilidad del modelo y la extensión de navegador condicionan los flujos más largos.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.8.8](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.8) · **Fecha:** 2026-12-19 (hace 7 días)
- **Estado:** activo · **Releases en 90 días:** 40 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Ajusta los recordatorios, filtra los avisos que realmente requieren intervención y vincula los trabajos Python con su turno.
- **Impacto en la ficha:** Recalificación de 80.25 a 78.55 (-1.70). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.8.8` (2026-12-19) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.8
  - `v0.8.7` (2026-12-14) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.7
  - `v0.8.6` (2026-12-13) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.6
  - `v0.8.5` (2026-12-10) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.5
  - `v0.8.4` (2026-12-09) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.4
  - `v0.8.3` (2026-12-05) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.3
  - `v0.8.2` (2026-12-03) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.2
  - `v0.8.1` (2026-12-01) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.1
  - `v0.8.0` (2026-11-27) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.0
  - `v0.7.8` (2026-11-24) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.8

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/ForeactLabs/OpenExecutive) · consultado 2026-12-26
- [README de la revisión](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/ForeactLabs/OpenExecutive/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/ForeactLabs/OpenExecutive/commit/f35f807942098dc1b0f663c5b2143e3c2b139811) · consultado 2026-12-26
- [Publicación v0.8.8](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.8) · consultado 2026-12-26
- [resumer.py · L393](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/workflows/resumer.py#L393) · consultado 2026-12-26
- [committee.py · L64](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/orchestrator/committee.py#L64) · consultado 2026-12-26
- [approvals.ts · L45](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/ui/src/lib/approvals.ts#L45) · consultado 2026-12-26
- [relay.py · L229](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/browser/relay.py#L229) · consultado 2026-12-26
- [approvals.py · L133](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/alerts/approvals.py#L133) · consultado 2026-12-26
- [Reporte en GitHub #661](https://github.com/ForeactLabs/OpenExecutive/issues/661) · consultado 2026-12-26
- [changes.py · L212](https://github.com/ForeactLabs/OpenExecutive/blob/217957cba650cd9090799bcf15699feff8a04226/packages/core/openexecutive/memory/changes.py#L212) · consultado 2026-12-26

---

### #23 · clawboo/clawboo (Tier A · 78.40/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `clawboo`
- **Ranking:** #23 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** clawboo
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/clawboo/clawboo
- **Web oficial:** https://www.claw.boo
- [Dossier de investigación](./research/clawboo/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Web
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 177 estrellas · 45 forks · 7 issues abiertos · creado `2026-02-18` · último push `2026-12-24T08:00:38Z`
- **Topics GitHub:** agent-framework, agent-harness, agent-orchestration, agentic-ai, agents, ai, ai-agents, autonomous-agents, claude, clawboo, developer-tools, llm, llm-agents, multi-agent, nodejs, open-source, openclaw, react, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **65/100**

#### Descripción y evaluación

- **Tagline:** Coordinación de equipos de agentes con memoria compartida.
- **Resumen:** Estudio open source para desplegar equipos de agentes con un jefe que reparte tareas, memoria compartida, rutinas, conectores y aprobaciones; los agentes corren sobre Claude Code, Codex, Hermes, OpenClaw o el runtime propio.
- **Perfil, rutinas y control:** Agentes y memoria del equipo. Horarios administrados por el servidor. Caducidad de solicitudes pendientes.

#### Revisión de código y uso

Código examinado en [main · 9e0c87d2](https://github.com/clawboo/clawboo/commit/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d) del 2026-12-24.
La nota anterior del 2026-12-10 fue **81.00**. La nueva es **78.40**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **77** | Retira solicitudes de aprobación caducadas. El servidor conserva las rutinas y puede volver a activarlas. [Código · L55](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55) |
| Bots y equipo | 90 | **84** | Recorre los vínculos de delegación para detectar ciclos antes de devolver el trabajo. [Código · L39](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/packages/board-core/src/handOffCycle.ts#L39) |
| Interfaz | 70 | **78** | Distingue acciones de envío o destrucción y permite desplegar detalles antes de autorizar. [Código · L95](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/src/features/approvals/ToolApprovalCard.tsx#L95) |
| Uso de PC | 78 | **74** | El servidor gestiona el control de equipos vinculados y su desconexión. La capacidad efectiva depende del entorno conectado. [Código · L457](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457) |

#### Experiencias y reportes públicos

- [Colaborador en GitHub #95](https://github.com/clawboo/clawboo/issues/95) (2026-07-24, cerrado al corte). Un contribuidor describió pérdida de datos al pulsar Escape en una ventana con selector. Es un antecedente cerrado de agosto.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 79 | 15% | 11.85 |
| **Autonomía** | `autonomia` | 77 | 15% | 11.55 |
| **Uso de PC** | `computadora` | 74 | 15% | 11.10 |
| **Memoria** | `memoria` | 78 | 10% | 7.80 |
| **Rutinas** | `rutinas` | 79 | 10% | 7.90 |
| **Bots y equipo** | `equipo` | 84 | 10% | 8.40 |
| **Control y permisos** | `confianza` | 81 | 10% | 8.10 |
| **Interfaz** | `producto` | 78 | 15% | 11.70 |
| **Grok Score Total** | `total` | **78.40** | **100%** | **Tier A** (+1.60 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Hay responsables y compañeros diferenciados dentro del equipo.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [El servidor gestiona el control de equipos vinculados y su desconexión. La capacidad efectiva depende del entorno conectado.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Consulta hechos y procedimientos en el ámbito solicitado.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/memory.ts#L115)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Horarios administrados por el servidor](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/schedules.ts#L283)
- ✅ **Apps reales** (`apps`, peso 14):
  - [El servidor gestiona el control de equipos vinculados y su desconexión. La capacidad efectiva depende del entorno conectado.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Recorre los vínculos de delegación para detectar ciclos antes de devolver el trabajo.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/packages/board-core/src/handOffCycle.ts#L39)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Caducidad de solicitudes pendientes](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Retira solicitudes de aprobación caducadas. El servidor conserva las rutinas y puede volver a activarlas.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55)

#### Fortalezas

- Interesante para montar equipos que se pasan tareas sin formar bucles.

#### Carencias y Riesgos

- Parte del código examinado es posterior al último paquete publicado.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [clawboo@0.9.2](https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2) · **Fecha:** 2026-11-26 (hace 30 días)
- **Estado:** reciente · **Releases en 90 días:** 8 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La última publicación identifica cada entrada para evitar turnos duplicados. También se revisó la rama posterior de diciembre.
- **Impacto en la ficha:** Recalificación de 81.00 a 78.40 (-2.60). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `clawboo@0.9.2` (2026-11-26) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2
  - `clawboo@0.9.1` (2026-11-19) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.1
  - `clawboo@0.9.0` (2026-11-17) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.0
  - `clawboo@0.8.0` (2026-11-16) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.8.0
  - `clawboo@0.7.0` (2026-11-14) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.7.0
  - `clawboo@0.6.0` (2026-11-04) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.6.0
  - `clawboo@0.5.0` (2026-10-21) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.5.0
  - `clawboo@0.4.0` (2026-09-28) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.4.0
  - `clawboo@0.3.1` (2026-07-20) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.3.1
  - `clawboo@0.3.0` (2026-07-15) — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.3.0

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/clawboo/clawboo) · consultado 2026-12-26
- [README de la revisión](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/clawboo/clawboo/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/clawboo/clawboo/commit/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d) · consultado 2026-12-26
- [Publicación clawboo@0.9.2](https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2) · consultado 2026-12-26
- [approvalReaper.ts · L55](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55) · consultado 2026-12-26
- [handOffCycle.ts · L39](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/packages/board-core/src/handOffCycle.ts#L39) · consultado 2026-12-26
- [ToolApprovalCard.tsx · L95](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/src/features/approvals/ToolApprovalCard.tsx#L95) · consultado 2026-12-26
- [computer.ts · L457](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457) · consultado 2026-12-26
- [schedules.ts · L283](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/schedules.ts#L283) · consultado 2026-12-26
- [Colaborador en GitHub #95](https://github.com/clawboo/clawboo/issues/95) · consultado 2026-12-26
- [memory.ts · L115](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/memory.ts#L115) · consultado 2026-12-26

---

### #24 · emplio-app/emplio (Tier A · 77.95/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `emplio-app-emplio`
- **Ranking:** #24 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** emplio-app
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/emplio-app/emplio
- **Web oficial:** https://github.com/emplio-app/emplio
- [Dossier de investigación](./research/emplio-app-emplio/dossier.md)
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · Linux · macOS · Windows
- **Canales:** Chat web · Telegram · WhatsApp · Escritorio
- **Modelos compatibles:** OpenRouter
- **Estadísticas GitHub:** 23 estrellas · 3 forks · 57 issues abiertos · creado `2026-11-07` · último push `2026-12-26T18:44:12Z`
- **Topics GitHub:** agentic-ai, ai-agent, ai-agents, ai-assistant, ai-employee, automation, business-automation, docker, llm, open-source, openrouter, self-hosted, small-business, telegram-bot, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **70/100**

#### Descripción y evaluación

- **Tagline:** Un agente gestor para toda la empresa
- **Resumen:** Empleado digital compartido para agencias y firmas. Atiende a varios usuarios, conserva conocimiento de clientes y distribuye trabajo a roles especializados que devuelven sus resultados al gestor.
- **Perfil, rutinas y control:** Roles y conocimiento sobre clientes compartidos. Trabajos en segundo plano y avisos de finalización. Resultado de la acción separado del permiso.

#### Revisión de código y uso

Código examinado en [v1.4.79 · e8dcc80f](https://github.com/emplio-app/emplio/commit/e8dcc80f0e85bef55f740fd28d0db12f75f76383) del 2026-12-26.
La nota anterior del 2026-12-10 fue **82.10**. La nueva es **77.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 84 | **78** | Reúne informes de trabajos que terminaron después de la respuesta y vuelve a ponerlos a disposición del gestor. [Código · L232](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L232) |
| Bots y equipo | 85 | **80** | Resuelve el responsable entre agentes activos y conserva un trabajo por agente en cada conversación. [Código · L940](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L940) |
| Interfaz | 68 | **76** | Distingue la autorización concedida de la acción que terminó fallando. Evita confundir permiso con éxito. [Código · L124](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/frontend/src/components/chat/approval-card.tsx#L124) |
| Uso de PC | 85 | **74** | Controla comandos, archivos y el despertar del entorno remoto. El navegador alojado tiene un ciclo de vida separado. [Código · L44](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/computer.ts#L44) |

#### Experiencias y reportes públicos

- [Colaborador en GitHub #542](https://github.com/emplio-app/emplio/issues/542) (2026-12-14, abierto al corte). Un contribuidor trasladó que las vistas previas de PDF y Office podían verse borrosas hasta reabrir el panel.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 81 | 15% | 12.15 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Uso de PC** | `computadora` | 74 | 15% | 11.10 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 79 | 10% | 7.90 |
| **Bots y equipo** | `equipo` | 80 | 10% | 8.00 |
| **Control y permisos** | `confianza` | 77 | 10% | 7.70 |
| **Interfaz** | `producto` | 76 | 15% | 11.40 |
| **Grok Score Total** | `total` | **77.95** | **100%** | **Tier A** (+2.05 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El gestor asigna trabajo a especialistas de la organización.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Controla comandos, archivos y el despertar del entorno remoto. El navegador alojado tiene un ciclo de vida separado.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/computer.ts#L44)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Filtra los archivos de conocimiento del espacio según los permisos del usuario.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/knowledge.ts#L43)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Trabajos en segundo plano y avisos de finalización](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Controla comandos, archivos y el despertar del entorno remoto. El navegador alojado tiene un ciclo de vida separado.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/computer.ts#L44)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Resuelve el responsable entre agentes activos y conserva un trabajo por agente en cada conversación.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L940)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Resultado de la acción separado del permiso](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/frontend/src/components/chat/approval-card.tsx#L124)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Reúne informes de trabajos que terminaron después de la respuesta y vuelve a ponerlos a disposición del gestor.](https://github.com/emplio-app/emplio/blob/e8dcc80f0e85bef55f740fd28d0db12f75f76383/backend/src/jobs.ts#L232)

#### Fortalezas

- Resulta conveniente para equipos que centralizan encargos de clientes.

#### Carencias y Riesgos

- No hay suficiente evidencia externa para estimar su comportamiento con varias personas trabajando a la vez.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.4.79](https://github.com/emplio-app/emplio/releases/tag/v1.4.79) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 141 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Añade una opción visible para reconectar aplicaciones y refleja en el panel la desvinculación de WhatsApp desde el teléfono.
- **Impacto en la ficha:** Recalificación de 82.10 a 77.95 (-4.15). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v1.4.79` (2026-12-26) — https://github.com/emplio-app/emplio/releases/tag/v1.4.79
  - `v1.4.78` (2026-12-26) — https://github.com/emplio-app/emplio/releases/tag/v1.4.78
  - `v1.4.77` (2026-12-26) — https://github.com/emplio-app/emplio/releases/tag/v1.4.77
  - `v1.4.76` (2026-12-25) — https://github.com/emplio-app/emplio/releases/tag/v1.4.76
  - `v1.4.75` (2026-12-15) — https://github.com/emplio-app/emplio/releases/tag/v1.4.75
  - `v1.4.74` (2026-12-14) — https://github.com/emplio-app/emplio/releases/tag/v1.4.74
  - `v1.4.73` (2026-12-13) — https://github.com/emplio-app/emplio/releases/tag/v1.4.73
  - `v1.4.72` (2026-12-13) — https://github.com/emplio-app/emplio/releases/tag/v1.4.72
  - `v1.4.71` (2026-12-12) — https://github.com/emplio-app/emplio/releases/tag/v1.4.71
  - `v1.4.70` (2026-12-12) — https://github.com/emplio-app/emplio/releases/tag/v1.4.70

#### Fuentes de código, documentación y experiencias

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

### #25 · cosmicstack-labs/mercury-agent (Tier A · 77.80/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `cosmicstack-labs-mercury-agent`
- **Ranking:** #25 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** cosmicstack-labs
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/cosmicstack-labs/mercury-agent
- **Web oficial:** https://mercuryagent.sh/
- [Dossier de investigación](./research/cosmicstack-labs-mercury-agent/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · WhatsApp · Telegram · Slack · Discord · Signal · Voz
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 4,365 estrellas · 455 forks · 41 issues abiertos · creado `2026-04-20` · último push `2026-12-26T21:58:58Z`
- **Topics GitHub:** ai-agent, ai-assistant, llm
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Asistente y equipo de bots autoalojado.
- **Resumen:** Agente personal local con herramientas endurecidas por permisos, presupuestos de tokens y acceso multicanal (CLI, Telegram), diseñado para correr 24/7 pidiendo aprobación antes de actuar. Su público es el usuario técnico que quiere un asistente persistente en su propia máquina.
- **Perfil, rutinas y control:** Recuerdos enlazados a personas. Horarios almacenados por el servicio. Permiso puntual o recurrente por bot.

#### Revisión de código y uso

Código examinado en [v1.5.7 · 1c583868](https://github.com/cosmicstack-labs/mercury-agent/commit/1c583868048e1c200630c69be36fca48139d56cd) del 2026-12-24.
La nota anterior del 2026-12-10 fue **82.40**. La nueva es **77.80**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **79** | Recupera horarios persistidos y registra el resultado de cada ejecución. El proceso en segundo plano sigue siendo un punto crítico. [Código · L282](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282) |
| Bots y equipo | 90 | **76** | El supervisor crea ayudantes con herramientas acotadas. Es más claro el reparto de subtareas que la coordinación prolongada. [Código · L25](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/subagents/delegate-task.ts#L25) |
| Interfaz | 73 | **79** | La tarjeta distingue permiso puntual y permanente por bot. Si se cierra sin respuesta se envía una negativa. [Código · L20](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/apps/desktop/src/views/bots/Approvals.tsx#L20) |
| Uso de PC | 79 | **65** | El lector web devuelve una captura por sesión con controles de canal. No pude verificar un escritorio gráfico completo por bot. [Código · L37](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/browser/tools.ts#L37) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #354](https://github.com/cosmicstack-labs/mercury-agent/issues/354) (2026-12-17, cerrado al corte). En 1.5.5 se informó de un bloqueo del servicio al entregar archivos. La incidencia está cerrada y precede a 1.5.7.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 81 | 15% | 12.15 |
| **Autonomía** | `autonomia` | 79 | 15% | 11.85 |
| **Uso de PC** | `computadora` | 65 | 15% | 9.75 |
| **Memoria** | `memoria` | 87 | 10% | 8.70 |
| **Rutinas** | `rutinas` | 82 | 10% | 8.20 |
| **Bots y equipo** | `equipo` | 76 | 10% | 7.60 |
| **Control y permisos** | `confianza` | 77 | 10% | 7.70 |
| **Interfaz** | `producto` | 79 | 15% | 11.85 |
| **Grok Score Total** | `total` | **77.80** | **100%** | **Tier A** (+2.20 puntos para Tier S) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Un asistente principal conserva su identidad en varios canales.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Recuerdos enlazados a personas](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/memory/user-memory.ts#L434)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Horarios almacenados por el servicio](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282)
- ✅ **Apps reales** (`apps`, peso 14):
  - [El lector web devuelve una captura por sesión con controles de canal. No pude verificar un escritorio gráfico completo por bot.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/browser/tools.ts#L37)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [El supervisor crea ayudantes con herramientas acotadas. Es más claro el reparto de subtareas que la coordinación prolongada.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/subagents/delegate-task.ts#L25)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Permiso puntual o recurrente por bot](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/apps/desktop/src/views/bots/Approvals.tsx#L20)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Recupera horarios persistidos y registra el resultado de cada ejecución. El proceso en segundo plano sigue siendo un punto crítico.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282)

#### Fortalezas

- Muy útil para combinar memoria personal y tareas programadas.

#### Carencias y Riesgos

- El control gráfico identificado en el código revisado se limita al navegador.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) · **Fecha:** 2026-12-24 (hace 2 días)
- **Estado:** activo · **Releases en 90 días:** 26 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Añade deshacer por tarea, recuperación semántica de recuerdos y cambios en el acceso desde otros dispositivos.
- **Impacto en la ficha:** Recalificación de 82.40 a 77.80 (-4.60). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v1.5.7` (2026-12-24) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7
  - `captcha-v0.1.0` (2026-11-22) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/captcha-v0.1.0
  - `v1.5.5` (2026-11-22) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.5
  - `v1.5.4` (2026-11-17) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.4
  - `v1.5.3` (2026-11-17) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.3
  - `optimus-v0.5.2` (2026-11-14) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/optimus-v0.5.2
  - `v1.5.2` (2026-11-12) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.2
  - `v1.5.1` (2026-11-03) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.1
  - `optimus-v0.5.1` (2026-11-03) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/optimus-v0.5.1
  - `v1.5.0` (2026-11-03) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.0

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/cosmicstack-labs/mercury-agent) · consultado 2026-12-26
- [README de la revisión](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/cosmicstack-labs/mercury-agent/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/cosmicstack-labs/mercury-agent/commit/2dac6239a55558c91c55adbf75cb7823d9ed0f32) · consultado 2026-12-26
- [Publicación v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) · consultado 2026-12-26
- [scheduler.ts · L282](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282) · consultado 2026-12-26
- [delegate-task.ts · L25](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/subagents/delegate-task.ts#L25) · consultado 2026-12-26
- [Approvals.tsx · L20](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/apps/desktop/src/views/bots/Approvals.tsx#L20) · consultado 2026-12-26
- [tools.ts · L37](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/browser/tools.ts#L37) · consultado 2026-12-26
- [user-memory.ts · L434](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/memory/user-memory.ts#L434) · consultado 2026-12-26
- [Reporte en GitHub #354](https://github.com/cosmicstack-labs/mercury-agent/issues/354) · consultado 2026-12-26

---

### #26 · rowboatlabs/rowboat (Tier A · 77.80/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `rowboatlabs-rowboat`
- **Ranking:** #26 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** rowboatlabs
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/rowboatlabs/rowboat
- **Web oficial:** https://www.rowboatlabs.com
- [Dossier de investigación](./research/rowboatlabs-rowboat/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS
- **Canales:** Chat · Email · Reuniones · Web
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 18,407 estrellas · 1,848 forks · 312 issues abiertos · creado `2025-01-13` · último push `2026-12-26T17:11:23Z`
- **Topics GitHub:** agents, agents-sdk, ai, ai-agents, ai-agents-automation, chatgpt, claude-code, claude-cowork, generative-ai, llm, multiagent, opeani, open-source, orchestration, productivity
- **Revisión editorial:** fecha `2026-12-26` · confianza **65/100**

#### Descripción y evaluación

- **Tagline:** Asistentes con memoria compartida en Spaces.
- **Resumen:** Asistente open source que organiza equipos de AI coworkers en Spaces: agentes hosted o locales con rol y personalidad, tableros compartidos, aprobaciones y acceso web/móvil, sobre una memoria en grafo y correo integrado.
- **Perfil, rutinas y control:** Compañeros conectados a una base de conocimiento. Tareas por horario o por correo entrante. Tarjetas con opciones de decisión.

#### Revisión de código y uso

Código examinado en [v1.1.5 · 02131a1b](https://github.com/rowboatlabs/rowboat/commit/02131a1b91a28533cebd3266481cbbf48460c82a) del 2026-12-22.
La nota anterior del 2026-12-10 fue **77.30**. La nueva es **77.80**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v1.1.4](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **78** | Procesa tareas periódicas y distingue las pausadas. Su continuidad depende del servicio que ejecuta los trabajos. [Código · L83](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83) |
| Bots y equipo | 86 | **75** | Reconstruye la conversación de un subagente a partir del turno hijo. El motor conectado determina cuánto puede hacer. [Código · L19](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/apps/renderer/src/components/sub-agent-block.tsx#L19) |
| Interfaz | 78 | **80** | Presenta detalles y alternativas de aprobación y permite revisar la conversación delegada sin perder el hilo principal. [Código · L14](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/harbor/packages/server/src/core/approval-card.ts#L14) |
| Uso de PC | 60 | **66** | Controla la pestaña del panel integrado si el servicio de navegador está disponible. No se verificó un escritorio completo por agente. [Código · L94](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/browser.ts#L94) |

#### Experiencias y reportes públicos

- [DEV · experiencia de un contribuidor](https://dev.to/kielltampubolon/three-prs-to-rowboat-in-24-hours-one-of-them-taught-me-more-than-the-others-48cb). Un colaborador describió una vista que quedaba desactualizada al morir el proceso hijo del servidor. Es un antecedente técnico, sin confirmación en esta versión.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 82 | 15% | 12.30 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Uso de PC** | `computadora` | 66 | 15% | 9.90 |
| **Memoria** | `memoria` | 88 | 10% | 8.80 |
| **Rutinas** | `rutinas` | 80 | 10% | 8.00 |
| **Bots y equipo** | `equipo` | 75 | 10% | 7.50 |
| **Control y permisos** | `confianza` | 76 | 10% | 7.60 |
| **Interfaz** | `producto` | 80 | 15% | 12.00 |
| **Grok Score Total** | `total` | **77.80** | **100%** | **Tier A** (+2.20 puntos para Tier S) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los compañeros de un espacio se distinguen por su función.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [La herramienta guarda observaciones sobre el usuario en la bandeja de memoria.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/memory.ts#L22)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas por horario o por correo entrante](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Controla la pestaña del panel integrado si el servicio de navegador está disponible. No se verificó un escritorio completo por agente.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/browser.ts#L94)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Reconstruye la conversación de un subagente a partir del turno hijo. El motor conectado determina cuánto puede hacer.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/apps/renderer/src/components/sub-agent-block.tsx#L19)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Tarjetas con opciones de decisión](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/harbor/packages/server/src/core/approval-card.ts#L14)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Procesa tareas periódicas y distingue las pausadas. Su continuidad depende del servicio que ejecuta los trabajos.](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83)

#### Fortalezas

- Recomendable para mantener un historial compartido y consultar el origen de las tareas.

#### Carencias y Riesgos

- La coordinación práctica cambia según el agente externo conectado.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.1.5](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.5) · **Fecha:** 2026-12-22 (hace 4 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** El commit publicado como versión preliminar incorpora el inicio de sesión de ChatGPT para Hermes alojado en Spaces.
- **Impacto en la ficha:** Recalificación de 77.30 a 77.80 (+0.50). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v1.1.5` (2026-12-22) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.5
  - `v1.1.4` (2026-12-08) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4
  - `v1.1.3` (2026-12-08) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.3
  - `v1.1.2` (2026-12-03) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.2
  - `v1.1.1` (2026-12-02) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1
  - `v1.0.9` (2026-11-11) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9
  - `v1.0.8` (2026-11-11) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.8
  - `v1.0.7` (2026-11-03) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.7
  - `v1.0.6` (2026-11-03) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.6
  - `v1.0.5` (2026-09-30) _(pre-release)_ — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.5

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/rowboatlabs/rowboat) · consultado 2026-12-26
- [README de la revisión](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/rowboatlabs/rowboat/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/rowboatlabs/rowboat/commit/26b3103997da136486f0ccf9d92923daab350e1f) · consultado 2026-12-26
- [Publicación v1.1.5](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.5) · consultado 2026-12-26
- [Última estable localizada](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4) · consultado 2026-12-26
- [scheduler.ts · L83](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/background-tasks/scheduler.ts#L83) · consultado 2026-12-26
- [sub-agent-block.tsx · L19](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/apps/renderer/src/components/sub-agent-block.tsx#L19) · consultado 2026-12-26
- [approval-card.ts · L14](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/harbor/packages/server/src/core/approval-card.ts#L14) · consultado 2026-12-26
- [browser.ts · L94](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/browser.ts#L94) · consultado 2026-12-26
- [memory.ts · L22](https://github.com/rowboatlabs/rowboat/blob/02131a1b91a28533cebd3266481cbbf48460c82a/apps/x/packages/core/src/runtime/tools/domains/memory.ts#L22) · consultado 2026-12-26
- [DEV · experiencia de un contribuidor](https://dev.to/kielltampubolon/three-prs-to-rowboat-in-24-hours-one-of-them-taught-me-more-than-the-others-48cb) · consultado 2026-12-26

---

### #27 · nano-muse/nanoMuse (Tier A · 77.40/100 · ADN 88/100)

#### Metadatos clave

- **Slug:** `nano-muse-nanomuse`
- **Ranking:** #27 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** nano-muse
- **Lenguaje principal:** Kotlin
- **Repositorio GitHub:** https://github.com/nano-muse/nanoMuse
- **Web oficial:** https://nanomuse.cn/
- [Dossier de investigación](./research/nano-muse-nanomuse/dossier.md)
- **Licencia:** `GPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · Voz · Móvil
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 5,012 estrellas · 648 forks · 248 issues abiertos · creado `2026-09-23` · último push `2026-12-26T16:22:29Z`
- **Topics GitHub:** agent-skills, ai-agent, android, computer-use, cross-device, desktop-app, gui-agent, ios, linux, llm, mcp, meta-muse, mobile-agent, muse, nanomuse, openminis, openmuse, personal-agent
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Tu agente, en todos tus dispositivos.
- **Resumen:** Agente personal open source con nombre e identidad propia que vive en Android, iOS/iPadOS, Windows, macOS, Linux y el navegador; recuerda, trabaja en segundo plano y pide aprobación antes de lo irreversible. Para usuarios que quieren un asistente personal que actúe en todos sus dispositivos.
- **Perfil, rutinas y control:** Asistente personal con recuerdos editables. Tareas Android con reintentos durante el reposo. Permisos asociados al dispositivo.

#### Revisión de código y uso

Código examinado en [v1.0.12 · 4c702503](https://github.com/nano-muse/nanoMuse/commit/4c702503dbd14f5b09d0f62dce9387175c6b3f98) del 2026-12-23.
La nota anterior del 2026-12-10 fue **74.65**. La nueva es **77.40**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **80** | Programa reintentos cuando Android entra en reposo. El ahorro de batería y la conectividad aún pueden aplazar el trabajo. [Código · L157](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157) |
| Bots y equipo | 55 | **41** | Asocia las decisiones a dispositivo y solicitud. Enviar una tarea a otro equipo no demuestra un grupo de bots con roles autónomos. [Código · L363](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L363) |
| Interfaz | 58 | **75** | Permite conservar decisiones desde iOS y muestra opciones de rechazo. El enlace con servidores propios añade pasos. [Código · L265](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L265) |
| Uso de PC | 85 | **86** | Distingue las acciones desatendidas de la cesión de control para iniciar sesión y valida parámetros de desplazamiento. [Código · L329](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329) |

#### Experiencias y reportes públicos

- [Prueba local en Android · note](https://note.com/xshibuxshibux/n/n0d66e8e87005?hl=en). Con un modelo local en su teléfono, el autor esperó más de diez minutos por la primera respuesta. La cifra depende del dispositivo y del modelo.
- [Reporte en GitHub #1109](https://github.com/nano-muse/nanoMuse/issues/1109) (2026-12-25, abierto al corte). En TestFlight se reportó una conexión que superaba la comprobación inicial, pero fallaba al iniciar sesión en el servidor propio.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 83 | 15% | 12.45 |
| **Autonomía** | `autonomia` | 80 | 15% | 12.00 |
| **Uso de PC** | `computadora` | 86 | 15% | 12.90 |
| **Memoria** | `memoria` | 84 | 10% | 8.40 |
| **Rutinas** | `rutinas` | 79 | 10% | 7.90 |
| **Bots y equipo** | `equipo` | 41 | 10% | 4.10 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 75 | 15% | 11.25 |
| **Grok Score Total** | `total` | **77.40** | **100%** | **Tier A** (+2.60 puntos para Tier S) |

#### ADN Grok Bot (88/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El asistente personal se mantiene al cambiar de dispositivo.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/README.md)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Distingue las acciones desatendidas de la cesión de control para iniciar sesión y valida parámetros de desplazamiento.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Asistente personal con recuerdos editables](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/memory_tools.py#L151)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas Android con reintentos durante el reposo](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Distingue las acciones desatendidas de la cesión de control para iniciar sesión y valida parámetros de desplazamiento.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329)
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Permisos asociados al dispositivo](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L363)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Programa reintentos cuando Android entra en reposo. El ahorro de batería y la conectividad aún pueden aplazar el trabajo.](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157)

#### Fortalezas

- Buena opción para una persona que alterna el teléfono y el PC.

#### Carencias y Riesgos

- La experiencia con un modelo local varía mucho con el hardware y el tamaño de las instrucciones.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.0.12](https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.12) · **Fecha:** 2026-12-23 (hace 3 días)
- **Estado:** activo · **Releases en 90 días:** 37 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Conserva borradores al perder la conexión y mejora la reanudación de conversaciones largas entre dispositivos.
- **Impacto en la ficha:** Recalificación de 74.65 a 77.40 (+2.75). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v1.0.12` (2026-12-23) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.12
  - `v1.0.11` (2026-12-10) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.11
  - `v1.0.10` (2026-11-25) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.10
  - `v1.0.9` (2026-10-29) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.9
  - `v1.0.8` (2026-10-29) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.8
  - `v1.0.7` (2026-10-25) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.7
  - `v1.0.6` (2026-10-24) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.6
  - `v1.0.5` (2026-10-13) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.5
  - `v1.0.4` (2026-10-12) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.4
  - `v1.0.3` (2026-10-11) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.3

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/nano-muse/nanoMuse) · consultado 2026-12-26
- [README de la revisión](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/nano-muse/nanoMuse/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/nano-muse/nanoMuse/commit/81b6227008c29f8626936d4fb58df2207ff70c4e) · consultado 2026-12-26
- [Publicación v1.0.12](https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.12) · consultado 2026-12-26
- [ScheduledAgentRunner.kt · L157](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/android/app/src/main/java/com/openminis/app/scheduled/ScheduledAgentRunner.kt#L157) · consultado 2026-12-26
- [NanoMuseRemoteApproval.swift · L363](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L363) · consultado 2026-12-26
- [NanoMuseRemoteApproval.swift · L265](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/android/src/ios/NanoMuse/NanoMuseRemoteApproval.swift#L265) · consultado 2026-12-26
- [computer.py · L329](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/computer.py#L329) · consultado 2026-12-26
- [memory_tools.py · L151](https://github.com/nano-muse/nanoMuse/blob/4c702503dbd14f5b09d0f62dce9387175c6b3f98/nanomuse/tools/memory_tools.py#L151) · consultado 2026-12-26
- [Prueba local en Android · note](https://note.com/xshibuxshibux/n/n0d66e8e87005?hl=en) · consultado 2026-12-26
- [Reporte en GitHub #1109](https://github.com/nano-muse/nanoMuse/issues/1109) · consultado 2026-12-26

---

### #28 · microclaw/microclaw (Tier A · 76.95/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `microclaw-microclaw`
- **Ranking:** #28 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** microclaw
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/microclaw/microclaw
- **Web oficial:** https://microclaw.org
- [Dossier de investigación](./research/microclaw-microclaw/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Linux · Web
- **Canales:** Slack · Discord · Telegram · WhatsApp
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 761 estrellas · 144 forks · 9 issues abiertos · creado `2026-02-07` · último push `2026-12-10T22:38:22Z`
- **Topics GitHub:** bot, nanoclaw, openclaw, rust
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Asistente self-hosted en tus canales.
- **Resumen:** MicroClaw es un asistente agéntico self-hosted escrito en Rust que vive en tus canales de chat (Discord, Telegram, web, APIs) y corre de forma continua con sesiones reanudables, memoria, skills y tareas programadas; el mismo repositorio incluye MicroClaw Code (agente de código de terminal) y un SDK embebible. Está pensado para usuarios técnicos que quieren su propio bot persistente en servidores controlados por ellos.
- **Perfil, rutinas y control:** Memoria global y de bot con ámbitos distintos. Tareas por conversación y reencolado. Tres decisiones disponibles desde el chat.

#### Revisión de código y uso

Código examinado en [v1.8.7 · d38ce3a5](https://github.com/microclaw/microclaw/commit/d38ce3a50aad077410c56bb64ecab87fe09fdaae) del 2026-12-10.
La nota anterior del 2026-12-10 fue **80.90**. La nueva es **76.95**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 76 | **83** | Registra la recuperación de turnos y puede detenerse ante un resultado incierto en lugar de repetir la acción. [Código · L204](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/turn_recovery.rs#L204) |
| Bots y equipo | 84 | **78** | Limita la profundidad de los subagentes y conserva la relación con su ejecución principal. [Código · L656](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/subagents.rs#L656) |
| Interfaz | 74 | **71** | Ofrece aprobar, permitir siempre o denegar desde el chat. El control se concentra en cada petición. [Código · L33](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/web/src/chat/approval-card.tsx#L33) |
| Uso de PC | 78 | **65** | Invoca un programa externo para operar el navegador con un plazo máximo. La disponibilidad de ese programa condiciona la tarea. [Código · L293](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/browser.rs#L293) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #593](https://github.com/microclaw/microclaw/issues/593) (2026-12-19, abierto al corte). Una persona pidió limitar una preferencia a un proyecto y recibió respuestas contradictorias sobre su alcance. No demuestra una filtración.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 80 | 15% | 12.00 |
| **Autonomía** | `autonomia` | 83 | 15% | 12.45 |
| **Uso de PC** | `computadora` | 65 | 15% | 9.75 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Bots y equipo** | `equipo` | 78 | 10% | 7.80 |
| **Control y permisos** | `confianza` | 79 | 10% | 7.90 |
| **Interfaz** | `producto` | 71 | 15% | 10.65 |
| **Grok Score Total** | `total` | **76.95** | **100%** | **Tier A** (+3.05 puntos para Tier S) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El bot puede atender desde varios canales con configuración propia.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Memoria global y de bot con ámbitos distintos](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/internal/storage/memory.rs#L91)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas por conversación y reencolado](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/src/scheduler.rs#L1209)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Invoca un programa externo para operar el navegador con un plazo máximo. La disponibilidad de ese programa condiciona la tarea.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/browser.rs#L293)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Limita la profundidad de los subagentes y conserva la relación con su ejecución principal.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/subagents.rs#L656)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Tres decisiones disponibles desde el chat](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/web/src/chat/approval-card.tsx#L33)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Registra la recuperación de turnos y puede detenerse ante un resultado incierto en lugar de repetir la acción.](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/turn_recovery.rs#L204)

#### Fortalezas

- Combina bien tareas periódicas y canales de mensajería.

#### Carencias y Riesgos

- La separación entre recuerdos globales y del espacio merece una explicación más clara al usuario.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.8.7](https://github.com/microclaw/microclaw/releases/tag/v1.8.7) · **Fecha:** 2026-12-10 (hace 16 días)
- **Estado:** reciente · **Releases en 90 días:** 51 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Actualiza la biblioteca que procesa JSON y añade un proveedor. Se conserva la versión de la revisión anterior.
- **Impacto en la ficha:** Recalificación de 80.90 a 76.95 (-3.95). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v1.8.7` (2026-12-10) — https://github.com/microclaw/microclaw/releases/tag/v1.8.7
  - `v1.8.6` (2026-12-05) — https://github.com/microclaw/microclaw/releases/tag/v1.8.6
  - `v1.8.5` (2026-12-05) — https://github.com/microclaw/microclaw/releases/tag/v1.8.5
  - `v1.8.3` (2026-12-05) — https://github.com/microclaw/microclaw/releases/tag/v1.8.3
  - `v1.8.2` (2026-12-04) — https://github.com/microclaw/microclaw/releases/tag/v1.8.2
  - `v1.8.1` (2026-12-04) — https://github.com/microclaw/microclaw/releases/tag/v1.8.1
  - `v1.8.0` (2026-12-04) — https://github.com/microclaw/microclaw/releases/tag/v1.8.0
  - `v1.7.1` (2026-12-04) — https://github.com/microclaw/microclaw/releases/tag/v1.7.1
  - `v1.7.0` (2026-12-03) — https://github.com/microclaw/microclaw/releases/tag/v1.7.0
  - `v1.6.0` (2026-12-03) — https://github.com/microclaw/microclaw/releases/tag/v1.6.0

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/microclaw/microclaw) · consultado 2026-12-26
- [README de la revisión](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/microclaw/microclaw/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/microclaw/microclaw/commit/d38ce3a50aad077410c56bb64ecab87fe09fdaae) · consultado 2026-12-26
- [Publicación v1.8.7](https://github.com/microclaw/microclaw/releases/tag/v1.8.7) · consultado 2026-12-26
- [turn_recovery.rs · L204](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/turn_recovery.rs#L204) · consultado 2026-12-26
- [subagents.rs · L656](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/subagents.rs#L656) · consultado 2026-12-26
- [approval-card.tsx · L33](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/web/src/chat/approval-card.tsx#L33) · consultado 2026-12-26
- [browser.rs · L293](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/tools/browser.rs#L293) · consultado 2026-12-26
- [memory.rs · L91](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/crates/microclaw/src/engine/internal/storage/memory.rs#L91) · consultado 2026-12-26
- [scheduler.rs · L1209](https://github.com/microclaw/microclaw/blob/d38ce3a50aad077410c56bb64ecab87fe09fdaae/src/scheduler.rs#L1209) · consultado 2026-12-26
- [Reporte en GitHub #593](https://github.com/microclaw/microclaw/issues/593) · consultado 2026-12-26

---

### #29 · Orkas-AI/Orkas (Tier A · 76.60/100 · ADN 72/100)

#### Metadatos clave

- **Slug:** `orkas-ai-orkas`
- **Ranking:** #29 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** Orkas-AI
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/Orkas-AI/Orkas
- **Web oficial:** https://orkas.ai?source=gh-orkas
- [Dossier de investigación](./research/orkas-ai-orkas/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 5,483 estrellas · 387 forks · 30 issues abiertos · creado `2026-04-29` · último push `2026-12-26T22:27:01Z`
- **Topics GitHub:** agent-collaboration, agent-harness, agent-orchestration, agent-team, agent-workflow, ai-assistant, ai-automation, ai-employee, ai-productivity, ai-team, ai-workflow, autonomous-agents, claude-code-gui, claude-cowork, desktop-agent, local-first, multi-agent, multi-agent-system, self-evolving-agents, task-automation
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Una oficina de agentes en tu escritorio.
- **Resumen:** App de escritorio local-first que convierte un objetivo en un proyecto con memoria y to-dos, y coordina 16 agentes especialistas junto a Claude Code, Codex, OpenCode, OpenClaw y Hermes, con automatizaciones programadas.
- **Perfil, rutinas y control:** Especialistas y recuerdos guardados en el proyecto. Automatizaciones vinculadas al entorno local. Política configurable para operar en el equipo.

#### Revisión de código y uso

Código examinado en [v2026.12.25 · 611b9c8e](https://github.com/Orkas-AI/Orkas/commit/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4) del 2026-12-25.
La nota anterior del 2026-12-10 fue **79.90**. La nueva es **76.60**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 82 | **75** | Guarda evidencia del intento previo para reconstruir el encargo tras una interrupción. No todos los fallos permiten continuar. [Código · L68](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/recovery-evidence.ts#L68) |
| Bots y equipo | 90 | **85** | Comprueba que cada entrega sea un archivo válido y que pertenezca a la tarea antes de pasarla al siguiente especialista. [Código · L55](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/submit-handoff.ts#L55) |
| Interfaz | 60 | **79** | El capturador muestra una selección de ventana y distingue errores de captura. La revisión visual del proyecto es su punto fuerte. [Código · L113](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/renderer/modules/screen-capture.js#L113) |
| Uso de PC | 89 | **67** | La integración de control depende del cliente de Codex. Capturar o grabar una ventana por sí solo no demuestra que pueda manejarla. [Código · L104](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/local_agents/backends/codex-computer-use.ts#L104) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #274](https://github.com/Orkas-AI/Orkas/issues/274) (2026-11-27, abierto al corte). En Windows con un modelo personalizado se registraron tres reintentos tras errores HTTP 500 y luego la detención del trabajo.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 81 | 15% | 12.15 |
| **Autonomía** | `autonomia` | 75 | 15% | 11.25 |
| **Uso de PC** | `computadora` | 67 | 15% | 10.05 |
| **Memoria** | `memoria` | 81 | 10% | 8.10 |
| **Rutinas** | `rutinas` | 74 | 10% | 7.40 |
| **Bots y equipo** | `equipo` | 85 | 10% | 8.50 |
| **Control y permisos** | `confianza` | 73 | 10% | 7.30 |
| **Interfaz** | `producto` | 79 | 15% | 11.85 |
| **Grok Score Total** | `total` | **76.60** | **100%** | **Tier A** (+3.40 puntos para Tier S) |

#### ADN Grok Bot (72/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El proyecto asigna trabajo a especialistas de la oficina.](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Especialistas y recuerdos guardados en el proyecto](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/memory.ts#L536)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Automatizaciones vinculadas al entorno local](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [La integración de control depende del cliente de Codex. Capturar o grabar una ventana por sí solo no demuestra que pueda manejarla.](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/local_agents/backends/codex-computer-use.ts#L104)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Comprueba que cada entrega sea un archivo válido y que pertenezca a la tarea antes de pasarla al siguiente especialista.](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/submit-handoff.ts#L55)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Política configurable para operar en el equipo](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/permissions.ts#L171)
- ❌ **Desatendido** (`desatendido`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.

#### Fortalezas

- Útil para equipos que se pasan archivos de un paso al siguiente.

#### Carencias y Riesgos

- La recuperación de un error del proveedor puede terminar exigiendo intervención.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2026.12.25](https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.25) · **Fecha:** 2026-12-25 (hace 1 días)
- **Estado:** activo · **Releases en 90 días:** 9 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** VideoStudio permite planificar tomas, revisar un guion gráfico y reutilizar metraje en una edición posterior.
- **Impacto en la ficha:** Recalificación de 79.90 a 76.60 (-3.30). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v2026.12.25` (2026-12-25) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.25
  - `v2026.12.11` (2026-12-10) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.11
  - `v2026.12.10` (2026-12-10) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.10
  - `v2026.11.26` (2026-11-26) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.11.26
  - `v2026.11.16` (2026-11-16) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.11.16
  - `v2026.11.4` (2026-11-04) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.11.4
  - `v2026.10.27` (2026-10-27) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.10.27
  - `v2026.10.17` (2026-10-17) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.10.17
  - `v2026.10.1` (2026-10-01) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.10.1
  - `v2026.9.22` (2026-09-22) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.9.22

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/Orkas-AI/Orkas) · consultado 2026-12-26
- [README de la revisión](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Orkas-AI/Orkas/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Orkas-AI/Orkas/commit/04e9ba1654dfeff1274d02efdb13710e285aefea) · consultado 2026-12-26
- [Publicación v2026.12.25](https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.25) · consultado 2026-12-26
- [recovery-evidence.ts · L68](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/recovery-evidence.ts#L68) · consultado 2026-12-26
- [submit-handoff.ts · L55](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/submit-handoff.ts#L55) · consultado 2026-12-26
- [screen-capture.js · L113](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/renderer/modules/screen-capture.js#L113) · consultado 2026-12-26
- [codex-computer-use.ts · L104](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/local_agents/backends/codex-computer-use.ts#L104) · consultado 2026-12-26
- [memory.ts · L536](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/memory.ts#L536) · consultado 2026-12-26
- [permissions.ts · L171](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/permissions.ts#L171) · consultado 2026-12-26
- [screen-capture-tool.ts · L96](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/model/core-agent/screen-capture-tool.ts#L96) · consultado 2026-12-26
- [Reporte en GitHub #274](https://github.com/Orkas-AI/Orkas/issues/274) · consultado 2026-12-26

---

### #30 · nanocoai/nanoclaw (Tier A · 76.30/100 · ADN 68/100)

#### Metadatos clave

- **Slug:** `nanocoai-nanoclaw`
- **Ranking:** #30 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** nanocoai
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/nanocoai/nanoclaw
- **Web oficial:** https://nanoclaw.dev
- [Dossier de investigación](./research/nanocoai-nanoclaw/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Linux · Web
- **Canales:** WhatsApp · Telegram · Slack · Gmail
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 31,351 estrellas · 12,531 forks · 1,090 issues abiertos · creado `2026-01-31` · último push `2026-12-26T12:24:13Z`
- **Topics GitHub:** ai-agents, ai-assistant, claude-code, claude-skills, codex, cursor, docker, openclaw, opencode, self-hosted
- **Revisión editorial:** fecha `2026-12-26` · confianza **85/100**

#### Descripción y evaluación

- **Tagline:** Agentes aislados con canales reales.
- **Resumen:** Asistente ligero que ejecuta cada agente en su propio contenedor, con memoria, tareas programadas y canales como WhatsApp, Telegram, Slack y Gmail. Está pensado para quien quiere agentes personales seguros y persistentes.
- **Perfil, rutinas y control:** Grupos con identidad y archivos de memoria propios. Tareas persistidas en el buzón SQLite. Decisiones en el canal y revalidación al reenviar.

#### Revisión de código y uso

Código examinado en [v2026.12.0-beta.1 · e501c28f](https://github.com/nanocoai/nanoclaw/commit/e501c28f824f071f2cf17a58c754f029fd597085) del 2026-12-23.
La nota anterior del 2026-12-10 fue **81.40**. La nueva es **76.30**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v2026.11.0](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 72 | **84** | Al arrancar puede recuperar sesiones de contenedores y detener las que quedaron huérfanas. Las tareas se conservan en SQLite. [Código · L968](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L968) |
| Bots y equipo | 90 | **82** | Revalida el permiso al reenviar un mensaje entre grupos y avisa si ya no puede entregarlo. [Código · L29](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/agent-to-agent/message-gate.ts#L29) |
| Interfaz | 73 | **66** | Actualiza la tarjeta de aprobación en el canal. La administración y el diagnóstico requieren más trabajo técnico. [Código · L616](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/gateway-approval-coordinator.ts#L616) |
| Uso de PC | 85 | **56** | Aísla sesiones y directorios en contenedores. No confirmé control nativo de ventanas ni un escritorio persistente por bot. [Código · L920](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L920) |

#### Experiencias y reportes públicos

- [Reddit](https://www.reddit.com/r/NanoClawAI/comments/1sjglzf). Una experiencia positiva con el uso cotidiano también describe ajustes que exigieron intervenir en la máquina anfitriona.
- [Reporte en GitHub #4736](https://github.com/nanocoai/nanoclaw/issues/4736) (2026-12-23, abierto al corte). Se notificó un desfase de una hora en un recordatorio al cambiar el horario de verano en Nueva York. El informe se refiere a la rama principal.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 80 | 15% | 12.00 |
| **Autonomía** | `autonomia` | 84 | 15% | 12.60 |
| **Uso de PC** | `computadora` | 56 | 15% | 8.40 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Bots y equipo** | `equipo` | 82 | 10% | 8.20 |
| **Control y permisos** | `confianza` | 88 | 10% | 8.80 |
| **Interfaz** | `producto` | 66 | 15% | 9.90 |
| **Grok Score Total** | `total` | **76.30** | **100%** | **Tier A** (+3.70 puntos para Tier S) |

#### ADN Grok Bot (68/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada compañero tiene su propia identidad de bot y contenedor.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [En OpenCode incorpora la memoria al iniciar la sesión y guarda el resultado mediante un archivo temporal.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/.claude/skills/add-opencode/payload/container/agent-runner/src/providers/opencode-memory.ts#L22)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas persistidas en el buzón SQLite](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/README.md)
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Revalida el permiso al reenviar un mensaje entre grupos y avisa si ya no puede entregarlo.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/agent-to-agent/message-gate.ts#L29)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Decisiones en el canal y revalidación al reenviar](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/gateway-approval-coordinator.ts#L616)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Al arrancar puede recuperar sesiones de contenedores y detener las que quedaron huérfanas. Las tareas se conservan en SQLite.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L968)

#### Fortalezas

- Buena separación de agentes para quien ya administra contenedores.

#### Carencias y Riesgos

- La puesta en marcha y los ajustes del anfitrión elevan la dificultad de uso.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2026.12.0-beta.1](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.12.0-beta.1) · **Fecha:** 2026-12-23 (hace 3 días)
- **Estado:** activo · **Releases en 90 días:** 14 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** El canal de pruebas pasa a diciembre. La publicación mantiene la rama estable en noviembre.
- **Impacto en la ficha:** Recalificación de 81.40 a 76.30 (-5.10). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v2026.12.0-beta.1` (2026-12-23) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.12.0-beta.1
  - `v2026.11.0` (2026-11-20) — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0
  - `v2026.11.0-rc.3` (2026-11-19) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-rc.3
  - `v2026.11.0-rc.2` (2026-11-18) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-rc.2
  - `v2026.11.0-rc.1` (2026-11-17) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-rc.1
  - `v2026.11.0-beta.4` (2026-11-16) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.4
  - `v2026.11.0-beta.3` (2026-11-14) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.3
  - `v2026.11.0-beta.2` (2026-11-12) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.2
  - `v2026.11.0-beta.1` (2026-11-09) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.1
  - `v2026.10.1-rc.2` (2026-10-22) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.10.1-rc.2

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/nanocoai/nanoclaw) · consultado 2026-12-26
- [README de la revisión](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/nanocoai/nanoclaw/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/nanocoai/nanoclaw/commit/622e16e5cf9cb66bc9e1de95ed99dbd41c749f98) · consultado 2026-12-26
- [Publicación v2026.12.0-beta.1](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.12.0-beta.1) · consultado 2026-12-26
- [Última estable localizada](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0) · consultado 2026-12-26
- [container-runner.ts · L968](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L968) · consultado 2026-12-26
- [message-gate.ts · L29](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/agent-to-agent/message-gate.ts#L29) · consultado 2026-12-26
- [gateway-approval-coordinator.ts · L616](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/gateway-approval-coordinator.ts#L616) · consultado 2026-12-26
- [container-runner.ts · L920](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L920) · consultado 2026-12-26
- [tasks.ts · L68](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/mailbox/sqlite/tasks.ts#L68) · consultado 2026-12-26
- [create.ts · L146](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/scheduling/create.ts#L146) · consultado 2026-12-26
- [Reddit](https://www.reddit.com/r/NanoClawAI/comments/1sjglzf) · consultado 2026-12-26
- [Reporte en GitHub #4736](https://github.com/nanocoai/nanoclaw/issues/4736) · consultado 2026-12-26
- [opencode-memory.ts · L22](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/.claude/skills/add-opencode/payload/container/agent-runner/src/providers/opencode-memory.ts#L22) · consultado 2026-12-26

---

### #31 · calvincs/Pernix (Tier A · 74.95/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `calvincs-pernix`
- **Ranking:** #31 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** calvincs
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/calvincs/Pernix
- **Web oficial:** https://github.com/calvincs/Pernix
- [Dossier de investigación](./research/calvincs-pernix/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · Linux
- **Canales:** Chat web · API
- **Modelos compatibles:** Ollama, OpenRouter, OpenAI y compatibles
- **Estadísticas GitHub:** 1 estrellas · 0 forks · 0 issues abiertos · creado `2026-11-06` · último push `2026-12-23T18:23:12Z`
- **Topics GitHub:** —
- **Revisión editorial:** fecha `2026-12-26` · confianza **60/100**

#### Descripción y evaluación

- **Tagline:** Agente persistente con memoria y objetivos de fondo
- **Resumen:** Agente personal persistente que conserva aprendizajes y puede seguir objetivos después de cerrar un turno. Tiene espacios de trabajo, memoria editable, herramientas, navegador, calendario de trabajos y workers.
- **Perfil, rutinas y control:** Recuperación híbrida de memoria e historial. Cron con historial y ejecución manual. Configuración de aprobación de herramientas.

#### Revisión de código y uso

Código examinado en [main · v3.5.1 · 4b91de02](https://github.com/calvincs/Pernix/commit/4b91de0281f94b451eb076bf400832ae5aa86e25) del 2026-12-05.
La nota anterior del 2026-12-10 fue **79.10**. La nueva es **74.95**. El cambio incluye la revisión de criterios.
Etiqueta de fuente [v3.5.1](https://github.com/calvincs/Pernix/tree/v3.5.1).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 86 | **78** | Conserva el historial de cron y permite lanzar un trabajo sin cambiar su calendario. No pude contrastar la recuperación con usuarios. [Código · L214](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/api/routers/jobs.py#L214) |
| Bots y equipo | 66 | **64** | Recoge resúmenes por trabajador. Hay división de trabajo, con menos evidencia de equipos permanentes con funciones propias. [Código · L85](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/orchestration/report.py#L85) |
| Interfaz | 62 | **70** | La cronología muestra verificaciones y comandos y permite inspeccionar los estados del trabajo. [Código · L953](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/static/js/components/modals/timeline.js#L953) |
| Uso de PC | 83 | **68** | Opera formularios del navegador con límites de espera. El código revisado no acredita control gráfico general del sistema. [Código · L520](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/web/browser_session.py#L520) |

#### Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 79 | 15% | 11.85 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Uso de PC** | `computadora` | 68 | 15% | 10.20 |
| **Memoria** | `memoria` | 88 | 10% | 8.80 |
| **Rutinas** | `rutinas` | 82 | 10% | 8.20 |
| **Bots y equipo** | `equipo` | 64 | 10% | 6.40 |
| **Control y permisos** | `confianza` | 73 | 10% | 7.30 |
| **Interfaz** | `producto` | 70 | 15% | 10.50 |
| **Grok Score Total** | `total` | **74.95** | **100%** | **Tier A** (+5.05 puntos para Tier S) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Asistente personal persistente con preferencias del usuario.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Recuperación híbrida de memoria e historial](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/memory/internal_recall.py#L105)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Cron con historial y ejecución manual](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Opera formularios del navegador con límites de espera. El código revisado no acredita control gráfico general del sistema.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/web/browser_session.py#L520)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Recoge resúmenes por trabajador. Hay división de trabajo, con menos evidencia de equipos permanentes con funciones propias.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/orchestration/report.py#L85)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Configuración de aprobación de herramientas](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Conserva el historial de cron y permite lanzar un trabajo sin cambiar su calendario. No pude contrastar la recuperación con usuarios.](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/api/routers/jobs.py#L214)

#### Fortalezas

- Destaca la recuperación de recuerdos mediante búsqueda híbrida entre sesiones.

#### Carencias y Riesgos

- Sin reseñas de uso verificables ni una versión empaquetada, queda por comprobar el coste de operación habitual.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** — · **Fecha:** —
- **Estado:** sin releases · **Releases en 90 días:** 0 · **Fuente:** `GitHub Tags (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La última etiqueta es v3.5.1. La rama principal integró soporte para Qwen 4 y el proyecto no publicó paquetes en GitHub Releases.
- **Impacto en la ficha:** Recalificación de 79.10 a 74.95 (-4.15). Incluye el cambio de criterio y la evidencia disponible.

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/calvincs/Pernix) · consultado 2026-12-26
- [README de la revisión](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/calvincs/Pernix/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/calvincs/Pernix/commit/4b91de0281f94b451eb076bf400832ae5aa86e25) · consultado 2026-12-26
- [Etiqueta v3.5.1](https://github.com/calvincs/Pernix/tree/v3.5.1) · consultado 2026-12-26
- [jobs.py · L214](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/api/routers/jobs.py#L214) · consultado 2026-12-26
- [report.py · L85](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/orchestration/report.py#L85) · consultado 2026-12-26
- [timeline.js · L953](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/static/js/components/modals/timeline.js#L953) · consultado 2026-12-26
- [browser_session.py · L520](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/extensions/web/browser_session.py#L520) · consultado 2026-12-26
- [internal_recall.py · L105](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/memory/internal_recall.py#L105) · consultado 2026-12-26
- [terminal_tool.py · L682](https://github.com/calvincs/Pernix/blob/4b91de0281f94b451eb076bf400832ae5aa86e25/core/tools/builtin/terminal_tool.py#L682) · consultado 2026-12-26

---

### #32 · swk-tools/threebot (Tier A · 74.70/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `rokaswk-threebot`
- **Ranking:** #32 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** swk-tools
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/swk-tools/threebot
- **Web oficial:** https://bot.swk.tools/
- [Dossier de investigación](./research/rokaswk-threebot/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · iOS
- **Canales:** Chat · Móvil
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 164 estrellas · 38 forks · 19 issues abiertos · creado `2026-11-02` · último push `2026-12-26T22:00:28Z`
- **Topics GitHub:** ai-agents, ai-assistant, claude-code, codex, gemini, grok-bot-alternative, llm, local-llm, mcp, mcp-client, openai-codex, openclaw-alternative, personal-agent, personal-assistant, pwa, scheduled-tasks, self-hosted, self-hosted-ai, t3-code, t3code
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Bots de T3 Code con memoria Markdown y navegador por MCP.
- **Resumen:** Agentes personales que convierten un hilo de T3 Code en un bot con nombre, memoria y presencia en el móvil, reutilizando las suscripciones de IA que el usuario ya paga. Va dirigido a usuarios técnicos de T3 Code que quieren delegar tareas y rutinas desde el teléfono.
- **Perfil, rutinas y control:** Bots basados en hilos con archivos Markdown. Registro por rutina y traspaso. Reglas de aprobación con alcance dependiente del motor.

#### Revisión de código y uso

Código examinado en [v0.1.67-nightly.20261226.46 · fc3469cc](https://github.com/swk-tools/threebot/commit/fc3469cc990310fdc637fc93ee4fc8389c105294) del 2026-12-26.
La nota anterior del 2026-12-10 fue **78.30**. La nueva es **74.70**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v0.1.66](https://github.com/swk-tools/threebot/releases/tag/v0.1.66).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 72 | **77** | Identifica los traspasos por rutina y mantiene un registro en disco. La continuidad depende del servicio de T3. [Código · L915](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/routine-handoffs.mts#L915) |
| Bots y equipo | 90 | **78** | Vincula el hilo a un entorno de destino y permite cancelar el traspaso. El contexto se organiza alrededor de hilos. [Código · L72](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/handoff.mts#L72) |
| Interfaz | 66 | **73** | El chat sigue la transición de un informe en espera a un resultado final. Las reglas persistentes de permiso pueden requerir nuevas decisiones. [Código · L280](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/web/src/components/Chat.tsx#L280) |
| Uso de PC | 72 | **70** | Envía clics y escritura a una pestaña por MCP. El servidor advierte que los bots se ejecutan con el usuario de T3, sin aislamiento propio. [Código · L98](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/browser-mcp.mts#L98) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #597](https://github.com/swk-tools/threebot/issues/597) (2026-12-23, abierto al corte). En Antigravity se repitió la petición de acceso a Playwright a pesar de haber elegido permitir siempre. Un colaborador confirmó la discrepancia.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 77 | 15% | 11.55 |
| **Uso de PC** | `computadora` | 70 | 15% | 10.50 |
| **Memoria** | `memoria` | 78 | 10% | 7.80 |
| **Rutinas** | `rutinas` | 80 | 10% | 8.00 |
| **Bots y equipo** | `equipo` | 78 | 10% | 7.80 |
| **Control y permisos** | `confianza` | 64 | 10% | 6.40 |
| **Interfaz** | `producto` | 73 | 15% | 10.95 |
| **Grok Score Total** | `total` | **74.70** | **100%** | **Tier A** (+5.30 puntos para Tier S) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Un hilo persistente de T3 representa a cada bot.](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Bots basados en hilos con archivos Markdown](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/memory.mts#L108)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Registro por rutina y traspaso](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/routine-handoffs.mts#L915)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Envía clics y escritura a una pestaña por MCP. El servidor advierte que los bots se ejecutan con el usuario de T3, sin aislamiento propio.](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/browser-mcp.mts#L98)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Vincula el hilo a un entorno de destino y permite cancelar el traspaso. El contexto se organiza alrededor de hilos.](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/handoff.mts#L72)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Reglas de aprobación con alcance dependiente del motor](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/chat-permissions.mts#L61)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Identifica los traspasos por rutina y mantiene un registro en disco. La continuidad depende del servicio de T3.](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/routine-handoffs.mts#L915)

#### Fortalezas

- Aprovecha sesiones existentes de T3 para automatizar tareas de navegador.

#### Carencias y Riesgos

- La experiencia de autorización no siempre coincide con la opción elegida por el usuario.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.67-nightly.20261226.46](https://github.com/swk-tools/threebot/releases/tag/v0.1.67-nightly.20261226.46) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 105 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La compilación nocturna corrige respuestas a webhooks mal formados y reduce el tiempo de serialización de conversaciones en caché.
- **Impacto en la ficha:** Recalificación de 78.30 a 74.70 (-3.60). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.1.67-nightly.20261226.46` (2026-12-26) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.67-nightly.20261226.46
  - `v0.1.67-nightly.20261226.44` (2026-12-26) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.67-nightly.20261226.44
  - `v0.1.66` (2026-12-26) — https://github.com/swk-tools/threebot/releases/tag/v0.1.66
  - `v0.1.66-nightly.20261226.43` (2026-12-26) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.66-nightly.20261226.43
  - `v0.1.66-nightly.20261225.42` (2026-12-25) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.66-nightly.20261225.42
  - `v0.1.66-nightly.20261225.41` (2026-12-25) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.66-nightly.20261225.41
  - `v0.1.66-nightly.20261225.40` (2026-12-25) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.66-nightly.20261225.40
  - `v0.1.65` (2026-12-25) — https://github.com/swk-tools/threebot/releases/tag/v0.1.65
  - `v0.1.65-nightly.20261225.39` (2026-12-25) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.65-nightly.20261225.39
  - `v0.1.65-nightly.20261224.38` (2026-12-24) _(pre-release)_ — https://github.com/swk-tools/threebot/releases/tag/v0.1.65-nightly.20261224.38

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/swk-tools/threebot) · consultado 2026-12-26
- [README de la revisión](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/swk-tools/threebot/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/swk-tools/threebot/commit/c993dc96e4fa6a7e6eac93b8bb9fec744c60ebbc) · consultado 2026-12-26
- [Publicación v0.1.67-nightly.20261226.46](https://github.com/swk-tools/threebot/releases/tag/v0.1.67-nightly.20261226.46) · consultado 2026-12-26
- [Última estable localizada](https://github.com/swk-tools/threebot/releases/tag/v0.1.66) · consultado 2026-12-26
- [routine-handoffs.mts · L915](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/routine-handoffs.mts#L915) · consultado 2026-12-26
- [handoff.mts · L72](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/handoff.mts#L72) · consultado 2026-12-26
- [Chat.tsx · L280](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/web/src/components/Chat.tsx#L280) · consultado 2026-12-26
- [browser-mcp.mts · L98](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/browser-mcp.mts#L98) · consultado 2026-12-26
- [memory.mts · L108](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/memory.mts#L108) · consultado 2026-12-26
- [chat-permissions.mts · L61](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/chat-permissions.mts#L61) · consultado 2026-12-26
- [sandbox.mts · L20](https://github.com/swk-tools/threebot/blob/fc3469cc990310fdc637fc93ee4fc8389c105294/server/sandbox.mts#L20) · consultado 2026-12-26
- [Reporte en GitHub #597](https://github.com/swk-tools/threebot/issues/597) · consultado 2026-12-26

---

### #33 · agentvivekkumar/dontbemichael (Tier A · 74.45/100 · ADN 68/100)

#### Metadatos clave

- **Slug:** `agentvivekkumar-dontbemichael`
- **Ranking:** #33 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** agentvivekkumar
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/agentvivekkumar/dontbemichael
- **Web oficial:** https://dontbemichael.com
- [Dossier de investigación](./research/agentvivekkumar-dontbemichael/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,593 estrellas · 629 forks · 156 issues abiertos · creado `2026-09-15` · último push `2026-12-26T19:15:24Z`
- **Topics GitHub:** agentic, agentic-ai, ai, ai-agents, ai-assistant, anthropic, business-automation, claude, claude-code, desktop-app, electron, email-automation, local-first, macos, multi-agent, office-automation, open-source, privacy, small-business, windows
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Una oficina de agentes para tu negocio.
- **Resumen:** Una «oficina» de agentes de IA de escritorio (macOS y Windows) para pequeñas empresas: Michael, el office manager, reparte el trabajo entre compañeros con rol, carpeta y memoria propios, y te escala en la bandeja «Needs you» solo lo que requiere tu decisión. Todo corre en tu computadora y se apoya en tus suscripciones existentes de Claude Code y Codex.
- **Perfil, rutinas y control:** Miembros con notas y procedimientos por carpeta. Horarios tramitados por el coordinador. Revisión del correo antes del envío.

#### Revisión de código y uso

Código examinado en [v0.7.4 · 417c5124](https://github.com/agentvivekkumar/dontbemichael/commit/417c512444bb2a61a42ad0f69df73d04840ffe64) del 2026-12-26.
La nota anterior del 2026-12-10 fue **70.15**. La nueva es **74.45**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 60 | **74** | Tramita propuestas de horario y permite que el responsable apruebe o consulte al dueño. La operación depende de los motores locales. [Código · L183](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183) |
| Bots y equipo | 90 | **86** | Detecta una asignación entre pares y la deriva al responsable. Funciona bien para una jerarquía centralizada. [Código · L51](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/shared/handoffRule.ts#L51) |
| Interfaz | 57 | **80** | Permite revisar los traspasos de un trabajo y enviar una decisión. En correo conserva los cambios solicitados. [Código · L526](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/renderer/src/components/JobChangeReview.tsx#L526) |
| Uso de PC | 67 | **48** | Abre terminales en carpetas concretas y aprovecha herramientas conectadas. No confirmé manejo general de ventanas. [Código · L26](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/terminalAtFolder.ts#L26) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #847](https://github.com/agentvivekkumar/dontbemichael/issues/847) (2026-12-17, cerrado al corte). Tras agotar la cuota de Claude, un usuario de 0.6.5 no pudo cerrar la oficina. El mantenedor comunicó la corrección en 0.6.8.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 77 | 15% | 11.55 |
| **Autonomía** | `autonomia` | 74 | 15% | 11.10 |
| **Uso de PC** | `computadora` | 48 | 15% | 7.20 |
| **Memoria** | `memoria` | 81 | 10% | 8.10 |
| **Rutinas** | `rutinas` | 77 | 10% | 7.70 |
| **Bots y equipo** | `equipo` | 86 | 10% | 8.60 |
| **Control y permisos** | `confianza` | 82 | 10% | 8.20 |
| **Interfaz** | `producto` | 80 | 15% | 12.00 |
| **Grok Score Total** | `total` | **74.45** | **100%** | **Tier A** (+5.55 puntos para Tier S) |

#### ADN Grok Bot (68/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada miembro tiene un cargo y una carpeta asignada.](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Miembros con notas y procedimientos por carpeta](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/teamMemory.ts#L19)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Horarios tramitados por el coordinador](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183)
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Detecta una asignación entre pares y la deriva al responsable. Funciona bien para una jerarquía centralizada.](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/shared/handoffRule.ts#L51)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Revisión del correo antes del envío](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/mailApprovals.ts#L479)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Tramita propuestas de horario y permite que el responsable apruebe o consulte al dueño. La operación depende de los motores locales.](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183)

#### Fortalezas

- Especialmente útil para centralizar encargos y revisar mensajes antes de enviarlos.

#### Carencias y Riesgos

- El coordinador y la cuota del motor pueden frenar a toda la oficina.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.7.4](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.4) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 72 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Las preguntas omitidas vuelven al usuario y se ajusta el seguimiento de decisiones en la oficina.
- **Impacto en la ficha:** Recalificación de 70.15 a 74.45 (+4.30). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.7.4` (2026-12-26) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.4
  - `v0.7.3` (2026-12-24) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.3
  - `v0.7.2` (2026-12-23) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.2
  - `v0.7.1` (2026-12-23) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.1
  - `v0.7.0` (2026-12-22) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.0
  - `v0.6.9` (2026-12-21) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.9
  - `v0.6.8` (2026-12-20) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.8
  - `v0.6.7` (2026-12-19) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.7
  - `v0.6.6` (2026-12-18) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.6
  - `v0.6.5` (2026-12-17) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.6.5

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/agentvivekkumar/dontbemichael) · consultado 2026-12-26
- [README de la revisión](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/agentvivekkumar/dontbemichael/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/agentvivekkumar/dontbemichael/commit/29686a0cc06434385bd5b23f5a6e45b949d0e7d3) · consultado 2026-12-26
- [Publicación v0.7.4](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.7.4) · consultado 2026-12-26
- [scheduleRequests.ts · L183](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/scheduleRequests.ts#L183) · consultado 2026-12-26
- [handoffRule.ts · L51](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/shared/handoffRule.ts#L51) · consultado 2026-12-26
- [JobChangeReview.tsx · L526](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/renderer/src/components/JobChangeReview.tsx#L526) · consultado 2026-12-26
- [terminalAtFolder.ts · L26](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/terminalAtFolder.ts#L26) · consultado 2026-12-26
- [teamMemory.ts · L19](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/teamMemory.ts#L19) · consultado 2026-12-26
- [mailApprovals.ts · L479](https://github.com/agentvivekkumar/dontbemichael/blob/417c512444bb2a61a42ad0f69df73d04840ffe64/src/main/mailApprovals.ts#L479) · consultado 2026-12-26
- [Reporte en GitHub #847](https://github.com/agentvivekkumar/dontbemichael/issues/847) · consultado 2026-12-26

---

### #34 · modelflare-ai/AnyModelBot (Tier A · 73.60/100 · ADN 88/100)

#### Metadatos clave

- **Slug:** `modelflare-ai-anymodelbot`
- **Ranking:** #34 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** modelflare-ai
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/modelflare-ai/AnyModelBot
- **Web oficial:** https://anymodel.bot/
- [Dossier de investigación](./research/modelflare-ai-anymodelbot/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux
- **Canales:** Telegram · Slack · Discord · WeChat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 5,409 estrellas · 147 forks · 3 issues abiertos · creado `2026-10-27` · último push `2026-12-20T07:35:46Z`
- **Topics GitHub:** ai-agent, alternative, api, api-relay, assistant, chatbot, claude, computer-use, deepseek, feishu, gemini, glm, gpt, kimi, llm, local-first, modelflare, multi-model, relay, wechat
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Bots locales con memoria y workspace.
- **Resumen:** AnyModelBot es una app de escritorio open source (MIT) y local-first que te da tus propios bots personales con nombre, modelo, workspace y memoria propios, capaces de leer y escribir archivos, ejecutar comandos y operar tu escritorio. Se usa desde la app o desde WeChat, Feishu, Telegram, Slack y Discord, con aprobaciones antes de salir del workspace y tareas en segundo plano con reglas programadas.
- **Perfil, rutinas y control:** Identidades con recuerdos por tema. Reglas vencidas procesadas por temporizador. Puerta de permiso antes de actuar en pantalla.

#### Revisión de código y uso

Código examinado en [v0.1.54 · ad715e5e](https://github.com/modelflare-ai/AnyModelBot/commit/ad715e5e219eb8702fc98daae6d8a87624e1bc13) del 2026-12-13.
La nota anterior del 2026-12-10 fue **80.40**. La nueva es **73.60**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **74** | El planificador procesa reglas vencidas y programa la siguiente comprobación. Necesita que el servicio local esté activo. [Código · L73](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tasks/scheduler.ts#L73) |
| Bots y equipo | 55 | **43** | Administra identidades y cuentas por bot. La hoja de ruta aún marca como pendiente que uno encargue trabajo a otro. [Código · L13](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/lib/bots.js#L13) |
| Interfaz | 65 | **74** | Los controles de decisión se bloquean mientras se procesa una respuesta. La gestión se concentra en el chat. [Código · L210](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/screens/chat.js#L210) |
| Uso de PC | 89 | **78** | Antes de pasar la operación al controlador consulta los permisos de la sesión. El modo directo de Mac sigue en beta. [Código · L47](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #71](https://github.com/modelflare-ai/AnyModelBot/issues/71) (2026-11-13, cerrado al corte). Se documentó un cierre al arrancar en una edición preliminar de Windows 11 con 0.1.31 y 0.1.32. El caso es anterior y está cerrado.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 74 | 15% | 11.10 |
| **Uso de PC** | `computadora` | 78 | 15% | 11.70 |
| **Memoria** | `memoria` | 81 | 10% | 8.10 |
| **Rutinas** | `rutinas` | 75 | 10% | 7.50 |
| **Bots y equipo** | `equipo` | 43 | 10% | 4.30 |
| **Control y permisos** | `confianza` | 81 | 10% | 8.10 |
| **Interfaz** | `producto` | 74 | 15% | 11.10 |
| **Grok Score Total** | `total` | **73.60** | **100%** | **Tier A** (+6.40 puntos para Tier S) |

#### ADN Grok Bot (88/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada bot tiene perfil, cuenta y modelo configurables.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/ui/lib/bots.js#L13)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Antes de pasar la operación al controlador consulta los permisos de la sesión. El modo directo de Mac sigue en beta.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47)
- ✅ **Memoria** (`memoria`, peso 10):
  - [Identidades con recuerdos por tema](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/agent/memory.ts#L327)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Reglas vencidas procesadas por temporizador](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tasks/scheduler.ts#L73)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Antes de pasar la operación al controlador consulta los permisos de la sesión. El modo directo de Mac sigue en beta.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47)
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Puerta de permiso antes de actuar en pantalla](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/dsh-runtime/plugins/amb-computer-use-gate.mjs#L47)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [El planificador procesa reglas vencidas y programa la siguiente comprobación. Necesita que el servicio local esté activo.](https://github.com/modelflare-ai/AnyModelBot/blob/ad715e5e219eb8702fc98daae6d8a87624e1bc13/src/tasks/scheduler.ts#L73)

#### Fortalezas

- Adecuado para separar asistentes personales por modelo y memoria.

#### Carencias y Riesgos

- Tener varios perfiles aún deja en manos del usuario el traspaso de trabajo.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.54](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.54) · **Fecha:** 2026-12-13 (hace 13 días)
- **Estado:** reciente · **Releases en 90 días:** 49 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Una miniatura ilegible deja de cerrar la aplicación. También cambia la presentación de los métodos de recarga.
- **Impacto en la ficha:** Recalificación de 80.40 a 73.60 (-6.80). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.1.54` (2026-12-13) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.54
  - `v0.1.53` (2026-12-03) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.53
  - `v0.1.52` (2026-12-03) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.52
  - `v0.1.51` (2026-12-02) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.51
  - `v0.1.50` (2026-12-01) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.50
  - `v0.1.49` (2026-11-26) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.49
  - `v0.1.48` (2026-11-24) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.48
  - `v0.1.47` (2026-11-22) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.47
  - `v0.1.46` (2026-11-22) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.46
  - `v0.1.45` (2026-11-22) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.45

#### Fuentes de código, documentación y experiencias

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

### #35 · 777genius/agent-teams-ai (Tier A · 72.55/100 · ADN 58/100)

#### Metadatos clave

- **Slug:** `777genius-agent-teams-ai`
- **Ranking:** #35 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** 777genius
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/777genius/agent-teams-ai
- **Web oficial:** https://agentteams.live
- [Dossier de investigación](./research/777genius-agent-teams-ai/dossier.md)
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,695 estrellas · 425 forks · 65 issues abiertos · creado `2026-02-21` · último push `2026-12-26T19:21:33Z`
- **Topics GitHub:** agent-orchestration, agent-teams, agent-to-agent, ai-agents, claude, claude-code, codex, coding-agent, cursor, developer-tools, electron, github-copilot, kiro, llm, mcp-server, multi-agent, multi-agent-systems, openai, opencode, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **70/100**

#### Descripción y evaluación

- **Tagline:** Equipos de agentes con roles.
- **Resumen:** App de escritorio gratuita (Electron/TypeScript) para montar equipos de agentes con roles y un tablero kanban: los agentes toman tareas, se mensajean entre ellos y se revisan el trabajo mientras tú das órdenes de alto nivel. Envuelve Claude Code, Codex, OpenCode, Cursor, Grok, Copilot y más de 300 modelos, y se dirige a quien quiere una 'empresa de IA' sin programar.
- **Perfil, rutinas y control:** Miembros con roles y contexto de sesión. Tareas con calentamiento y reintentos. Coordinación de solicitudes y plazos de respuesta.

#### Revisión de código y uso

Código examinado en [main · 970bb55c](https://github.com/777genius/agent-teams-ai/commit/970bb55c130213c98e563cea524b4f8b2c7afdff) del 2026-12-26.
La nota anterior del 2026-12-10 fue **63.35**. La nueva es **72.55**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 60 | **75** | Registra nuevos intentos tras fallos y limita el número de repeticiones de una tarea programada. [Código · L725](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725) |
| Bots y equipo | 90 | **87** | Guarda tareas del equipo mediante escritura atómica y verifica cambios. El tablero enlaza responsables, revisiones y resultados. [Código · L96](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/TeamTaskWriter.ts#L96) |
| Interfaz | 61 | **81** | La tarjeta de tarea permite aprobar o pedir cambios. El coordinador contempla tiempos de espera al pedir permisos. [Código · L146](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/features/agent-graph/renderer/ui/GraphTaskCard.tsx#L146) |
| Uso de PC | 55 | **51** | Crea terminales locales. Para manejar el navegador depende del proveedor y de las herramientas MCP disponibles. [Código · L50](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/infrastructure/PtyTerminalService.ts#L50) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #1411](https://github.com/777genius/agent-teams-ai/issues/1411) (2026-12-15, abierto al corte). En Linux con 2.19.0 dos agentes Codex detectaron Playwright, pero sus navegaciones fueron rechazadas. Los registros no aclaran quién rechazó la petición.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 75 | 15% | 11.25 |
| **Uso de PC** | `computadora` | 51 | 15% | 7.65 |
| **Memoria** | `memoria` | 54 | 10% | 5.40 |
| **Rutinas** | `rutinas` | 79 | 10% | 7.90 |
| **Bots y equipo** | `equipo` | 87 | 10% | 8.70 |
| **Control y permisos** | `confianza` | 78 | 10% | 7.80 |
| **Interfaz** | `producto` | 81 | 15% | 12.15 |
| **Grok Score Total** | `total` | **72.55** | **100%** | **Tier A** (+7.45 puntos para Tier S) |

#### ADN Grok Bot (58/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El equipo identifica a cada miembro por su función y su tarea.](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Memoria** (`memoria`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Tareas con calentamiento y reintentos](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725)
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Guarda tareas del equipo mediante escritura atómica y verifica cambios. El tablero enlaza responsables, revisiones y resultados.](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/TeamTaskWriter.ts#L96)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Coordinación de solicitudes y plazos de respuesta](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/approvals/RuntimeToolApprovalCoordinator.ts#L288)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Registra nuevos intentos tras fallos y limita el número de repeticiones de una tarea programada.](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725)

#### Fortalezas

- Recomendable cuando importan el tablero de trabajo y la revisión entre compañeros.

#### Carencias y Riesgos

- La disponibilidad de una herramienta conectada no asegura que el motor pueda completar la interacción.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.19.0](https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0) · **Fecha:** 2026-11-25 (hace 31 días)
- **Estado:** estable · **Releases en 90 días:** 8 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La última publicación incorpora una vista de atención compartida y plantillas de equipo. La rama de diciembre incluye cambios posteriores de interfaz.
- **Impacto en la ficha:** Recalificación de 63.35 a 72.55 (+9.20). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v2.19.0` (2026-11-25) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0
  - `v2.18.7` (2026-11-11) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.7
  - `v2.18.6` (2026-11-05) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.6
  - `v2.18.4` (2026-10-27) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.4
  - `v2.17.10` (2026-10-09) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.17.10
  - `v2.17.6` (2026-10-08) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.17.6
  - `v2.17.1` (2026-09-28) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.17.1
  - `v2.17.0` (2026-09-28) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.17.0
  - `v2.15.0` (2026-09-19) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.15.0
  - `v2.14.2` (2026-09-11) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.14.2

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/777genius/agent-teams-ai) · consultado 2026-12-26
- [README de la revisión](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/777genius/agent-teams-ai/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/777genius/agent-teams-ai/commit/970bb55c130213c98e563cea524b4f8b2c7afdff) · consultado 2026-12-26
- [Publicación v2.19.0](https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0) · consultado 2026-12-26
- [SchedulerService.ts · L725](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725) · consultado 2026-12-26
- [TeamTaskWriter.ts · L96](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/TeamTaskWriter.ts#L96) · consultado 2026-12-26
- [GraphTaskCard.tsx · L146](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/features/agent-graph/renderer/ui/GraphTaskCard.tsx#L146) · consultado 2026-12-26
- [PtyTerminalService.ts · L50](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/infrastructure/PtyTerminalService.ts#L50) · consultado 2026-12-26
- [RuntimeToolApprovalCoordinator.ts · L288](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/approvals/RuntimeToolApprovalCoordinator.ts#L288) · consultado 2026-12-26
- [Reporte en GitHub #1411](https://github.com/777genius/agent-teams-ai/issues/1411) · consultado 2026-12-26

---

### #36 · anshcantcode/benchhand (Tier A · 72.40/100 · ADN 62/100)

#### Metadatos clave

- **Slug:** `anshcantcode-benchhand`
- **Ranking:** #36 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** anshcantcode
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/anshcantcode/benchhand
- **Web oficial:** https://github.com/anshcantcode/benchhand
- [Dossier de investigación](./research/anshcantcode-benchhand/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Windows · Linux
- **Canales:** Escritorio · Terminal
- **Modelos compatibles:** Ollama, LM Studio, OpenAI compatibles, Anthropic y CLI
- **Estadísticas GitHub:** 5 estrellas · 1 forks · 10 issues abiertos · creado `2026-10-20` · último push `2026-12-22T23:53:59Z`
- **Topics GitHub:** ai-agents, ai-assistants, automation, desktopapp, human-in-the-loop, llm, lm-studio, local-llm, mcp, model-context-protocol, ollama, privacy, rust, self-hosted, tauri
- **Revisión editorial:** fecha `2026-12-26` · confianza **60/100**

#### Descripción y evaluación

- **Tagline:** Compañeros de escritorio con acciones revisables
- **Resumen:** Aplicación local de asistentes con roles. Guarda trabajos y eventos en SQLite, ejecuta tareas y envía trabajo a otros compañeros. El usuario puede conectar carpetas y editar acciones propuestas antes de autorizarlas.
- **Perfil, rutinas y control:** Compañeros con rol e historial de tareas. Registro de ejecuciones y control de solapamientos. Edición de los argumentos antes de autorizar.

#### Revisión de código y uso

Código examinado en [main · af0a8909](https://github.com/anshcantcode/benchhand/commit/af0a89092c9ce9d37265e575edaac5481d8630ca) del 2026-12-16.
La nota anterior del 2026-12-10 fue **64.80**. La nueva es **72.40**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 65 | **72** | Comprueba cuántas tareas siguen activas antes de lanzar otra ejecución programada y conserva su historial. [Código · L276](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L276) |
| Bots y equipo | 72 | **74** | Limita a 32 las tareas delegadas. Se pueden distribuir encargos sin dar por probada la coordinación de proyectos prolongados. [Código · L360](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L360) |
| Interfaz | 60 | **72** | El motor informa al agente cuando el usuario corrige los datos de una acción antes de autorizarla. [Código · L581](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/agent.rs#L581) |
| Uso de PC | 58 | **80** | Admite mover el puntero, pulsar y arrastrar. El acceso depende de las preferencias y del entorno gráfico local. [Código · L283](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/computer.rs#L283) |

#### Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 76 | 15% | 11.40 |
| **Autonomía** | `autonomia` | 72 | 15% | 10.80 |
| **Uso de PC** | `computadora` | 80 | 15% | 12.00 |
| **Memoria** | `memoria` | 40 | 10% | 4.00 |
| **Rutinas** | `rutinas` | 76 | 10% | 7.60 |
| **Bots y equipo** | `equipo` | 74 | 10% | 7.40 |
| **Control y permisos** | `confianza` | 84 | 10% | 8.40 |
| **Interfaz** | `producto` | 72 | 15% | 10.80 |
| **Grok Score Total** | `total` | **72.40** | **100%** | **Tier A** (+7.60 puntos para Tier S) |

#### ADN Grok Bot (62/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Se definen compañeros con funciones asignadas.](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/agent.rs#L581)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Memoria** (`memoria`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Registro de ejecuciones y control de solapamientos](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/README.md)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Admite mover el puntero, pulsar y arrastrar. El acceso depende de las preferencias y del entorno gráfico local.](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/computer.rs#L283)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Limita a 32 las tareas delegadas. Se pueden distribuir encargos sin dar por probada la coordinación de proyectos prolongados.](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L360)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Edición de los argumentos antes de autorizar](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/README.md)
- ❌ **Desatendido** (`desatendido`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.

#### Fortalezas

- Buen control de las acciones propuestas antes de que lleguen al equipo.

#### Carencias y Riesgos

- El historial de tareas no basta para acreditar memoria duradera por bot. Falta contraste independiente de uso.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.4.3](https://github.com/anshcantcode/benchhand/releases/tag/v0.4.3) · **Fecha:** 2026-10-27 (hace 60 días)
- **Estado:** estable · **Releases en 90 días:** 8 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La versión preliminar añade un cliente de terminal que comparte el motor y las autorizaciones del escritorio. La rama posterior actualiza dependencias.
- **Impacto en la ficha:** Recalificación de 64.80 a 72.40 (+7.60). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.4.3` (2026-10-27) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.4.3
  - `v0.4.2` (2026-10-21) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.4.2
  - `v0.4.1` (2026-10-21) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.4.1
  - `v0.4.0` (2026-10-21) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.4.0
  - `v0.3.2` (2026-10-20) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.3.2
  - `v0.3.1` (2026-10-20) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.3.1
  - `v0.3.0` (2026-10-20) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.3.0
  - `v0.2.0` (2026-10-20) _(pre-release)_ — https://github.com/anshcantcode/benchhand/releases/tag/v0.2.0

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/anshcantcode/benchhand) · consultado 2026-12-26
- [README de la revisión](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/anshcantcode/benchhand/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/anshcantcode/benchhand/commit/af0a89092c9ce9d37265e575edaac5481d8630ca) · consultado 2026-12-26
- [Publicación v0.4.3](https://github.com/anshcantcode/benchhand/releases/tag/v0.4.3) · consultado 2026-12-26
- [orchestration.rs · L276](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L276) · consultado 2026-12-26
- [orchestration.rs · L360](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/orchestration.rs#L360) · consultado 2026-12-26
- [agent.rs · L581](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/agent.rs#L581) · consultado 2026-12-26
- [computer.rs · L283](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/src-tauri/src/computer.rs#L283) · consultado 2026-12-26
- [app.js · L1793](https://github.com/anshcantcode/benchhand/blob/af0a89092c9ce9d37265e575edaac5481d8630ca/frontend/app.js#L1793) · consultado 2026-12-26

---

### #37 · nitrictech/sugabots (Tier A · 72.00/100 · ADN 76/100)

> **⚠️ AVISO NEGATIVO — LICENCIA Y USO COMERCIAL (Licencia modificada · MIT (texto modificado)):** El README declara MIT para el código y señala excepciones en los recursos gráficos. El texto de LICENSE.md usa «member» en la concesión. Conviene revisar ambas fuentes antes de reutilizar el proyecto.

#### Metadatos clave

- **Slug:** `nitrictech-sugabots`
- **Ranking:** #37 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** nitrictech
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/nitrictech/sugabots
- **Web oficial:** https://github.com/nitrictech/sugabots
- [Dossier de investigación](./research/nitrictech-sugabots/dossier.md)
- **Licencia:** `MIT (texto modificado)` (**Tipo:** Licencia modificada)
- **Modelo de precio:** `free` · **Uso / Precio:** Autoalojable
- **Detalle de uso (personal vs. business / costos):** El código y los recursos visuales tienen avisos distintos. Pueden aplicarse costes de modelos y alojamiento.
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · Linux · macOS · Windows
- **Canales:** Chat web
- **Modelos compatibles:** OpenAI y Anthropic compatibles, modelos locales
- **Estadísticas GitHub:** 105 estrellas · 18 forks · 10 issues abiertos · creado `2026-09-22` · último push `2026-12-26T21:37:31Z`
- **Topics GitHub:** agent-collaboration, agent-platform, agentic-ai, agents, ai-agents, ai-collaboration, ai-workspaces, anthropic, claude, grok-bot, grok-bot-alternative, meta-muse, multi-agent, ollama, open-source-alternative, openai, openrouter, self-hosted, self-hosted-ai, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **70/100**

#### Descripción y evaluación

- **Tagline:** Bots y personas en proyectos compartidos
- **Resumen:** Espacio de trabajo para personas y bots que comparten proyectos, canales, resultados y controles. Cada bot tiene identidad, instrucciones, modelo y acceso asignado a herramientas. Una persona puede tener un asistente privado dentro de la misma instalación.
- **Perfil, rutinas y control:** Identidades por proyecto y archivos comunes. Horarios, webhooks y actividad de GitHub. Vinculación entre herramienta y permiso pendiente.

#### Revisión de código y uso

Código examinado en [main · a565b1df](https://github.com/nitrictech/sugabots/commit/a565b1df824231e177102787769e148d6a4b1191) del 2026-12-26.
La nota anterior del 2026-12-10 fue **78.35**. La nueva es **72.00**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 80 | **79** | Lleva el registro de reintentos por disparador. Si se detiene el proceso, esa estructura por sí sola no acredita recuperación durable. [Código · L123](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/server/src/scheduler/scheduler.ts#L123) |
| Bots y equipo | 86 | **72** | Verifica si el participante puede acceder al bot. El proyecto describe colaboraciones mediante menciones en un chat compartido. [Código · L37](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/proofs/reaches-bot.ts#L37) |
| Interfaz | 72 | **75** | Identifica al bot y la herramienta que pide acceso y muestra el desenlace de la solicitud. [Código · L93](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/web/src/screens/ApprovalPage.tsx#L93) |
| Uso de PC | 86 | **62** | Ejecuta comandos en un entorno con disco y limita la salida. No confirmé manipulación de ventanas de escritorio. [Código · L414](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/computers/computers.ts#L414) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #471](https://github.com/nitrictech/sugabots/issues/471) (2026-10-25, cerrado al corte). Una petición de acceso con suscripción de Claude recibió una aclaración sobre el uso de API. Es una consulta de compatibilidad, no una prueba de rendimiento.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 76 | 15% | 11.40 |
| **Autonomía** | `autonomia` | 79 | 15% | 11.85 |
| **Uso de PC** | `computadora` | 62 | 15% | 9.30 |
| **Memoria** | `memoria` | 46 | 10% | 4.60 |
| **Rutinas** | `rutinas` | 83 | 10% | 8.30 |
| **Bots y equipo** | `equipo` | 72 | 10% | 7.20 |
| **Control y permisos** | `confianza` | 81 | 10% | 8.10 |
| **Interfaz** | `producto` | 75 | 15% | 11.25 |
| **Grok Score Total** | `total` | **72.00** | **100%** | **Tier A** (+8.00 puntos para Tier S) |

#### ADN Grok Bot (76/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada bot tiene instrucciones y acceso a herramientas por proyecto.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/proofs/reaches-bot.ts#L37)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Ejecuta comandos en un entorno con disco y limita la salida. No confirmé manipulación de ventanas de escritorio.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/computers/computers.ts#L414)
- ❌ **Memoria** (`memoria`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Horarios, webhooks y actividad de GitHub](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/server/src/scheduler/scheduler.ts#L123)
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Verifica si el participante puede acceder al bot. El proyecto describe colaboraciones mediante menciones en un chat compartido.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/core/src/proofs/reaches-bot.ts#L37)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Vinculación entre herramienta y permiso pendiente](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/web/src/screens/ApprovalPage.tsx#L93)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Lleva el registro de reintentos por disparador. Si se detiene el proceso, esa estructura por sí sola no acredita recuperación durable.](https://github.com/nitrictech/sugabots/blob/a565b1df824231e177102787769e148d6a4b1191/packages/server/src/scheduler/scheduler.ts#L123)

#### Fortalezas

- Sirve para coordinar personas y bots alrededor de una conversación.

#### Carencias y Riesgos

- Los archivos y el historial compartidos dejan sin demostrar un recuerdo recuperable por cada bot.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.5.0](https://github.com/nitrictech/sugabots/releases/tag/v0.5.0) · **Fecha:** 2026-11-06 (hace 50 días)
- **Estado:** estable · **Releases en 90 días:** 10 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La última publicación mejora las menciones y el formato de resúmenes. El código de la rama de diciembre es posterior al paquete de noviembre.
- **Impacto en la ficha:** Recalificación de 78.35 a 72.00 (-6.35). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.5.0` (2026-11-06) — https://github.com/nitrictech/sugabots/releases/tag/v0.5.0
  - `v0.4.1` (2026-11-03) — https://github.com/nitrictech/sugabots/releases/tag/v0.4.1
  - `v0.4.0` (2026-11-03) — https://github.com/nitrictech/sugabots/releases/tag/v0.4.0
  - `v0.3.1` (2026-10-28) — https://github.com/nitrictech/sugabots/releases/tag/v0.3.1
  - `v0.3.0` (2026-10-27) — https://github.com/nitrictech/sugabots/releases/tag/v0.3.0
  - `v0.2.0` (2026-10-08) — https://github.com/nitrictech/sugabots/releases/tag/v0.2.0
  - `v0.1.2` (2026-10-02) — https://github.com/nitrictech/sugabots/releases/tag/v0.1.2
  - `v0.1.1` (2026-10-02) — https://github.com/nitrictech/sugabots/releases/tag/v0.1.1
  - `v0.1.0` (2026-10-02) — https://github.com/nitrictech/sugabots/releases/tag/v0.1.0
  - `v0.0.1` (2026-09-30) — https://github.com/nitrictech/sugabots/releases/tag/v0.0.1

#### Fuentes de código, documentación y experiencias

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

### #38 · Vexillon-ai/MIRA (Tier A · 71.50/100 · ADN 56/100)

#### Metadatos clave

- **Slug:** `vexillon-ai-mira`
- **Ranking:** #38 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** agentes 2025
- **Maker:** Vexillon-ai
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/Vexillon-ai/MIRA
- **Web oficial:** https://github.com/Vexillon-ai/MIRA
- [Dossier de investigación](./research/vexillon-ai-mira/dossier.md)
- **Licencia:** `AGPL-3.0-or-later` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · Linux · macOS · Windows
- **Canales:** Signal · Telegram · Discord · Matrix · WhatsApp · Slack · Email · Web
- **Modelos compatibles:** Anthropic, OpenAI, OpenRouter, DeepSeek, Gemini y modelos locales
- **Estadísticas GitHub:** 23 estrellas · 6 forks · 0 issues abiertos · creado `2026-05-29` · último push `2026-12-26T14:06:16Z`
- **Topics GitHub:** —
- **Revisión editorial:** fecha `2026-12-26` · confianza **75/100**

#### Descripción y evaluación

- **Tagline:** Compañero proactivo con memoria por usuario
- **Resumen:** Agente personal que toma la iniciativa. Hace comprobaciones, entrega informes, escucha y genera voz y recuerda hechos por usuario. Se instala como un gateway con almacenamiento y proveedores configurables.
- **Perfil, rutinas y control:** Compañero con recuerdos filtrados por usuario y grupo. Informes y comprobaciones periódicas. Revisión de horarios y wiki.

#### Revisión de código y uso

Código examinado en [v0.401.1 · 999bbe42](https://github.com/Vexillon-ai/MIRA/commit/999bbe4263e760abfd34c79020672da36232c79b) del 2026-12-26.
La nota anterior del 2026-12-10 fue **71.40**. La nueva es **71.50**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **76** | El planificador genera informes por usuario y registra los fallos. También existen tareas de mantenimiento de la memoria. [Código · L352](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352) |
| Bots y equipo | 58 | **54** | Enlaza los resultados de pasos y registra rechazos. La evidencia respalda flujos con trabajadores más que una plantilla de bots autónomos. [Código · L174](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/agent/orchestrator.rs#L174) |
| Interfaz | 71 | **72** | Permite agrupar y exportar conversaciones. Los permisos revisados incluyen acciones sobre horarios y contenido de la wiki. [Código · L145](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/web/src/pages/ConversationsPage.tsx#L145) |
| Uso de PC | 48 | **55** | Prepara Chrome para Puppeteer mediante MCP. El acceso a la terminal y a un navegador configurado queda lejos de un escritorio completo. [Código · L222](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/mcp/browser.rs#L222) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #18](https://github.com/Vexillon-ai/MIRA/issues/18) (2026-12-25, cerrado al corte). El autor del reporte detectó que 0.400.4 ignoraba la dimensión configurada. El equipo lo confirmó e incluyó la corrección en 0.401.1.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 75 | 15% | 11.25 |
| **Autonomía** | `autonomia` | 76 | 15% | 11.40 |
| **Uso de PC** | `computadora` | 55 | 15% | 8.25 |
| **Memoria** | `memoria` | 87 | 10% | 8.70 |
| **Rutinas** | `rutinas` | 81 | 10% | 8.10 |
| **Bots y equipo** | `equipo` | 54 | 10% | 5.40 |
| **Control y permisos** | `confianza` | 76 | 10% | 7.60 |
| **Interfaz** | `producto` | 72 | 15% | 10.80 |
| **Grok Score Total** | `total` | **71.50** | **100%** | **Tier A** (+8.50 puntos para Tier S) |

#### ADN Grok Bot (56/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El asistente mantiene una relación separada con cada usuario.](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Compañero con recuerdos filtrados por usuario y grupo](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/server/handlers/memory.rs#L334)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Informes y comprobaciones periódicas](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352)
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Revisión de horarios y wiki](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/tools/approvals.rs#L274)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [El planificador genera informes por usuario y registra los fallos. También existen tareas de mantenimiento de la memoria.](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352)

#### Fortalezas

- Muy interesante por la memoria que filtra lo visible para cada usuario y grupo.

#### Carencias y Riesgos

- El acceso a programas de escritorio y la coordinación de identidades independientes son limitados.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.401.1](https://github.com/Vexillon-ai/MIRA/releases/tag/v0.401.1) · **Fecha:** 2026-12-26 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 34 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La beta pública corrige el uso de modelos externos de representación de texto como BGE-M3 y amplía la configuración del proveedor principal.
- **Impacto en la ficha:** Recalificación de 71.40 a 71.50 (+0.10). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.401.1` (2026-12-26) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.401.1
  - `v0.400.4` (2026-12-21) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.400.4
  - `v0.397.0` (2026-11-28) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.397.0
  - `v0.396.1` (2026-11-28) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.396.1
  - `deps-onnxruntime-v1.20.1` (2026-11-27) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/deps-onnxruntime-v1.20.1
  - `v0.395.4` (2026-11-27) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.395.4
  - `v0.394.0` (2026-11-19) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.394.0
  - `v0.393.0` (2026-11-17) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.393.0
  - `v0.389.1` (2026-11-15) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.389.1
  - `v0.388.0` (2026-11-11) _(pre-release)_ — https://github.com/Vexillon-ai/MIRA/releases/tag/v0.388.0

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/Vexillon-ai/MIRA) · consultado 2026-12-26
- [README de la revisión](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Vexillon-ai/MIRA/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Vexillon-ai/MIRA/commit/999bbe4263e760abfd34c79020672da36232c79b) · consultado 2026-12-26
- [Publicación v0.401.1](https://github.com/Vexillon-ai/MIRA/releases/tag/v0.401.1) · consultado 2026-12-26
- [scheduler.rs · L352](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/companion/scheduler.rs#L352) · consultado 2026-12-26
- [orchestrator.rs · L174](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/agent/orchestrator.rs#L174) · consultado 2026-12-26
- [ConversationsPage.tsx · L145](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/web/src/pages/ConversationsPage.tsx#L145) · consultado 2026-12-26
- [browser.rs · L222](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/mcp/browser.rs#L222) · consultado 2026-12-26
- [memory.rs · L334](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/server/handlers/memory.rs#L334) · consultado 2026-12-26
- [approvals.rs · L274](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/tools/approvals.rs#L274) · consultado 2026-12-26
- [embedding_refresh.rs · L26](https://github.com/Vexillon-ai/MIRA/blob/999bbe4263e760abfd34c79020672da36232c79b/src/automations/heartbeats/embedding_refresh.rs#L26) · consultado 2026-12-26
- [Reporte en GitHub #18](https://github.com/Vexillon-ai/MIRA/issues/18) · consultado 2026-12-26

---

### #39 · HarnessMD/munder-difflin (Tier B · 69.90/100 · ADN 58/100)

#### Metadatos clave

- **Slug:** `harnessmd-munder-difflin`
- **Ranking:** #39 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** HarnessMD
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/HarnessMD/munder-difflin
- **Web oficial:** https://github.com/HarnessMD/munder-difflin
- [Dossier de investigación](./research/harnessmd-munder-difflin/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux
- **Canales:** Escritorio
- **Modelos compatibles:** CLI de Claude Code, Codex, Gemini y otros
- **Estadísticas GitHub:** 10,757 estrellas · 1,526 forks · 205 issues abiertos · creado `2026-05-31` · último push `2026-12-26T18:43:43Z`
- **Topics GitHub:** agent-harness, agent-orchestration, agent-team, agentic-ai, ai-agent, ai-agents, ai-assistant, ai-tools, autonomous-agents, claude-code, claude-cowork, codex, desktop-app, gemini-cli, grok, grok-bot-alternative, local-first, multi-agent, opencode, self-hosted
- **Revisión editorial:** fecha `2026-12-26` · confianza **70/100**

#### Descripción y evaluación

- **Tagline:** Munder Difflin Classic, oficina local para agentes de terminal.
- **Resumen:** Oficina visual local donde se contrata a agentes que se ejecutan como procesos separados. Cada miembro tiene su ubicación, su rol, buzón y memoria. Un coordinador dirige el trabajo y los resultados quedan en un tablero.
- **Perfil, rutinas y control:** Miembros con memoria y buzones por agente. Misiones programadas y webhooks. Permisos dependientes del motor.

#### Revisión de código y uso

Código examinado en [main · 7c699bde](https://github.com/HarnessMD/munder-difflin/commit/7c699bde633fcf72dca6ad0e6e62021ef43f41c1) del 2026-12-26.
La nota anterior del 2026-12-10 fue **72.15**. La nueva es **69.90**. El cambio incluye la revisión de criterios.
Etiqueta de fuente [v0.6.0](https://github.com/HarnessMD/munder-difflin/tree/v0.6.0).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 75 | **72** | Mantiene temporizadores por misión y los sincroniza al cambiar la configuración. La aplicación debe estar activa. [Código · L179](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/automationArming.ts#L179) |
| Bots y equipo | 89 | **84** | Intenta restaurar el equipo y distingue las sesiones perdidas de las recuperadas. Cada miembro depende de su propio motor de terminal. [Código · L243](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/hooks/useRestoreTeam.ts#L243) |
| Interfaz | 65 | **73** | Muestra el siguiente disparo y permite editar horarios. El estado de una consola puede exigir intervención directa. [Código · L248](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/triggers/SchedulesSection.tsx#L248) |
| Uso de PC | 55 | **45** | Recupera la visualización de la terminal local. No verifiqué control general del ratón, ventanas o un escritorio por agente. [Código · L43](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/terminalRecovery.ts#L43) |

#### Experiencias y reportes públicos

- [Reporte en GitHub #717](https://github.com/HarnessMD/munder-difflin/issues/717) (2026-10-08, abierto al corte). Un equipo de cuatro agentes en Windows con 0.5.5 valoró la experiencia, pero tuvo que intervenir en un envío y perdió un informe de cierre.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 74 | 15% | 11.10 |
| **Autonomía** | `autonomia` | 72 | 15% | 10.80 |
| **Uso de PC** | `computadora` | 45 | 15% | 6.75 |
| **Memoria** | `memoria` | 79 | 10% | 7.90 |
| **Rutinas** | `rutinas` | 77 | 10% | 7.70 |
| **Bots y equipo** | `equipo` | 84 | 10% | 8.40 |
| **Control y permisos** | `confianza` | 63 | 10% | 6.30 |
| **Interfaz** | `producto` | 73 | 15% | 10.95 |
| **Grok Score Total** | `total` | **69.90** | **100%** | **Tier B** (+0.10 puntos para Tier A) |

#### ADN Grok Bot (58/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada empleado tiene un rol y un buzón para recibir encargos.](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/hooks/useRestoreTeam.ts#L243)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Miembros con memoria y buzones por agente](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/memory.ts#L505)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Misiones programadas y webhooks](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/components/triggers/SchedulesSection.tsx#L248)
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Intenta restaurar el equipo y distingue las sesiones perdidas de las recuperadas. Cada miembro depende de su propio motor de terminal.](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/renderer/src/hooks/useRestoreTeam.ts#L243)
- ❌ **Aprobaciones** (`aprobaciones`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Mantiene temporizadores por misión y los sincroniza al cambiar la configuración. La aplicación debe estar activa.](https://github.com/HarnessMD/munder-difflin/blob/7c699bde633fcf72dca6ad0e6e62021ef43f41c1/src/main/automationArming.ts#L179)

#### Fortalezas

- Atractivo para organizar varios motores locales alrededor de un tablero y archivos de memoria.

#### Carencias y Riesgos

- La experiencia con los instaladores antiguos no se puede extrapolar a Classic compilado desde el repositorio.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.5.5](https://github.com/HarnessMD/munder-difflin/releases/tag/v0.5.5) · **Fecha:** 2026-10-01 (hace 86 días)
- **Estado:** estable · **Releases en 90 días:** 1 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Classic continúa como código fuente con etiqueta v0.6.0. La última publicación de instaladores en GitHub es 0.5.5 y corresponde a otra entrega.
- **Impacto en la ficha:** Recalificación de 72.15 a 69.90 (-2.25). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.5.5` (2026-10-01) — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.5.5
  - `v0.5.3` (2026-09-25) — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.5.3
  - `v0.5.2` (2026-09-09) — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.5.2
  - `v0.4.6` (2026-08-27) — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.4.6
  - `v0.4.7-rc.2` (2026-08-26) _(pre-release)_ — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.4.7-rc.2
  - `v0.4.7-rc.1` (2026-08-26) _(pre-release)_ — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.4.7-rc.1
  - `v0.4.6-rc.1` (2026-08-25) _(pre-release)_ — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.4.6-rc.1
  - `v0.4.5` (2026-08-22) — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.4.5
  - `v0.4.4` (2026-08-18) — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.4.4
  - `v0.4.4-rc.1` (2026-08-17) _(pre-release)_ — https://github.com/HarnessMD/munder-difflin/releases/tag/v0.4.4-rc.1

#### Fuentes de código, documentación y experiencias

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

### #40 · mandarwagh9/botroster (Tier B · 68.80/100 · ADN 90/100)

#### Metadatos clave

- **Slug:** `mandarwagh9-botroster`
- **Ranking:** #40 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** mandarwagh9
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/mandarwagh9/botroster
- **Web oficial:** https://github.com/mandarwagh9/botroster
- [Dossier de investigación](./research/mandarwagh9-botroster/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Prototipo (`prototype`)
- **Plataformas:** macOS · Windows · Linux
- **Canales:** Escritorio · Terminal
- **Modelos compatibles:** Endpoint de modelo compatible por HTTP
- **Estadísticas GitHub:** 54 estrellas · 15 forks · 1 issues abiertos · creado `2026-08-19` · último push `2026-12-14T15:37:53Z`
- **Topics GitHub:** agent-client-protocol, agents, ai-agents, llm, mcp, rust, self-hosted, tauri
- **Revisión editorial:** fecha `2026-12-26` · confianza **60/100**

#### Descripción y evaluación

- **Tagline:** Compañeros con nombre y una computadora compartida
- **Resumen:** Lista de compañeros con nombre, instrucciones, conversaciones y horarios que comparten una computadora de trabajo. Es un producto prealfa con agente, hub, invitado de herramientas y cliente ejecutables.
- **Perfil, rutinas y control:** Bots con encargos y conversaciones persistentes. Planificador interno o externo. Política del servicio central y tarjeta de terminal.

#### Revisión de código y uso

Código examinado en [main · 00433a61](https://github.com/mandarwagh9/botroster/commit/00433a618c6589f4bd24f9fbe9053aa4b61090e7) del 2026-12-14.
La nota anterior del 2026-12-10 fue **70.90**. La nueva es **68.80**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 73 | **68** | El bucle permite cancelar el turno durante la ejecución. El proyecto advierte que dos planificadores sobre la misma carpeta pueden duplicar rutinas. [Código · L588](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588) |
| Bots y equipo | 77 | **70** | Identifica al destinatario y le envía un mensaje desde el bot de origen. El alcance es más básico que un flujo con revisión de entregables. [Código · L103](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botrosterd/src/bot_tools.rs#L103) |
| Interfaz | 56 | **63** | La aplicación muestra fallos de lectura y permite enviar encargos. Hay también tarjetas de aprobación en la terminal. [Código · L819](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-app/ui/main.js#L819) |
| Uso de PC | 79 | **72** | Obtiene capturas del navegador en el equipo compartido. El invitado aún es un proceso local y el hipervisor figura como pendiente. [Código · L779](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779) |

#### Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 73 | 15% | 10.95 |
| **Autonomía** | `autonomia` | 68 | 15% | 10.20 |
| **Uso de PC** | `computadora` | 72 | 15% | 10.80 |
| **Memoria** | `memoria` | 56 | 10% | 5.60 |
| **Rutinas** | `rutinas` | 73 | 10% | 7.30 |
| **Bots y equipo** | `equipo` | 70 | 10% | 7.00 |
| **Control y permisos** | `confianza` | 75 | 10% | 7.50 |
| **Interfaz** | `producto` | 63 | 15% | 9.45 |
| **Grok Score Total** | `total` | **68.80** | **100%** | **Tier B** (+1.20 puntos para Tier A) |

#### ADN Grok Bot (90/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Los compañeros tienen nombre e instrucciones propias.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588)
- ✅ **Computadora propia** (`computadora`, peso 18):
  - [Obtiene capturas del navegador en el equipo compartido. El invitado aún es un proceso local y el hipervisor figura como pendiente.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779)
- ❌ **Memoria** (`memoria`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Planificador interno o externo](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-bots/src/schedule.rs#L272)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Obtiene capturas del navegador en el equipo compartido. El invitado aún es un proceso local y el hipervisor figura como pendiente.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779)
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Identifica al destinatario y le envía un mensaje desde el bot de origen. El alcance es más básico que un flujo con revisión de entregables.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botrosterd/src/bot_tools.rs#L103)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Política del servicio central y tarjeta de terminal](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-cli/src/approve.rs#L175)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [El bucle permite cancelar el turno durante la ejecución. El proyecto advierte que dos planificadores sobre la misma carpeta pueden duplicar rutinas.](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588)

#### Fortalezas

- Permite administrar varios bots sobre un único espacio de trabajo duradero.

#### Carencias y Riesgos

- Es una prealfa. Conservar la conversación no demuestra aprendizaje independiente por compañero.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.6.0](https://github.com/mandarwagh9/botroster/releases/tag/v0.6.0) · **Fecha:** 2026-10-02 (hace 85 días)
- **Estado:** estable · **Releases en 90 días:** 1 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** El último paquete corrige el control de salida de archivos. La rama de diciembre actualiza enlaces de la documentación.
- **Impacto en la ficha:** Recalificación de 70.90 a 68.80 (-2.10). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.6.0` (2026-10-02) — https://github.com/mandarwagh9/botroster/releases/tag/v0.6.0
  - `v0.5.1` (2026-08-29) — https://github.com/mandarwagh9/botroster/releases/tag/v0.5.1
  - `v0.5.0` (2026-08-29) — https://github.com/mandarwagh9/botroster/releases/tag/v0.5.0
  - `v0.4.1` (2026-08-25) — https://github.com/mandarwagh9/botroster/releases/tag/v0.4.1
  - `v0.4.0` (2026-08-25) — https://github.com/mandarwagh9/botroster/releases/tag/v0.4.0
  - `v0.3.1` (2026-08-25) — https://github.com/mandarwagh9/botroster/releases/tag/v0.3.1
  - `v0.3.0` (2026-08-25) — https://github.com/mandarwagh9/botroster/releases/tag/v0.3.0
  - `v0.2.0` (2026-08-25) — https://github.com/mandarwagh9/botroster/releases/tag/v0.2.0
  - `v0.1.0` (2026-08-19) — https://github.com/mandarwagh9/botroster/releases/tag/v0.1.0

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/mandarwagh9/botroster) · consultado 2026-12-26
- [README de la revisión](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/mandarwagh9/botroster/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/mandarwagh9/botroster/commit/00433a618c6589f4bd24f9fbe9053aa4b61090e7) · consultado 2026-12-26
- [Publicación v0.6.0](https://github.com/mandarwagh9/botroster/releases/tag/v0.6.0) · consultado 2026-12-26
- [agent.rs · L588](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-agent/src/agent.rs#L588) · consultado 2026-12-26
- [bot_tools.rs · L103](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botrosterd/src/bot_tools.rs#L103) · consultado 2026-12-26
- [main.js · L819](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-app/ui/main.js#L819) · consultado 2026-12-26
- [browser.rs · L779](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-guest/src/browser.rs#L779) · consultado 2026-12-26
- [schedule.rs · L272](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-bots/src/schedule.rs#L272) · consultado 2026-12-26
- [approve.rs · L175](https://github.com/mandarwagh9/botroster/blob/00433a618c6589f4bd24f9fbe9053aa4b61090e7/crates/botroster-cli/src/approve.rs#L175) · consultado 2026-12-26

---

### #41 · replit/amuse (Tier B · 67.80/100 · ADN 70/100)

#### Metadatos clave

- **Slug:** `replit-amuse`
- **Ranking:** #41 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** replit
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/replit/amuse
- **Web oficial:** https://github.com/replit/amuse
- [Dossier de investigación](./research/replit-amuse/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Código abierto
- **Detalle de uso (personal vs. business / costos):** El software puede autoalojarse. Modelos, servicios y alojamiento pueden tener coste.
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Prototipo (`prototype`)
- **Plataformas:** Web · Linux
- **Canales:** Chat web · Voz
- **Modelos compatibles:** OpenAI API
- **Estadísticas GitHub:** 215 estrellas · 39 forks · 2 issues abiertos · creado `2026-11-19` · último push `2026-12-17T15:54:03Z`
- **Topics GitHub:** ai-agent, browser-automation, openai, personal-assistant, postgresql, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-26` · confianza **60/100**

#### Descripción y evaluación

- **Tagline:** Asistente personal con navegador y monitores
- **Resumen:** Agente personal con alta de identidad, navegador en vivo, objetivos, recordatorios, monitores, documentos y pequeños espacios interactivos con datos guardados. Incluye mensajes, voz y supervisión del trabajo.
- **Perfil, rutinas y control:** Asistente con memoria editable en archivos. Monitores y objetivos vencidos en base de datos. Concesiones por acción, tarea o sitio.

#### Revisión de código y uso

Código examinado en [main · 6411858a](https://github.com/replit/amuse/commit/6411858a00059d3b0e66031a8584bf519e74df40) del 2026-11-23.
La nota anterior del 2026-12-10 fue **75.35**. La nueva es **67.80**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **71** | Consulta tareas vencidas y objetivos en la base de datos. La lista de ejecuciones activas por chat reside en memoria. [Código · L40](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40) |
| Bots y equipo | 49 | **23** | El flujo examinado gestiona un trabajo activo por chat. No encontré reparto entre compañeros con identidad propia. [Código · L44](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/loop.ts#L44) |
| Interfaz | 63 | **72** | La tarjeta permite denegar y diferencia permisos por tarea. También se puede interrumpir una ejecución. [Código · L62](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/web/src/components/ApprovalCard.tsx#L62) |
| Uso de PC | 84 | **68** | Automatiza formularios y clics en páginas con tiempo de espera. El espacio de archivos y el navegador son su entorno principal. [Código · L481](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/browser.ts#L481) |

#### Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 73 | 15% | 10.95 |
| **Autonomía** | `autonomia` | 71 | 15% | 10.65 |
| **Uso de PC** | `computadora` | 68 | 15% | 10.20 |
| **Memoria** | `memoria` | 73 | 10% | 7.30 |
| **Rutinas** | `rutinas` | 78 | 10% | 7.80 |
| **Bots y equipo** | `equipo` | 23 | 10% | 2.30 |
| **Control y permisos** | `confianza` | 78 | 10% | 7.80 |
| **Interfaz** | `producto` | 72 | 15% | 10.80 |
| **Grok Score Total** | `total` | **67.80** | **100%** | **Tier B** (+2.20 puntos para Tier A) |

#### ADN Grok Bot (70/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [El asistente personal conserva su identidad en el espacio de trabajo.](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [Asistente con memoria editable en archivos](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/memory.ts#L29)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Monitores y objetivos vencidos en base de datos](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40)
- ✅ **Apps reales** (`apps`, peso 14):
  - [Automatiza formularios y clics en páginas con tiempo de espera. El espacio de archivos y el navegador son su entorno principal.](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/browser.ts#L481)
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Concesiones por acción, tarea o sitio](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/web/src/components/ApprovalCard.tsx#L62)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Consulta tareas vencidas y objetivos en la base de datos. La lista de ejecuciones activas por chat reside en memoria.](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40)

#### Fortalezas

- Adecuado para monitores y recordatorios de una sola persona.

#### Carencias y Riesgos

- Carece de evidencia suficiente de coordinación entre bots o de recuperación de turnos tras reiniciar el servicio.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** — · **Fecha:** —
- **Estado:** sin releases · **Releases en 90 días:** 0 · **Fuente:** `GitHub Commits (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** Sin releases ni etiquetas. El último cambio de la rama actualiza los créditos del README, sin alterar el motor.
- **Impacto en la ficha:** Recalificación de 75.35 a 67.80 (-7.55). Incluye el cambio de criterio y la evidencia disponible.

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/replit/amuse) · consultado 2026-12-26
- [README de la revisión](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/replit/amuse/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/replit/amuse/commit/6411858a00059d3b0e66031a8584bf519e74df40) · consultado 2026-12-26
- [scheduler.ts · L40](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40) · consultado 2026-12-26
- [loop.ts · L44](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/loop.ts#L44) · consultado 2026-12-26
- [ApprovalCard.tsx · L62](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/web/src/components/ApprovalCard.tsx#L62) · consultado 2026-12-26
- [browser.ts · L481](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/browser.ts#L481) · consultado 2026-12-26
- [memory.ts · L29](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/memory.ts#L29) · consultado 2026-12-26

---

### #42 · AKamaly/CludeGods (Tier B · 65.75/100 · ADN 56/100)

#### Metadatos clave

- **Slug:** `cludegods`
- **Ranking:** #42 de 43
- **Categoría:** Bot personal (`personal`)
- **Generación:** agentes 2025
- **Maker:** AKamaly
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/AKamaly/CludeGods
- **Web oficial:** https://github.com/AKamaly/CludeGods
- [Dossier de investigación](./research/cludegods/dossier.md)
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS
- **Canales:** Voz · Chat · Slack
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 58 estrellas · 6 forks · 0 issues abiertos · creado `2026-11-01` · último push `2026-11-02T15:10:51Z`
- **Topics GitHub:** ai-agents, always-on-agents, claude, claude-code, macos, voice, voice-assistant, voicemode
- **Revisión editorial:** fecha `2026-12-26` · confianza **65/100**

#### Descripción y evaluación

- **Tagline:** Claude Code con voz y workers always-on.
- **Resumen:** Toolkit para macOS que convierte Claude Code en un equipo de workers always-on con voz en tiempo real, computer use, memoria, horarios, espacios, Slack y aprobaciones por clic.
- **Perfil, rutinas y control:** Trabajadores con reglas compartidas en el espacio de memoria. Intervalos y ventanas para activar trabajadores. Revisión de borradores y cambios de memoria.

#### Revisión de código y uso

Código examinado en [v0.5.0 · 4226447b](https://github.com/AKamaly/CludeGods/commit/4226447ba6d3a7076073ecc9c5c66eaa92042ab0) del 2026-11-02.
La nota anterior del 2026-12-10 fue **73.20**. La nueva es **65.75**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **68** | Relee el buzón cuando un archivo no está disponible y descarta entregas registradas. Depende de los procesos que mantienen el panel activo. [Código · L134](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L134) |
| Bots y equipo | 55 | **60** | Distribuye entradas a trabajadores definidos en el registro. No verifiqué coordinación entre pares con validación del resultado. [Código · L131](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L131) |
| Interfaz | 54 | **65** | El indicador de macOS identifica el elemento pulsado y abre su acción. Ofrece voz y controles específicos de esa plataforma. [Código · L851](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/skills/gods/bin/pill.swift#L851) |
| Uso de PC | 78 | **53** | Lanza procesos locales y se apoya en Claude Code para las herramientas. No acredité una computadora aislada propia. [Código · L143](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/skills/gods/bin/cludegods#L143) |

#### Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 69 | 15% | 10.35 |
| **Autonomía** | `autonomia` | 68 | 15% | 10.20 |
| **Uso de PC** | `computadora` | 53 | 15% | 7.95 |
| **Memoria** | `memoria` | 71 | 10% | 7.10 |
| **Rutinas** | `rutinas` | 74 | 10% | 7.40 |
| **Bots y equipo** | `equipo` | 60 | 10% | 6.00 |
| **Control y permisos** | `confianza` | 70 | 10% | 7.00 |
| **Interfaz** | `producto` | 65 | 15% | 9.75 |
| **Grok Score Total** | `total` | **65.75** | **100%** | **Tier B** (+4.25 puntos para Tier A) |

#### ADN Grok Bot (56/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - [Cada trabajador tiene una definición en el registro.](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/README.md)
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - [El espacio Memory contiene reglas compartidas que el usuario aprueba antes de incorporarlas.](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/README.md)
- ✅ **Rutinas** (`rutinas`, peso 16):
  - [Intervalos y ventanas para activar trabajadores](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/workers-pane/hooks/schedule.ts#L113)
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [Revisión de borradores y cambios de memoria](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/README.md)
- ✅ **Desatendido** (`desatendido`, peso 10):
  - [Relee el buzón cuando un archivo no está disponible y descarta entregas registradas. Depende de los procesos que mantienen el panel activo.](https://github.com/AKamaly/CludeGods/blob/4226447ba6d3a7076073ecc9c5c66eaa92042ab0/mods/inbox-relay/hooks/register.tsx#L134)

#### Fortalezas

- Interesante para controlar por voz varios trabajadores de Claude Code.

#### Carencias y Riesgos

- La dependencia del entorno de macOS y del motor externo limita la portabilidad y la ejecución independiente.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.5.0](https://github.com/AKamaly/CludeGods/releases/tag/v0.5.0) · **Fecha:** 2026-11-02 (hace 54 días)
- **Estado:** estable · **Releases en 90 días:** 5 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La publicación incorpora un instalador y comprobaciones de configuración. No hay una versión posterior al corte anterior.
- **Impacto en la ficha:** Recalificación de 73.20 a 65.75 (-7.45). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `v0.5.0` (2026-11-02) — https://github.com/AKamaly/CludeGods/releases/tag/v0.5.0
  - `v0.4.0` (2026-11-02) — https://github.com/AKamaly/CludeGods/releases/tag/v0.4.0
  - `v0.3.0` (2026-11-01) — https://github.com/AKamaly/CludeGods/releases/tag/v0.3.0
  - `v0.2.0` (2026-11-01) — https://github.com/AKamaly/CludeGods/releases/tag/v0.2.0
  - `v0.1.0` (2026-11-01) — https://github.com/AKamaly/CludeGods/releases/tag/v0.1.0

#### Fuentes de código, documentación y experiencias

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

### #43 · Ryder-Sun/Meldwork (Tier B · 64.95/100 · ADN 22/100)

#### Metadatos clave

- **Slug:** `ryder-sun-meldwork`
- **Ranking:** #43 de 43
- **Categoría:** Equipo (`teams`)
- **Generación:** sesion 2024
- **Maker:** Ryder-Sun
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/Ryder-Sun/Meldwork
- **Web oficial:** https://ryder-sun.github.io/Meldwork/
- [Dossier de investigación](./research/ryder-sun-meldwork/dossier.md)
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,512 estrellas · 103 forks · 7 issues abiertos · creado `2026-07-29` · último push `2026-11-16T05:27:33Z`
- **Topics GitHub:** agent-collaboration, agent-orchestration, agent-workforce, ai-agent, ai-agent-workspace, human-in-the-loop, local-ai, multi-agent-collaboration, multi-agent-system
- **Revisión editorial:** fecha `2026-12-26` · confianza **60/100**

#### Descripción y evaluación

- **Tagline:** Varios agentes trabajando en tu Mac.
- **Resumen:** Meldwork es una app de escritorio local-first para macOS donde varios agentes que ya usas trabajan como un equipo sobre un mismo objetivo, con alcance y permisos acotados, decisiones humanas en el bucle y entregables que quedan en tu máquina. Está pensada para quien ya tiene agentes instalados y quiere coordinarlos sin reenviar contexto ni empalmar salidas a mano.
- **Perfil, rutinas y control:** Participantes externos y contexto seleccionado. Cola asociada a una tarea concreta. El modo de lectura limita las escrituras.

#### Revisión de código y uso

Código examinado en [main · db9b6c84](https://github.com/Ryder-Sun/Meldwork/commit/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397) del 2026-11-16.
La nota anterior del 2026-12-10 fue **68.80**. La nueva es **64.95**. El cambio incluye la revisión de criterios.
Publicación preliminar. Sin una estable identificada en el historial consultado.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 62 | **72** | Clasifica fallos, limita los reintentos y aplica esperas. La cola gestiona una tarea activa, sin evidencia suficiente de rutinas periódicas. [Código · L201](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/local-workspace-auto-runner-recovery.cjs#L201) |
| Bots y equipo | 90 | **85** | Valida que las asignaciones coincidan con el participante y la función previstos antes de aceptar la propuesta conjunta. [Código · L1675](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/collaboration/orchestration-v4-records.cjs#L1675) |
| Interfaz | 59 | **71** | La cronología expone el progreso de cada ejecución y la vista previa de adjuntos. La instalación de la versión publicada es específica de Mac. [Código · L15](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/frontend/src/conversationControllers.js#L15) |
| Uso de PC | 73 | **46** | Gestiona procesos de herramientas locales por ACP y restringe el permiso de escritura. Eso no acredita control gráfico del equipo. [Código · L545](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/agents/cli/cli-acp-runner.cjs#L545) |

#### Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 72 | 15% | 10.80 |
| **Autonomía** | `autonomia` | 72 | 15% | 10.80 |
| **Uso de PC** | `computadora` | 46 | 15% | 6.90 |
| **Memoria** | `memoria` | 56 | 10% | 5.60 |
| **Rutinas** | `rutinas` | 39 | 10% | 3.90 |
| **Bots y equipo** | `equipo` | 85 | 10% | 8.50 |
| **Control y permisos** | `confianza` | 78 | 10% | 7.80 |
| **Interfaz** | `producto` | 71 | 15% | 10.65 |
| **Grok Score Total** | `total` | **64.95** | **100%** | **Tier B** (+5.05 puntos para Tier A) |

#### ADN Grok Bot (22/100) y Evidencia Documental Verificada

- ❌ **Identidad** (`identidad`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Memoria** (`memoria`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Rutinas** (`rutinas`, peso 16):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - [Valida que las asignaciones coincidan con el participante y la función previstos antes de aceptar la propuesta conjunta.](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/collaboration/orchestration-v4-records.cjs#L1675)
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - [El modo de lectura limita las escrituras](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/run-permission-cap.cjs#L14)
- ❌ **Desatendido** (`desatendido`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.

#### Fortalezas

- Buena elección para comparar propuestas y negociar una entrega entre agentes existentes.

#### Carencias y Riesgos

- Los conocimientos conectados y el contexto del proyecto no prueban memoria individual ni trabajo periódico en ausencia del usuario.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [Meldwork-V1.0.9](https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.9) · **Fecha:** 2026-11-02 (hace 54 días)
- **Estado:** estable · **Releases en 90 días:** 4 · **Fuente:** `GitHub Releases (REST)` · **Revisado:** `2026-12-26`
- **Qué trae:** La vista previa para Mac exige acuerdo sobre una misma entrega antes de cerrar el debate. La rama posterior corrige el direccionamiento de agentes en la nube.
- **Impacto en la ficha:** Recalificación de 68.80 a 64.95 (-3.85). Incluye el cambio de criterio y la evidencia disponible.
- **Historial reciente de releases:**
  - `Meldwork-V1.0.9` (2026-11-02) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.9
  - `Meldwork-V1.0.8` (2026-10-27) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.8
  - `Meldwork-V1.0.7` (2026-10-27) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.7
  - `Meldwork-V1.0.6` (2026-10-18) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.6
  - `Meldwork-V1.0.5` (2026-09-17) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.5
  - `Meldwork-V1.0.4` (2026-09-01) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.4
  - `Meldwork-V1.0.3` (2026-08-18) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.3
  - `Meldwork-V1.0.2` (2026-08-17) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.2
  - `Meldwork-V1.0.1` (2026-08-12) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.1
  - `Release-V1.0.0` (2026-08-11) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Release-V1.0.0

#### Fuentes de código, documentación y experiencias

- [Repositorio GitHub](https://github.com/Ryder-Sun/Meldwork) · consultado 2026-12-26
- [README de la revisión](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Ryder-Sun/Meldwork/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Ryder-Sun/Meldwork/commit/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397) · consultado 2026-12-26
- [Publicación Meldwork-V1.0.9](https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.9) · consultado 2026-12-26
- [local-workspace-auto-runner-recovery.cjs · L201](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/local-workspace-auto-runner-recovery.cjs#L201) · consultado 2026-12-26
- [orchestration-v4-records.cjs · L1675](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/collaboration/orchestration-v4-records.cjs#L1675) · consultado 2026-12-26
- [conversationControllers.js · L15](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/frontend/src/conversationControllers.js#L15) · consultado 2026-12-26
- [cli-acp-runner.cjs · L545](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/agents/cli/cli-acp-runner.cjs#L545) · consultado 2026-12-26
- [run-permission-cap.cjs · L14](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/workspace/run-permission-cap.cjs#L14) · consultado 2026-12-26
- [knowledge-connector-memory.cjs · L131](https://github.com/Ryder-Sun/Meldwork/blob/db9b6c84cbb1c86f3e3facf3cbebdcd6f1f79397/desktop/src/knowledge/knowledge-connector-memory.cjs#L131) · consultado 2026-12-26

---

## 4. Índices Rápidos para Consulta

### 4.1 Agrupación por Tier

- **Tier S (≥ 80 pts · 17 repos):**
  - #1 **elie222/rakazo** — 86.90 pts · ADN 100
  - #2 **rerun-build/rerun** — 86.55 pts · ADN 100
  - #3 **NousResearch/hermes-agent** — 86.30 pts · ADN 100
  - #4 **milind-soni/OpenMausBot** — 85.95 pts · ADN 100
  - #5 **agentes-chat/agentes-chat** — 85.45 pts · ADN 100
  - #6 **CoWork-OS/CoWork-OS** — 84.60 pts · ADN 100
  - #7 **leepokai/Codync** — 83.85 pts · ADN 100
  - #8 **openbot-hub/openbot** — 83.60 pts · ADN 100 · ⚠️ Source-available (Sin coste para uso no comercial)
  - #9 **alexsergivan/kwant** — 83.40 pts · ADN 100
  - #10 **ai-timon/timon** — 82.90 pts · ADN 100
  - #11 **agentscope-ai/QwenPaw** — 82.50 pts · ADN 100
  - #12 **makecindy/cindy** — 82.25 pts · ADN 100
  - #13 **vicotrbb/cubebot** — 82.15 pts · ADN 100
  - #14 **netease-youdao/LobsterAI** — 81.85 pts · ADN 82
  - #15 **rome-os/rome** — 81.70 pts · ADN 100
  - #16 **Anil-matcha/suparagent** — 81.55 pts · ADN 100
  - #17 **zhayujie/CowAgent** — 80.95 pts · ADN 82
- **Tier A (≥ 70 pts · 21 repos):**
  - #18 **openBitFun/OpenBitFun** — 79.80 pts · ADN 100
  - #19 **opencrabs/opencrabs** — 79.70 pts · ADN 100
  - #20 **Fei-Craft/DS-Bot** — 79.50 pts · ADN 100
  - #21 **androoAGI/starnet** — 79.25 pts · ADN 100
  - #22 **ForeactLabs/OpenExecutive** — 78.55 pts · ADN 82
  - #23 **clawboo/clawboo** — 78.40 pts · ADN 100
  - #24 **emplio-app/emplio** — 77.95 pts · ADN 100
  - #25 **cosmicstack-labs/mercury-agent** — 77.80 pts · ADN 82
  - #26 **rowboatlabs/rowboat** — 77.80 pts · ADN 82
  - #27 **nano-muse/nanoMuse** — 77.40 pts · ADN 88
  - #28 **microclaw/microclaw** — 76.95 pts · ADN 82
  - #29 **Orkas-AI/Orkas** — 76.60 pts · ADN 72
  - #30 **nanocoai/nanoclaw** — 76.30 pts · ADN 68
  - #31 **calvincs/Pernix** — 74.95 pts · ADN 82
  - #32 **swk-tools/threebot** — 74.70 pts · ADN 82
  - #33 **agentvivekkumar/dontbemichael** — 74.45 pts · ADN 68
  - #34 **modelflare-ai/AnyModelBot** — 73.60 pts · ADN 88
  - #35 **777genius/agent-teams-ai** — 72.55 pts · ADN 58
  - #36 **anshcantcode/benchhand** — 72.40 pts · ADN 62
  - #37 **nitrictech/sugabots** — 72.00 pts · ADN 76 · ⚠️ Licencia modificada (Autoalojable)
  - #38 **Vexillon-ai/MIRA** — 71.50 pts · ADN 56
- **Tier B (≥ 60 pts · 5 repos):**
  - #39 **HarnessMD/munder-difflin** — 69.90 pts · ADN 58
  - #40 **mandarwagh9/botroster** — 68.80 pts · ADN 90
  - #41 **replit/amuse** — 67.80 pts · ADN 70
  - #42 **AKamaly/CludeGods** — 65.75 pts · ADN 56
  - #43 **Ryder-Sun/Meldwork** — 64.95 pts · ADN 22

### 4.2 Agrupación por Categoría

- **Equipos (`teams`) (29 repos):**
  - #1 **elie222/rakazo** (S, 86.90 pts, ADN 100)
  - #2 **rerun-build/rerun** (S, 86.55 pts, ADN 100)
  - #4 **milind-soni/OpenMausBot** (S, 85.95 pts, ADN 100)
  - #5 **agentes-chat/agentes-chat** (S, 85.45 pts, ADN 100)
  - #6 **CoWork-OS/CoWork-OS** (S, 84.60 pts, ADN 100)
  - #7 **leepokai/Codync** (S, 83.85 pts, ADN 100)
  - #8 **openbot-hub/openbot** (S, 83.60 pts, ADN 100)
  - #9 **alexsergivan/kwant** (S, 83.40 pts, ADN 100)
  - #10 **ai-timon/timon** (S, 82.90 pts, ADN 100)
  - #11 **agentscope-ai/QwenPaw** (S, 82.50 pts, ADN 100)
  - #12 **makecindy/cindy** (S, 82.25 pts, ADN 100)
  - #13 **vicotrbb/cubebot** (S, 82.15 pts, ADN 100)
  - #16 **Anil-matcha/suparagent** (S, 81.55 pts, ADN 100)
  - #20 **Fei-Craft/DS-Bot** (A, 79.50 pts, ADN 100)
  - #21 **androoAGI/starnet** (A, 79.25 pts, ADN 100)
  - #22 **ForeactLabs/OpenExecutive** (A, 78.55 pts, ADN 82)
  - #23 **clawboo/clawboo** (A, 78.40 pts, ADN 100)
  - #24 **emplio-app/emplio** (A, 77.95 pts, ADN 100)
  - #25 **cosmicstack-labs/mercury-agent** (A, 77.80 pts, ADN 82)
  - #26 **rowboatlabs/rowboat** (A, 77.80 pts, ADN 82)
  - #29 **Orkas-AI/Orkas** (A, 76.60 pts, ADN 72)
  - #30 **nanocoai/nanoclaw** (A, 76.30 pts, ADN 68)
  - #33 **agentvivekkumar/dontbemichael** (A, 74.45 pts, ADN 68)
  - #35 **777genius/agent-teams-ai** (A, 72.55 pts, ADN 58)
  - #36 **anshcantcode/benchhand** (A, 72.40 pts, ADN 62)
  - #37 **nitrictech/sugabots** (A, 72.00 pts, ADN 76)
  - #39 **HarnessMD/munder-difflin** (B, 69.90 pts, ADN 58)
  - #40 **mandarwagh9/botroster** (B, 68.80 pts, ADN 90)
  - #43 **Ryder-Sun/Meldwork** (B, 64.95 pts, ADN 22)
- **Bots personales (`personal`) (9 repos):**
  - #17 **zhayujie/CowAgent** (S, 80.95 pts, ADN 82)
  - #27 **nano-muse/nanoMuse** (A, 77.40 pts, ADN 88)
  - #28 **microclaw/microclaw** (A, 76.95 pts, ADN 82)
  - #31 **calvincs/Pernix** (A, 74.95 pts, ADN 82)
  - #32 **swk-tools/threebot** (A, 74.70 pts, ADN 82)
  - #34 **modelflare-ai/AnyModelBot** (A, 73.60 pts, ADN 88)
  - #38 **Vexillon-ai/MIRA** (A, 71.50 pts, ADN 56)
  - #41 **replit/amuse** (B, 67.80 pts, ADN 70)
  - #42 **AKamaly/CludeGods** (B, 65.75 pts, ADN 56)
- **Agentes generales (`general`) (5 repos):**
  - #3 **NousResearch/hermes-agent** (S, 86.30 pts, ADN 100)
  - #14 **netease-youdao/LobsterAI** (S, 81.85 pts, ADN 82)
  - #15 **rome-os/rome** (S, 81.70 pts, ADN 100)
  - #18 **openBitFun/OpenBitFun** (A, 79.80 pts, ADN 100)
  - #19 **opencrabs/opencrabs** (A, 79.70 pts, ADN 100)

### 4.3 Repositorios con ADN Grok Bot completo (21 repos con 100/100 · 8/8 pilares)

- #1 **elie222/rakazo** — 86.90 pts (Tier S, `Apache-2.0`)
- #2 **rerun-build/rerun** — 86.55 pts (Tier S, `AGPL-3.0`)
- #3 **NousResearch/hermes-agent** — 86.30 pts (Tier S, `MIT`)
- #4 **milind-soni/OpenMausBot** — 85.95 pts (Tier S, `Apache-2.0`)
- #5 **agentes-chat/agentes-chat** — 85.45 pts (Tier S, `AGPL-3.0`)
- #6 **CoWork-OS/CoWork-OS** — 84.60 pts (Tier S, `MIT`)
- #7 **leepokai/Codync** — 83.85 pts (Tier S, `Apache-2.0`)
- #8 **openbot-hub/openbot** — 83.60 pts (Tier S, `PolyForm-Noncommercial-1.0.0`)
- #9 **alexsergivan/kwant** — 83.40 pts (Tier S, `AGPL-3.0`)
- #10 **ai-timon/timon** — 82.90 pts (Tier S, `AGPL-3.0`)
- #11 **agentscope-ai/QwenPaw** — 82.50 pts (Tier S, `Apache-2.0`)
- #12 **makecindy/cindy** — 82.25 pts (Tier S, `Apache-2.0`)
- #13 **vicotrbb/cubebot** — 82.15 pts (Tier S, `Apache-2.0`)
- #15 **rome-os/rome** — 81.70 pts (Tier S, `MIT`)
- #16 **Anil-matcha/suparagent** — 81.55 pts (Tier S, `Apache-2.0`)
- #18 **openBitFun/OpenBitFun** — 79.80 pts (Tier A, `MIT`)
- #19 **opencrabs/opencrabs** — 79.70 pts (Tier A, `MIT`)
- #20 **Fei-Craft/DS-Bot** — 79.50 pts (Tier A, `Apache-2.0`)
- #21 **androoAGI/starnet** — 79.25 pts (Tier A, `MIT`)
- #23 **clawboo/clawboo** — 78.40 pts (Tier A, `MIT`)
- #24 **emplio-app/emplio** — 77.95 pts (Tier A, `AGPL-3.0`)

### 4.4 Repositorios con aviso negativo de licencia / uso comercial (2 repos)

- #8 **openbot-hub/openbot** — 83.60 pts (Tier S) · Licencia `PolyForm-Noncommercial-1.0.0` (Source-available) · **Sin coste para uso no comercial**: El repositorio publica el código bajo PolyForm Noncommercial 1.0.0. El proyecto exige una licencia separada para uso comercial. La nota de control y permisos incluye esta restricción.
- #37 **nitrictech/sugabots** — 72.00 pts (Tier A) · Licencia `MIT (texto modificado)` (Licencia modificada) · **Autoalojable**: El README declara MIT para el código y señala excepciones en los recursos gráficos. El texto de LICENSE.md usa «member» en la concesión. Conviene revisar ambas fuentes antes de reutilizar el proyecto.
