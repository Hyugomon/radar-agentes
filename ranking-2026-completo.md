---
title: "Radar de Agentes IA — Ranking 2026 Completo (33 repositorios)"
generated_at: "2026-12-11T00:00:29.928Z"
data_date: "2026-12-11"
live_url: "https://radar-agentes.72.60.159.20.sslip.io/"
source_repo: "https://github.com/Hyugomon/radar-agentes"
counts:
  total: 33
  open_source_osi: 32
  source_available: 1
  personal: 6
  teams: 22
  general: 5
  by_tier:
    S: 15
    A: 15
    B: 3
benchmark_reference: "Grok Bot (xAI, 100/100, Tier SS, cerrado — no compite)"
scoring_formula: "Grok Score = capacidad*0.15 + autonomia*0.15 + computadora*0.15 + memoria*0.10 + rutinas*0.10 + equipo*0.10 + confianza*0.10 + producto*0.15"
tiebreaker: "Grok Score DESC, ADN DESC, full_name ASC"
---

# Radar de Agentes IA — Ranking 2026 Completo (33 repositorios)

> **Guía rápida para lectores y modelos de IA:** Este documento consolida en un solo archivo el catálogo completo del Ranking 2026 generado determinísticamente desde `data/agents.json` y `research/index.json` (fecha de corte: `2026-12-11`).
> - **`Grok Score` (0–100):** Suma ponderada exacta de 8 dimensiones comparadas contra el listón conceptual cerrado (**Grok Bot = 100/100**).
> - **`ADN Grok Bot` (0–100):** Suma de pesos de 8 pilares arquitectónicos binarios; cada pilar se marca `✅` solo con cita literal verificada en documentación oficial o notas de release (ante la duda, `❌`).
> - **`Licencia` / `Tipo de licencia`:** De los `33` repositorios, `32` son **Open source (OSI)** y `1` es **Source-available con aviso negativo explícito** (`nightly-labs/openbot`, licencia `PolyForm-Noncommercial-1.0.0`: gratuito para uso personal/no comercial y de pago para uso laboral o business).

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
- Puntuación editorial basada en README, web oficial, releases y el snapshot previo del pipeline; no es una prueba práctica de cada tarea.
- Los frameworks, SDKs y runtimes no se puntúan: LangChain, LangGraph, CrewAI, AutoGen, OpenAI Agents SDK y similares no son agentes finales.
- El coste real incluye modelos/API y hosting aparte. Gratis en código no significa gratis en operación.
- Una nota alta no significa que sea seguro para tus datos: revisa permisos, privacidad y aprobaciones.

### 1.3 Las 8 dimensiones del Grok Score (total 100%)

| Clave | Dimensión | Peso | Definición |
|---|---|---:|---|
| `capacidad` | **Capacidad** | 15% | Qué puede hacer de verdad: tareas largas, herramientas, apps, voz, archivos. |
| `autonomia` | **Autonomía** | 15% | Cuánto trabaja sin ti: planifica, corrige y sigue en segundo plano. |
| `computadora` | **Computadora** | 15% | Entorno propio persistente: navegador, terminal, archivos y apps reales. |
| `memoria` | **Memoria** | 10% | Contexto que sobrevive a la conversación: preferencias, archivos, aprendizajes. |
| `rutinas` | **Rutinas** | 10% | Skills y trabajo programado o por evento, sin que se lo pidas cada vez. |
| `equipo` | **Equipo** | 10% | Varios bots con rol propio que se pasan trabajo y coordinan. |
| `confianza` | **Confianza** | 10% | Aprobaciones, permisos, límites y control sobre lo irreversible. |
| `producto` | **Producto** | 15% | Facilidad de uso, canales, estabilidad, precio y soporte. |

### 1.4 Los 8 pilares del ADN Grok Bot (máximo 100 puntos)

Regla metodológica: *Se marcan solo con evidencia documental literal; ante la duda, falso (`❌`). El ADN desempata entre repos con igual Grok Score.*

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
| **S** | ≥ 80 | **casi Grok** — Open source muy completo; le falta una pieza o algo de acabado para igualar el listón. |
| **A** | ≥ 70 | **excelente** — Producto serio que hace trabajo real, con una carencia clara frente a Grok Bot. |
| **B** | ≥ 60 | **bueno** — Útil y con identidad, pero limitado en computadora, equipo o autonomía. |
| **C** | ≥ 50 | **limitado** — Asistente o workspace correcto, pero lejos de trabajar desatendido. |
| **D** | ≥ 40 | **flojo** — Automatización frágil o producto claramente superado. |
| **E** | ≥ 30 | **flojo** — Automatización frágil o producto claramente superado. |
| **F** | ≥ 0 | **flojo** — Automatización frágil o producto claramente superado. |

**Generaciones según puntuación ADN:**

- 🤖 **Bots persistentes (2026)** (`key: bots 2026`, ADN ≥ 70): Identidad, entorno persistente y rutinas: trabajan cuando no estás.
- 🧭 **Agentes autónomos (2025)** (`key: agentes 2025`, ADN ≥ 45): Tareas de varios pasos, pero atados a una sesión o a tu máquina.
- 💬 **Agentes de sesión (2024)** (`key: sesion 2024`, ADN ≥ 0): Prompt → resultado dentro de un IDE o chat, sin persistencia ni rutinas.

## 2. Resumen Estadístico y Tablas Maestras (33 repositorios)

### 2.1 Distribución global

- **Total de repositorios en el ranking:** 33
- **Por tipo de licencia:** 32 Open source (OSI) · 1 Source-available con aviso negativo
- **Por categoría:** 22 Equipos (`teams`) · 6 Bots personales (`personal`) · 5 Agentes generales (`general`)
- **Por Tier:** S: 15 · A: 15 · B: 3
- **Rango de Grok Score:** 63.35 – 87.80 (promedio: 78.63)
- **ADN Grok Bot:** promedio 80.5/100 · 12 repos con ADN completo (100/100, 8/8 pilares)

### 2.2 Tabla Maestra del Ranking (#1 a #33)

| # | Tier | Repositorio | Categoría | Grok Score | ADN | Licencia | Tipo | Uso / Precio | Setup | Madurez | Estrellas | Forks | Issues | Última release | Fecha release | Estado | Próximo tier |
|---:|:---:|---|---|---:|---:|---|---|---|---|---|---:|---:|---:|---|---|---|---:|
| 1 | **S** | **elie222/rakazo** | Equipo | **87.80** | 100 | Apache-2.0 | Open source | Gratis | Medio | Released | 11,603 | 2,082 | 594 | v0.25.0 | 2026-12-10 | activo | +4.20 → SS |
| 2 | **S** | **rerun-build/rerun** | Equipo | **87.30** | 100 | AGPL-3.0 | Open source | Gratis | Técnico | Beta | 1,227 | 166 | 51 | v0.36.0 | 2026-12-10 | activo | +4.70 → SS |
| 3 | **S** | **agentes-chat/agentes-chat** | Equipo | **86.90** | 100 | AGPL-3.0 | Open source | Gratis | Medio | Beta | 2,291 | 487 | 671 | desktop-v0.9.12 | 2026-12-09 | activo | +5.10 → SS |
| 4 | **S** | **leepokai/Codync** | Equipo | **85.50** | 100 | Apache-2.0 | Open source | Gratis | Fácil | Beta | 2,676 | 298 | 253 | v2.60.0 | 2026-12-10 | activo | +6.50 → SS |
| 5 | **S** | **NousResearch/hermes-agent** | Agente general | **85.50** | 100 | MIT | Open source | Gratis | Técnico | Released | 270,201 | 61,719 | 55,268 | rc.3-v1.0.1 | 2026-12-10 | activo | +6.50 → SS |
| 6 | **S** | **vicotrbb/cubebot** | Equipo | **85.50** | 100 | Apache-2.0 | Open source | Gratis | Técnico | Beta | 173 | 12 | 0 | v0.8.0 | 2026-12-10 | activo | +6.50 → SS |
| 7 | **S** | **milind-soni/OpenMausBot** | Equipo | **85.15** | 100 | Apache-2.0 | Open source | Gratis | Fácil | Released | 31,769 | 4,540 | 1,499 | v0.1.201 | 2026-12-10 | activo | +6.85 → SS |
| 8 | **S** | **Anil-matcha/suparagent** | Equipo | **85.10** | 100 | Apache-2.0 | Open source | Gratis | Técnico | Released | 7,290 | 962 | 16 | v0.8.14 | 2026-12-07 | activo | +6.90 → SS |
| 9 | **S** | **cosmicstack-labs/mercury-agent** | Equipo | **82.40** | 86 | MIT | Open source | Gratis | Técnico | Beta | 4,114 | 428 | 32 | v1.5.5 | 2026-11-22 | reciente | +9.60 → SS |
| 10 | **S** | **makecindy/cindy** | Equipo | **82.05** | 100 | Apache-2.0 | Open source | Gratis | Medio | Released | 11,166 | 1,494 | 2,192 | v0.1.173-beta | 2026-12-10 | activo | +9.95 → SS |
| 11 | **S** | **nanocoai/nanoclaw** | Equipo | **81.40** | 86 | MIT | Open source | Gratis | Medio | Released | 31,254 | 12,570 | 1,079 | v2026.11.0 | 2026-11-21 | reciente | +10.60 → SS |
| 12 | **S** | **clawboo/clawboo** | Equipo | **81.00** | 100 | MIT | Open source | Gratis | Fácil | Beta | 175 | 44 | 7 | clawboo@0.9.2 | 2026-11-26 | reciente | +11.00 → SS |
| 13 | **S** | **microclaw/microclaw** | Bot personal | **80.90** | 86 | MIT | Open source | Gratis | Técnico | Beta | 760 | 144 | 0 | v1.8.7 | 2026-12-10 | activo | +11.10 → SS |
| 14 | **S** | **modelflare-ai/AnyModelBot** | Bot personal | **80.40** | 88 | MIT | Open source | Gratis | Medio | Beta | 5,388 | 147 | 0 | v0.1.53 | 2026-12-03 | activo | +11.60 → SS |
| 15 | **S** | **ForeactLabs/OpenExecutive** | Equipo | **80.25** | 82 | Apache-2.0 | Open source | Gratis | Medio | Beta | 5,883 | 643 | 4 | v0.8.5 | 2026-12-10 | activo | +11.75 → SS |
| 16 | **A** | **Orkas-AI/Orkas** | Equipo | **79.90** | 66 | MIT | Open source | Gratis | Fácil | Beta | 7,721 | 512 | 26 | v2026.12.11 | 2026-12-10 | activo | +0.10 → S |
| 17 | **A** | **nightly-labs/openbot** | Equipo | **79.30** | 90 | PolyForm-Noncommercial-1.0.0 | ⚠️ Source-available | Gratis personal · Pago business | Fácil | Released | 16,066 | 1,567 | 10,280 | v0.88.0 | 2026-12-10 | activo | +0.70 → S |
| 18 | **A** | **swk-tools/threebot** | Bot personal | **78.30** | 90 | MIT | Open source | Gratis | Medio | Beta | 106 | 21 | 10 | v0.1.45 | 2026-12-10 | activo | +1.70 → S |
| 19 | **A** | **agentscope-ai/QwenPaw** | Equipo | **78.05** | 100 | Apache-2.0 | Open source | Gratis | Medio | Released | 38,682 | 3,358 | 1,262 | v2.3.1-beta.2 | 2026-12-03 | activo | +1.95 → S |
| 20 | **A** | **ai-timon/timon** | Equipo | **77.80** | 100 | AGPL-3.0 | Open source | Gratis | Medio | Beta | 964 | 120 | 86 | v0.1.15 | 2026-12-10 | activo | +2.20 → S |
| 21 | **A** | **androoAGI/starnet** | Equipo | **77.45** | 86 | MIT | Open source | Gratis | Medio | Beta | 2,050 | 426 | 102 | v0.16.0 | 2026-12-09 | activo | +2.55 → S |
| 22 | **A** | **rowboatlabs/rowboat** | Equipo | **77.30** | 58 | Apache-2.0 | Open source | Gratis | Medio | Released | 18,362 | 1,848 | 259 | v1.1.4 | 2026-12-08 | activo | +2.70 → S |
| 23 | **A** | **opencrabs/opencrabs** | Agente general | **77.05** | 76 | MIT | Open source | Gratis | Medio | Beta | 1,042 | 112 | 35 | v0.6.2 | 2026-12-07 | activo | +2.95 → S |
| 24 | **A** | **Fei-Craft/DS-Bot** | Equipo | **74.85** | 74 | Apache-2.0 | Open source | Gratis | Técnico | Released | 10,242 | 1,037 | 470 | v0.4.10-alpha.4 | 2026-12-10 | activo | +5.15 → S |
| 25 | **A** | **nano-muse/nanoMuse** | Bot personal | **74.65** | 72 | GPL-3.0 | Open source | Gratis | Medio | Beta | 4,394 | 552 | 201 | v1.0.11 | 2026-12-10 | activo | +5.35 → S |
| 26 | **A** | **openBitFun/OpenBitFun** | Agente general | **73.90** | 78 | MIT | Open source | Gratis | Medio | Beta | 4,796 | 333 | 139 | v2.0.0-beta.3 | 2026-12-10 | activo | +6.10 → S |
| 27 | **A** | **rome-os/rome** | Agente general | **73.35** | 62 | MIT | Open source | Gratis | Técnico | Beta | 1,108 | 74 | 397 | v1.1.259 | 2026-12-10 | activo | +6.65 → S |
| 28 | **A** | **AKamaly/CludeGods** | Bot personal | **73.20** | 88 | MIT | Open source | Gratis | Medio | Beta | 56 | 6 | 0 | v0.5.0 | 2026-11-02 | estable | +6.80 → S |
| 29 | **A** | **netease-youdao/LobsterAI** | Agente general | **71.85** | 46 | MIT | Open source | Gratis | Medio | Beta | 6,460 | 1,022 | 184 | 2026.12.3 | 2026-12-04 | activo | +8.15 → S |
| 30 | **A** | **agentvivekkumar/dontbemichael** | Equipo | **70.15** | 60 | MIT | Open source | Gratis | Fácil | Beta | 1,381 | 584 | 139 | v0.5.8 | 2026-12-10 | activo | +9.85 → S |
| 31 | **B** | **Ryder-Sun/Meldwork** | Equipo | **68.80** | 40 | Apache-2.0 | Open source | Gratis | Fácil | Beta | 1,620 | 112 | 8 | Meldwork-V1.0.9 | 2026-11-02 | estable | +1.20 → A |
| 32 | **B** | **zhayujie/CowAgent** | Bot personal | **68.45** | 22 | MIT | Open source | Gratis | Medio | Released | 48,303 | 10,462 | 61 | 2.3.0 | 2026-11-26 | reciente | +1.55 → A |
| 33 | **B** | **777genius/agent-teams-ai** | Equipo | **63.35** | 22 | AGPL-3.0 | Open source | Gratis | Fácil | Beta | 2,630 | 421 | 50 | v2.19.0 | 2026-11-25 | reciente | +6.65 → A |

### 2.3 Matriz Comparativa de Dimensiones (0–100) y Pilares ADN

| # | Repositorio | Total | Cap | Aut | Comp | Mem | Rut | Eq | Conf | Prod | ADN | Id | PC | Mem | Rut | Apps | Coord | Aprob | 24/7 |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | **elie222/rakazo** | **87.80** | 86 | 82 | 88 | 92 | 90 | 90 | 96 | 84 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 2 | **rerun-build/rerun** | **87.30** | 85 | 83 | 89 | 90 | 90 | 92 | 94 | 81 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 3 | **agentes-chat/agentes-chat** | **86.90** | 86 | 82 | 88 | 90 | 90 | 92 | 93 | 80 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 4 | **leepokai/Codync** | **85.50** | 82 | 81 | 87 | 92 | 88 | 90 | 90 | 80 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 5 | **NousResearch/hermes-agent** | **85.50** | 83 | 78 | 86 | 90 | 90 | 90 | 90 | 83 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 6 | **vicotrbb/cubebot** | **85.50** | 86 | 80 | 92 | 90 | 90 | 90 | 93 | 70 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 7 | **milind-soni/OpenMausBot** | **85.15** | 83 | 80 | 85 | 90 | 92 | 90 | 92 | 77 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 8 | **Anil-matcha/suparagent** | **85.10** | 86 | 81 | 88 | 90 | 90 | 90 | 92 | 71 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 9 | **cosmicstack-labs/mercury-agent** | **82.40** | 78 | 78 | 79 | 90 | 90 | 90 | 92 | 73 | **86** | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 10 | **makecindy/cindy** | **82.05** | 82 | 78 | 84 | 88 | 86 | 88 | 80 | 75 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 11 | **nanocoai/nanoclaw** | **81.40** | 82 | 72 | 85 | 90 | 90 | 90 | 76 | 73 | **86** | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 12 | **clawboo/clawboo** | **81.00** | 78 | 74 | 78 | 90 | 90 | 90 | 90 | 70 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 13 | **microclaw/microclaw** | **80.90** | 78 | 76 | 78 | 90 | 90 | 84 | 86 | 74 | **86** | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 14 | **modelflare-ai/AnyModelBot** | **80.40** | 86 | 78 | 89 | 90 | 90 | 55 | 92 | 65 | **88** | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ |
| 15 | **ForeactLabs/OpenExecutive** | **80.25** | 84 | 80 | 66 | 86 | 82 | 90 | 90 | 73 | **82** | ✓ | ✕ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 16 | **Orkas-AI/Orkas** | **79.90** | 85 | 82 | 89 | 90 | 90 | 90 | 55 | 60 | **66** | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✕ | ✕ |
| 17 | **nightly-labs/openbot** | **79.30** | 85 | 81 | 87 | 86 | 86 | 90 | 48 | 69 | **90** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ |
| 18 | **swk-tools/threebot** | **78.30** | 72 | 72 | 72 | 90 | 90 | 90 | 90 | 66 | **90** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ |
| 19 | **agentscope-ai/QwenPaw** | **78.05** | 78 | 74 | 81 | 86 | 84 | 78 | 78 | 70 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 20 | **ai-timon/timon** | **77.80** | 76 | 74 | 82 | 82 | 84 | 90 | 90 | 56 | **100** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| 21 | **androoAGI/starnet** | **77.45** | 74 | 70 | 79 | 90 | 82 | 90 | 82 | 64 | **86** | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 22 | **rowboatlabs/rowboat** | **77.30** | 82 | 74 | 60 | 90 | 78 | 86 | 78 | 78 | **58** | ✓ | ✕ | ✓ | ✓ | ✕ | ✓ | ✓ | ✕ |
| 23 | **opencrabs/opencrabs** | **77.05** | 78 | 77 | 80 | 60 | 90 | 82 | 84 | 68 | **76** | ✓ | ✓ | ✕ | ✓ | ✕ | ✓ | ✓ | ✓ |
| 24 | **Fei-Craft/DS-Bot** | **74.85** | 76 | 70 | 79 | 86 | 55 | 90 | 78 | 68 | **74** | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ | ✓ | ✕ |
| 25 | **nano-muse/nanoMuse** | **74.65** | 80 | 80 | 85 | 92 | 55 | 55 | 90 | 58 | **72** | ✓ | ✓ | ✓ | ✕ | ✓ | ✕ | ✓ | ✓ |
| 26 | **openBitFun/OpenBitFun** | **73.90** | 80 | 72 | 81 | 80 | 76 | 55 | 78 | 67 | **78** | ✕ | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ |
| 27 | **rome-os/rome** | **73.35** | 80 | 73 | 82 | 90 | 55 | 55 | 82 | 66 | **62** | ✓ | ✓ | ✓ | ✕ | ✓ | ✕ | ✓ | ✕ |
| 28 | **AKamaly/CludeGods** | **73.20** | 76 | 74 | 78 | 84 | 86 | 55 | 84 | 54 | **88** | ✓ | ✓ | ✓ | ✓ | ✓ | ✕ | ✓ | ✓ |
| 29 | **netease-youdao/LobsterAI** | **71.85** | 82 | 77 | 60 | 78 | 58 | 78 | 74 | 68 | **46** | ✕ | ✕ | ✓ | ✕ | ✓ | ✓ | ✓ | ✕ |
| 30 | **agentvivekkumar/dontbemichael** | **70.15** | 67 | 60 | 67 | 90 | 55 | 90 | 90 | 57 | **60** | ✓ | ✓ | ✓ | ✕ | ✕ | ✓ | ✓ | ✕ |
| 31 | **Ryder-Sun/Meldwork** | **68.80** | 68 | 62 | 73 | 60 | 55 | 90 | 90 | 59 | **40** | ✕ | ✓ | ✕ | ✕ | ✕ | ✓ | ✓ | ✕ |
| 32 | **zhayujie/CowAgent** | **68.45** | 70 | 58 | 55 | 90 | 55 | 90 | 55 | 80 | **22** | ✕ | ✕ | ✓ | ✕ | ✕ | ✓ | ✕ | ✕ |
| 33 | **777genius/agent-teams-ai** | **63.35** | 73 | 60 | 55 | 60 | 55 | 90 | 55 | 61 | **22** | ✓ | ✕ | ✕ | ✕ | ✕ | ✓ | ✕ | ✕ |

## 3. Fichas Detalladas Completas (#1 al #33)

### #01 · elie222/rakazo (Tier S · 87.80/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `rakazo`
- **Ranking:** #1 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** elie222
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/elie222/rakazo
- **Web oficial:** https://rakazo.com
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/rakazo
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · Email · Slack · Voz
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 11,603 estrellas · 2,082 forks · 594 issues abiertos · creado `2026-08-13` · último push `2026-12-10T23:12:56Z`
- **Topics GitHub:** ai-agents, ai-assistant, autonomous-agents, chatgpt, claude, docker, electron, exact, expo, grok, grok-bot, grok-bot-alternative, hermes-agent, llm, mcp, open-source, openclaw-alternative, personal-assistant, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **68/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Tus AI teammates, en tus propios servidores.
- **Resumen:** Alternativa open source a Grok Bot con bots persistentes, memoria, rutinas, computadora y navegador, grupos y delegación, miles de integraciones y apps web, escritorio y móvil.
- **Frente a Grok Bot:** Cubre casi todas las piezas de Grok Bot con más adopción y multiplataforma; le falta madurez operativa y evidencias públicas de escala.
- **Nota de verificación:** README y web: bots persistentes con computadora/navegador, grupos, delegación, rutinas, memoria, integraciones y aprobaciones. Self-hosting con Docker; apps web, escritorio y móvil.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 86 | 15% | 12.90 |
| **Autonomía** | `autonomia` | 82 | 15% | 12.30 |
| **Computadora** | `computadora` | 88 | 15% | 13.20 |
| **Memoria** | `memoria` | 92 | 10% | 9.20 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 96 | 10% | 9.60 |
| **Producto** | `producto` | 84 | 15% | 12.60 |
| **Grok Score Total** | `total` | **87.80** | **100%** | **Tier S** (+4.20 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Persistent AI teammates with their own memory, routines, apps, and computer.” — https://github.com/elie222/rakazo#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “A browser, terminal, files, and a full desktop. Watch it work, take control to sign in, and hand it back.” — https://github.com/elie222/rakazo#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Persistent AI teammates with their own memory, routines, apps, and computer.” — https://github.com/elie222/rakazo#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Run a bot on a schedule, from an email, or from a webhook, and see every run.” — https://github.com/elie222/rakazo#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “Gmail, Slack, GitHub, Notion, Linear and thousands more, plus your own MCP servers and OpenAPI tools.” — https://github.com/elie222/rakazo#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Put bots in a group and @mention them. They split the work, check each other, and report back.” — https://github.com/elie222/rakazo#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Decide which actions need your approval.” — https://rakazo.com
  - “Auto Review knows when a recipient, site, payee or bank account appeared only in content the bot read, and asks before sending private data, granting access or paying that party.” — https://github.com/elie222/rakazo/releases/tag/v0.14.0
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Keeps working while your computer is off.” — https://rakazo.com
  - “Run a bot on a schedule, from an email, or from a webhook, and see every run.” — https://github.com/elie222/rakazo#readme

#### Fortalezas

- Bots persistentes con computadora, navegador y escritorio
- Grupos, delegación y subagentes
- Rutinas, memoria, miles de apps y MCP
- Web, escritorio, iPhone/iPad y Android
- Auto Review contra prompt injection tras contenido externo, cifrado en reposo y bots que se unen a reuniones con transcripción

#### Carencias y Riesgos

- Self-hosting requiere Docker y varios secretos
- Muchas integraciones dependen de Composio/Pipedream
- Producto en evolución con 218 issues abiertos

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.25.0](https://github.com/elie222/rakazo/releases/tag/v0.25.0) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.16.0–v0.25.0 (12 releases, +Rakazo Exact macOS alpha): 10 releases consecutivas de endurecimiento de seguridad (redacción de secretos en memoria, bloqueo SSRF, Postgres post-cuántico X25519MLKEM768 + age 1.3.2, parches Vite/DOMPurify/Engine.IO, validación MCP y ownership de tickets) + anotación visual sobre imágenes en lightbox.
- **Impacto en la ficha:** Sube a 87.80 S (+1.80): Confianza 94→96, Capacidad 84→86, Autonomía 80→82, Computadora 87→88, Memoria 90→92, Equipo 88→90 y Producto 81→84.
- **Extracto de notas de release:** Added In the picture lightbox on web and mobile, you can draw lines, boxes, and pins on a chat picture, attach a short note to each mark, and send it so the bot edits just those places. Routines can watch a public HTTPS product page (and an optional variant) for restocks, alerting only when stock moves from unavailable to available. Sold-out product cards offer a Notify me button that drafts the watch in the composer. Bots can suggest approval rule changes (allow, ask first, block, or remove) on an interactive card in chat; nothing changes until you tap Apply now . Bots in Slack team chats can broadcast a thread reply to the parent channel, look up a direct link to a message in the current conversation, and delete their own messages when asked by the bot's owner or the person the post answered. Live page sources can read from personal apps connected through Composio using read-only app a
- **Historial reciente de releases:**
  - `v0.25.0` (2026-12-10) — https://github.com/elie222/rakazo/releases/tag/v0.25.0
  - `v0.24.0` (2026-12-10) — https://github.com/elie222/rakazo/releases/tag/v0.24.0
  - `android` (2026-12-10) — https://github.com/elie222/rakazo/releases/tag/android
  - `v0.23.0` (2026-12-09) — https://github.com/elie222/rakazo/releases/tag/v0.23.0
  - `v0.22.0` (2026-12-08) — https://github.com/elie222/rakazo/releases/tag/v0.22.0
  - `v0.21.0` (2026-12-08) — https://github.com/elie222/rakazo/releases/tag/v0.21.0
  - `exact-v0.1.0-alpha.5` (2026-12-08) _(pre-release)_ — https://github.com/elie222/rakazo/releases/tag/exact-v0.1.0-alpha.5
  - `v0.20.0` (2026-12-03) — https://github.com/elie222/rakazo/releases/tag/v0.20.0
  - `v0.19.0` (2026-12-03) — https://github.com/elie222/rakazo/releases/tag/v0.19.0
  - `v0.18.0` (2026-12-02) — https://github.com/elie222/rakazo/releases/tag/v0.18.0

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/elie222/rakazo) · consultado 2026-12-10
- [Web oficial](https://rakazo.com) · consultado 2026-12-10
- [README](https://github.com/elie222/rakazo#readme) · consultado 2026-12-10
- [Releases](https://github.com/elie222/rakazo/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/rakazo) · consultado 2026-12-10

---

### #02 · rerun-build/rerun (Tier S · 87.30/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `rerun-build`
- **Ranking:** #2 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** rerun-build
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/rerun-build/rerun
- **Web oficial:** https://rerun.build
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/rerun-build
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Email · Slack
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,227 estrellas · 166 forks · 51 issues abiertos · creado `2026-10-29` · último push `2026-12-10T20:14:17Z`
- **Topics GitHub:** —
- **Revisión editorial:** fecha `2026-12-10` · confianza **60/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** AI coworkers que trabajan mientras duermes.
- **Resumen:** App open source de AI coworkers: el Chief of Staff contrata y coordina agentes con memoria, skills, computadora propia, rutinas, integraciones y aprobaciones, en local o en Rerun Cloud.
- **Frente a Grok Bot:** Se acerca al listón en equipo, computadora y aprobaciones; todavía debe demostrar estabilidad y casos de uso a escala.
- **Nota de verificación:** README: Chief of Staff que crea y coordina coworkers con memoria, skills, computadora propia, rutinas, integraciones y aprobaciones. Self-hosting con Docker, Node y Supabase.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 83 | 15% | 12.45 |
| **Computadora** | `computadora` | 89 | 15% | 13.35 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 92 | 10% | 9.20 |
| **Confianza** | `confianza` | 94 | 10% | 9.40 |
| **Producto** | `producto` | 81 | 15% | 12.15 |
| **Grok Score Total** | `total` | **87.30** | **100%** | **Tier S** (+4.70 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Each coworker gets a job, its own memory, its own skills and its own computer.” — https://github.com/rerun-build/rerun#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “A browser and a screen you can watch, and take over at any time” — https://github.com/rerun-build/rerun#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “a soul, skills, a memory that grows with every task” — https://github.com/rerun-build/rerun#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Schedules and webhook triggers: the 7am run happens without you” — https://github.com/rerun-build/rerun#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “200+ ready integrations, any MCP server, Composio” — https://github.com/rerun-build/rerun#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “One finds the leads, the next writes to them, a third files the result.” — https://github.com/rerun-build/rerun#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “They stop and ask before they send, pay or delete anything” — https://github.com/rerun-build/rerun#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Schedules and webhook triggers: the 7am run happens without you” — https://github.com/rerun-build/rerun#readme

#### Fortalezas

- Chief of Staff que contrata y coordina coworkers
- Computadora propia con navegador y takeover
- Memoria, skills, rutinas e integraciones 200+
- Aprobaciones antes de enviar, pagar o borrar

#### Carencias y Riesgos

- Self-hosting requiere Docker, Node y Supabase
- Producto joven (octubre 2026) con poca validación pública
- El modelo y el coste corren por cuenta del usuario

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.36.0](https://github.com/rerun-build/rerun/releases/tag/v0.36.0) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.23.0–v0.36.0 (33 releases): audit log de workspace para acciones sensibles, presets de capacidades y modo readOnly por coworker, passkeys, organizaciones y white-label de dominios, navegador in-app, edición MCP in-place, Responses API e instrucciones propias al Chief of Staff.
- **Impacto en la ficha:** Sube a 87.30 S (+1.95): Confianza 90→94, Producto 76→81, Capacidad 83→85, Equipo 90→92, Autonomía 82→83 y Computadora 88→89.
- **Extracto de notas de release:** Minor release: read Upgrade before updating. Highlights No trace of Rerun in connectors and domains for agencies (RER-953) ( #2020 ) Retire the expert sandbox, paid templates and expert authoring (RER-912) ( #2021 ) The Rewind 2026 in the app, a home card and the story (RER-960) ( #2017 ) Open the Rewind 2026 to every workspace and share it (RER-960) ( #2016 ) GET /rewind aggregates a workspace's year across its coworkers (RER-960) ( #2015 ) The Rewind 2026 story as validated in the render lab (RER-960) ( #2014 ) Open on a small page, read older turns on a drag, threads a page at a time (RER-901) ( #2011 ) Every list of threads a page of 30 at a time, the Chief of Staff's included (RER-901) ( #2010 ) Open a conversation on 8 turns, read older ones on a gesture (RER-901) ( #2009 ) Show the tokens read from the prompt cache in Logs, Usage and the CSV (RER-866) ( #2007 ) Keep what a run wro
- **Historial reciente de releases:**
  - `v0.36.0` (2026-12-10) — https://github.com/rerun-build/rerun/releases/tag/v0.36.0
  - `v0.35.0` (2026-12-10) — https://github.com/rerun-build/rerun/releases/tag/v0.35.0
  - `v0.34.2` (2026-12-09) — https://github.com/rerun-build/rerun/releases/tag/v0.34.2
  - `v0.34.1` (2026-12-08) — https://github.com/rerun-build/rerun/releases/tag/v0.34.1
  - `v0.34.0` (2026-12-08) — https://github.com/rerun-build/rerun/releases/tag/v0.34.0
  - `v0.33.1` (2026-12-07) — https://github.com/rerun-build/rerun/releases/tag/v0.33.1
  - `v0.33.0` (2026-12-07) — https://github.com/rerun-build/rerun/releases/tag/v0.33.0
  - `v0.32.1` (2026-12-06) — https://github.com/rerun-build/rerun/releases/tag/v0.32.1
  - `v0.32.0` (2026-12-05) — https://github.com/rerun-build/rerun/releases/tag/v0.32.0
  - `v0.31.1` (2026-12-04) — https://github.com/rerun-build/rerun/releases/tag/v0.31.1

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/rerun-build/rerun) · consultado 2026-12-10
- [Web oficial](https://rerun.build) · consultado 2026-12-10
- [README](https://github.com/rerun-build/rerun#readme) · consultado 2026-12-10
- [Releases](https://github.com/rerun-build/rerun/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/rerun-build) · consultado 2026-12-10

---

### #03 · agentes-chat/agentes-chat (Tier S · 86.90/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `agentes-chat`
- **Ranking:** #3 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** agentes-chat
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/agentes-chat/agentes-chat
- **Web oficial:** https://agentes.chat
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/agentes-chat
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · Email · Slack · Web
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,291 estrellas · 487 forks · 671 issues abiertos · creado `2026-11-09` · último push `2026-12-10T23:55:30Z`
- **Topics GitHub:** agentic-ai, ai-agents, browser-automation, chat, claude, claude-code, codex, collaboration, computer-use, docker-compose, gemini, grok, grok-bot-alternative, human-in-the-loop, llm, mcp, multi-agent, openai, self-hosted, team-chat
- **Revisión editorial:** fecha `2026-12-10` · confianza **58/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Slack con agentes que trabajan de verdad.
- **Resumen:** Alternativa open source a Slack donde personas y agentes comparten canales y DMs: cada agente tiene rol, presupuesto, computadora, navegador, memoria, rutinas, MCP y aprobaciones; web, escritorio y móvil.
- **Frente a Grok Bot:** Es la alternativa open source más directa a Grok Bot en formato Slack: equipo, computadora, rutinas, memoria y aprobaciones. Le falta madurez y recorrido.
- **Nota de verificación:** README y web oficial: Slack open source con agentes miembros del workspace, computadora y navegador propios, rutinas, memoria, MCP/Composio, aprobaciones y apps web/escritorio/móvil. Proyecto creado el 2026-11-09; se puntúa como beta abierta.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 86 | 15% | 12.90 |
| **Autonomía** | `autonomia` | 82 | 15% | 12.30 |
| **Computadora** | `computadora` | 88 | 15% | 13.20 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 92 | 10% | 9.20 |
| **Confianza** | `confianza` | 93 | 10% | 9.30 |
| **Producto** | `producto` | 80 | 15% | 12.00 |
| **Grok Score Total** | `total` | **86.90** | **100%** | **Tier S** (+5.10 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Agents are members of the workspace, not a sidebar bot: they read the channel, answer when it's theirs to answer, and hand work back and forth.” — https://github.com/agentes-chat/agentes-chat#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Agents run commands and code on a computer that runs the runner: the server itself (the setup makes it the agents' computer by default), or a server, VM or laptop you connect.” — https://github.com/agentes-chat/agentes-chat#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Agents keep decisions, facts, preferences and lessons from conversations, learn from corrections and refused approvals, and propose changes to their own instructions for a person to accept.” — https://github.com/agentes-chat/agentes-chat#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “An agent works on a schedule ("every weekday at 9am") or on an event (a GitHub pull request, a Sentry issue, a new task, an incoming email) and delivers to a channel, a DM or the Drive.” — https://github.com/agentes-chat/agentes-chat#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “With a Composio key, Google Drive, Calendar, Sheets and Docs, Slack, Microsoft Teams, OneDrive, HubSpot, Salesforce, Zendesk, Asana, Figma, Intercom, Dropbox, Square, Instagram, Facebook, LinkedIn, YouTube, Pinterest, Reddit and WhatsApp Business connect through Composio.” — https://github.com/agentes-chat/agentes-chat#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Up to four agents answer, or none, and the message says who picked.” — https://github.com/agentes-chat/agentes-chat#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Merge, deploy, rollback and anything a connector marks sensitive wait for the agent's owner or an admin, as a card in the chat.” — https://github.com/agentes-chat/agentes-chat#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “An agent works on a schedule ("every weekday at 9am") or on an event (a GitHub pull request, a Sentry issue, a new task, an incoming email) and delivers to a channel, a DM or the Drive.” — https://github.com/agentes-chat/agentes-chat#readme

#### Fortalezas

- Slack open source con agentes como miembros de canales y DMs, no un bot lateral
- Computadora y navegador propios con takeover humano y aislamiento por workspace
- Rutinas, memoria, MCP/Composio y aprobaciones en el mismo producto
- Web, escritorio, iOS y Android

#### Carencias y Riesgos

- Producto muy joven: creado en noviembre de 2026 y en beta abierta
- Self-hosting exige Docker/Postgres y operación
- La calidad de los agentes depende del modelo y del runtime conectado

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [desktop-v0.9.12](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.12) · **Fecha:** 2026-12-09 (hace 1 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.1.11–v0.1.29, desktop-v0.8.15–v0.9.12 e ios-v0.1.24 (38+ releases): confirmaciones por PIN en WhatsApp, permisos por cuenta AI y allowlist MCP por agente, modo read-only de Lodi, slides/canvases/documentos nativos, Tailscale integrado en una sola ventana, speech-helper local, cuadernos de agente y tarjetas de ubicación.
- **Impacto en la ficha:** Sube a 86.90 S (+2.30): Producto 74→80, Capacidad 83→86, Confianza 90→93, Autonomía 80→82, Equipo 90→92 y Computadora 87→88.
- **Extracto de notas de release:** fix(surface): no AI yet: a page to connect one from the chat, not an app link ( #2291 ) fix(web): a file row's author is cut like its name, whole on hover feat: a reply that sends pages on the outside chat shows the same pages as buttons in the app ( #2204 ) feat: the agent's cursor at the system's size, a shape per gesture and a bubble that says it ( #2171 ) fix(web): the details column passes the UI counters and keeps a file row two lines tall fix(surface): a relay reaches an account its chat left for another, and a nudge's summary goes to the nudge's place ( #2284 ) feat: the agent's computer opens for a person, and its card shows its last picture ( #2149 ) fix(web): chat links keep their token; ended-link screens show the title alone ( #2286 ) fix(web): the code section toggle's hover without a kit class in its selector; Biome's format feat(web): code sections read as the sidebar's p
- **Historial reciente de releases:**
  - `ios-v0.1.24` (2026-12-10) — https://github.com/agentes-chat/agentes-chat/releases/tag/ios-v0.1.24
  - `android-v0.1.25` (2026-12-10) — https://github.com/agentes-chat/agentes-chat/releases/tag/android-v0.1.25
  - `ios-v0.1.23` (2026-12-09) — https://github.com/agentes-chat/agentes-chat/releases/tag/ios-v0.1.23
  - `desktop-v0.9.12` (2026-12-09) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.12
  - `desktop-v0.9.11` (2026-12-09) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.11
  - `android-v0.1.24` (2026-12-09) — https://github.com/agentes-chat/agentes-chat/releases/tag/android-v0.1.24
  - `v0.1.29` (2026-12-08) — https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.29
  - `desktop-v0.9.10` (2026-12-08) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.10
  - `desktop-v0.9.9` (2026-12-08) — https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.9
  - `v0.1.28` (2026-12-07) — https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.28

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/agentes-chat/agentes-chat) · consultado 2026-12-10
- [Web oficial](https://agentes.chat) · consultado 2026-12-10
- [README](https://github.com/agentes-chat/agentes-chat#readme) · consultado 2026-12-10
- [Releases](https://github.com/agentes-chat/agentes-chat/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/agentes-chat) · consultado 2026-12-10

---

### #04 · leepokai/Codync (Tier S · 85.50/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `leepokai-codync`
- **Ranking:** #4 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** leepokai
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/leepokai/Codync
- **Web oficial:** https://www.codync.dev
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/leepokai-codync
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · Voz · Móvil
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,676 estrellas · 298 forks · 253 issues abiertos · creado `2026-03-18` · último push `2026-12-10T23:55:16Z`
- **Topics GitHub:** acp, agent-client-protocol, ai-agents, ai-assistant, claude, claude-code, codex, coding-agents, cursor, gemini, gemini-cli, grok-bot-alternative, ios, iphone, linux, macos, mcp, open-source, rust, self-hosted
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Tus agentes CLI, convertidos en bots.
- **Resumen:** Convierte más de 40 agentes CLI (Claude Code, Codex, Gemini, Hermes, OpenCode…) en bots persistentes con memoria, rutinas, trabajo en segundo plano, aprobaciones, pantalla remota, Codync Cloud y apps nativas para macOS, Windows, Linux, iOS y Android.
- **Frente a Grok Bot:** Con rutinas, trabajo en segundo plano, Codync Cloud y Android ya cubre los 8/8 pilares de Grok Bot usando tus propios agentes CLI; su madurez de producto aún es menor.
- **Nota de verificación:** Revisión v2.49.1–v2.53.0 (2026-11-22): añade trabajo en segundo plano con event box, rutinas y webhooks, Codync Cloud desde iOS/Android/escritorio, modo Advisor, ACP elicitation y app en Google Play. Rutinas y Desatendido pasan a ON (ADN 100).

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 82 | 15% | 12.30 |
| **Autonomía** | `autonomia` | 81 | 15% | 12.15 |
| **Computadora** | `computadora` | 87 | 15% | 13.05 |
| **Memoria** | `memoria` | 92 | 10% | 9.20 |
| **Rutinas** | `rutinas` | 88 | 10% | 8.80 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 80 | 15% | 12.00 |
| **Grok Score Total** | `total` | **85.50** | **100%** | **Tier S** (+6.50 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Persistent named bots, group chats, quote replies, bots asking each other for help, approval cards, per-bot memory, remote screen, voice calls and 'needs you / done' notifications.” — https://github.com/leepokai/Codync#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Remote screen. See and control your computer from the iPhone over WebRTC, and let bots use the screen themselves through the built-in computer tool.” — https://github.com/leepokai/Codync#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Persistent named bots, group chats, quote replies, bots asking each other for help, approval cards, per-bot memory, remote screen, voice calls.” — https://github.com/leepokai/Codync#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Background work and the event box : a bot hands long work to background agents and keeps answering... Routines and other bots' requests run there too, background work can ask for approval or a choice and send files in the chat, and an hourly look picks up work no event reported.” — https://github.com/leepokai/Codync/releases/tag/v2.49.1
- ✅ **Apps reales** (`apps`, peso 14):
  - “Remote screen. See and control your computer from the iPhone over WebRTC, and let bots use the screen themselves through the built-in computer tool.” — https://github.com/leepokai/Codync#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Many bots, one team. Run as many bots as you like side by side, each with its own agent, project folder and approvals... Put several in a group chat and they answer in turn.” — https://github.com/leepokai/Codync#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “The chat only shows what matters: your messages, each turn's final reply, approval cards and notices.” — https://github.com/leepokai/Codync#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Codync Cloud : first-time setup on the iPhone and Android apps can start a cloud computer instead of installing Codync on one of yours, then waits until it's ready and opens your bots.” — https://github.com/leepokai/Codync/releases/tag/v2.51.0

#### Fortalezas

- Bots persistentes con memoria, chats grupales, delegación, modo Advisor y subagentes visibles
- Trabajo en segundo plano con event box, rutinas, webhooks y watchdog de tareas atascadas
- Codync Cloud para levantar computadoras en la nube desde iPhone, Android o escritorio, además de pantalla remota WebRTC
- App nativa en App Store y Google Play con relay E2E gratuito

#### Carencias y Riesgos

- Sigue dependiendo de suscripciones/CLIs externos para los motores de los agentes
- Pantalla remota aún no disponible en hosts Windows
- Ecosistema todavía mediano frente a plataformas más antiguas

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.60.0](https://github.com/leepokai/Codync/releases/tag/v2.60.0) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v2.54.0–v2.60.0 (8 releases): carpetas y multiproyecto por bot, tareas en segundo plano que sobreviven reinicios del host, fallback automático por límite de cuota, hilos /plan con historial de versiones, editor visual de MEMORY.md, Stop instantáneo y servidores MCP por perfil de login.
- **Impacto en la ficha:** Sube a 85.50 S (+1.90): Producto 76→80, Autonomía 78→81, Capacidad 80→82, Memoria 90→92, Rutinas 86→88 y Computadora 86→87.
- **Extracto de notas de release:** Release 2.60.0 (main is at 2.59.1). MCP servers per login : Extensions › Login profiles gets a read-only MCP servers card for Claude Code and Codex. Pick a login to see the account connectors it brings and how the shared setup stands (connected, needs auth, failed), on iPhone, Android, desktop and the terminal UI. /side on more agents : side questions no longer need a Claude Code bot. Any agent that can be held read only answers without changing anything; one that can't says so. Summarize long chats for more agents : the setting now shows for every agent that reports its context window, not only Claude Code and Codex. While a fallback runs, the model panel on desktop, iPhone and Android shows the bot's Permissions, Fast mode and Summarize long chats read-only instead of hiding them. Antigravity : runs on your installed agy (1.5.5 or later) for its full model list, with the registry build
- **Historial reciente de releases:**
  - `v2.60.0` (2026-12-10) — https://github.com/leepokai/Codync/releases/tag/v2.60.0
  - `v2.59.1` (2026-12-09) — https://github.com/leepokai/Codync/releases/tag/v2.59.1
  - `v2.58.3` (2026-12-07) — https://github.com/leepokai/Codync/releases/tag/v2.58.3
  - `v2.58.2` (2026-12-06) — https://github.com/leepokai/Codync/releases/tag/v2.58.2
  - `v2.57.2` (2026-12-03) — https://github.com/leepokai/Codync/releases/tag/v2.57.2
  - `v2.56.0` (2026-12-01) — https://github.com/leepokai/Codync/releases/tag/v2.56.0
  - `v2.55.0` (2026-11-30) — https://github.com/leepokai/Codync/releases/tag/v2.55.0
  - `v2.54.0` (2026-11-27) — https://github.com/leepokai/Codync/releases/tag/v2.54.0
  - `v2.53.0` (2026-11-22) — https://github.com/leepokai/Codync/releases/tag/v2.53.0
  - `v2.52.0` (2026-11-22) — https://github.com/leepokai/Codync/releases/tag/v2.52.0

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/leepokai/Codync) · consultado 2026-12-10
- [Web oficial](https://www.codync.dev) · consultado 2026-12-10
- [README](https://github.com/leepokai/Codync#readme) · consultado 2026-12-10
- [Releases](https://github.com/leepokai/Codync/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/leepokai-codync) · consultado 2026-12-10

---

### #05 · NousResearch/hermes-agent (Tier S · 85.50/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `nousresearch-hermes-agent`
- **Ranking:** #5 de 33
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** NousResearch
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/NousResearch/hermes-agent
- **Web oficial:** https://hermes-agent.nousresearch.com
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/nousresearch-hermes-agent
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Telegram · Web · CLI
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 270,201 estrellas · 61,719 forks · 55,268 issues abiertos · creado `2025-07-22` · último push `2026-12-10T23:46:05Z`
- **Topics GitHub:** ai, ai-agent, ai-agents, anthropic, chatgpt, claude, claude-code, codex, hermes, hermes-agent, llm, nous-research, openai
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Agente generalista con memoria y skills.
- **Resumen:** Agente de código de Nous Research con bucle de autoaprendizaje: crea y mejora sus propias skills a partir de la experiencia y las persiste. Se usa como app de escritorio o CLI y apunta a desarrolladores y power users que quieren un agente que acumule conocimiento con el uso.
- **Frente a Grok Bot:** Está en la élite de los agentes de código abierto, pero aún a un paso del listón de Grok Bot en operación de apps reales y aprobaciones.
- **Nota de verificación:** README: memoria persistente, skills que se auto-mejoran, cron, subagentes, backends de terminal, navegador cloud y aprobación de comandos.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 83 | 15% | 12.45 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Computadora** | `computadora` | 86 | 15% | 12.90 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 83 | 15% | 12.45 |
| **Grok Score Total** | `total` | **85.50** | **100%** | **Tier S** (+6.50 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Hermes Agent is a general-purpose agent platform... it grows with you.” — https://github.com/NousResearch/hermes-agent#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Six built-in terminal backends - local, Docker, SSH, Modal, Daytona, and Vercel Sandbox - plus plugin backends.” — https://github.com/NousResearch/hermes-agent#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Agent-curated memory with periodic nudges. Autonomous skill creation after complex tasks. Skills self-improve during use.” — https://github.com/NousResearch/hermes-agent#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Built-in cron scheduler with delivery to any platform. Daily reports, nightly backups, weekly audits - all in natural language, running unattended.” — https://github.com/NousResearch/hermes-agent#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “Tool Gateway - web search, image generation (FAL), text-to-speech (OpenAI), cloud browser (Browser Use).” — https://github.com/NousResearch/hermes-agent#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Delegates and parallelizes: spawn isolated subagents for parallel workstreams.” — https://github.com/NousResearch/hermes-agent#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Security: command approval, DM pairing, container isolation.” — https://github.com/NousResearch/hermes-agent#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Built-in cron scheduler with delivery to any platform... running unattended.” — https://github.com/NousResearch/hermes-agent#readme

#### Fortalezas

- Bucle de aprendizaje propio que convierte la experiencia en skills reutilizables, algo que casi ningún competidor ofrece
- Adopción extraordinaria (270,201 estrellas) con app de escritorio, documentación propia y comunidad activa en Discord
- Se actualiza a diario y mantiene READMEs localizados, señal de producto cuidado y no de experimento

#### Carencias y Riesgos

- El expediente no muestra computadora persistente en la nube, inicio de sesión en tus apps reales ni aprobaciones antes de acciones irreversibles
- Sigue siendo un agente de código: no opera tu correo, tu calendario ni tus apps de negocio
- Su bucle de autoaprendizaje añade capas y coste de contexto que no están respaldados con benchmarks públicos

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [rc.3-v1.0.1](https://github.com/NousResearch/hermes-agent/releases/tag/rc.3-v1.0.1) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.23.4–v0.23.6 → v1.0.0 estable (y RCs v1.0.1): hito 1.0 con >1.150 PRs acumulados, instaladores nativos Hermes Desktop (Windows/macOS/Linux + Microsoft Store) y arquitectura de plugins desacoplada.
- **Impacto en la ficha:** Sube a 85.50 S (+1.65): Producto 79→83, Capacidad 80→83, Autonomía 75→78 y Computadora 85→86 al consolidar la versión estable v1.0.0.
- **Extracto de notas de release:** {"attempt":3,"autopublish":false,"claimEpoch":1796943210,"commit":"14…
- **Historial reciente de releases:**
  - `rc.3-v1.0.1` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/rc.3-v1.0.1
  - `rc.2-v1.0.1` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/rc.2-v1.0.1
  - `rc.1-v1.0.1` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/rc.1-v1.0.1
  - `canary.20261210T143256Z-v1.0.0` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261210T143256Z-v1.0.0
  - `canary.20261210T065530Z-v1.0.0` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261210T065530Z-v1.0.0
  - `canary.20261210T022429Z-v1.0.0` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261210T022429Z-v1.0.0
  - `abandoned-rc.2-v1.0.1` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/abandoned-rc.2-v1.0.1
  - `abandoned-rc.1-v1.0.1` (2026-12-10) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/abandoned-rc.1-v1.0.1
  - `canary.20261209T065445Z-v1.0.0` (2026-12-09) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261209T065445Z-v1.0.0
  - `canary.20261209T001517Z-v1.0.0` (2026-12-09) _(pre-release)_ — https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261209T001517Z-v1.0.0

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/NousResearch/hermes-agent) · consultado 2026-12-10
- [Web oficial](https://hermes-agent.nousresearch.com) · consultado 2026-12-10
- [README](https://github.com/NousResearch/hermes-agent#readme) · consultado 2026-12-10
- [Releases](https://github.com/NousResearch/hermes-agent/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/nousresearch-hermes-agent) · consultado 2026-12-10

---

### #06 · vicotrbb/cubebot (Tier S · 85.50/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `cubebot`
- **Ranking:** #6 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** vicotrbb
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/vicotrbb/cubebot
- **Web oficial:** https://cubebot.io
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/cubebot
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Linux · macOS · Web
- **Canales:** Chat · Voz
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 173 estrellas · 12 forks · 0 issues abiertos · creado `2026-10-25` · último push `2026-12-10T18:33:18Z`
- **Topics GitHub:** agent-platform, ai-agents, docker, kubernetes, kvm, llm, mcp, multi-agent, rust, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Agentes persistentes en tu propia infraestructura.
- **Resumen:** Plataforma self-hosted para un equipo de agentes persistentes: cada uno con memoria, workspace y computadora aislada (KVM o contenedor), salas, equipos, tareas, rutinas, conectores y aprobaciones.
- **Frente a Grok Bot:** Tiene la infraestructura y el aislamiento que Grok Bot promete, pero su operación es técnica y su producto aún es joven.
- **Nota de verificación:** README: plataforma self-hosted con agentes persistentes, sandbox KVM/contenedor, salas, equipos, orquestador, rutinas, conectores, voz, grants y auditoría. Instalación técnica con Docker o Kubernetes.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 86 | 15% | 12.90 |
| **Autonomía** | `autonomia` | 80 | 15% | 12.00 |
| **Computadora** | `computadora` | 92 | 15% | 13.80 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 93 | 10% | 9.30 |
| **Producto** | `producto` | 70 | 15% | 10.50 |
| **Grok Score Total** | `total` | **85.50** | **100%** | **Tier S** (+6.50 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Each agent has its own name, memory, workspace and computer.” — https://github.com/vicotrbb/cubebot#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Each agent runs in its own sandbox, a KVM virtual machine or a container, with a terminal, a browser and a desktop you can watch live.” — https://github.com/vicotrbb/cubebot#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “One permanent conversation, one memory and one workspace per agent, kept across restarts, upgrades and moves.” — https://github.com/vicotrbb/cubebot#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Schedule recurring work, see every agent's runs on one calendar, and layer in your own calendars.” — https://github.com/vicotrbb/cubebot#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “34 of them, including GitHub, Google, Microsoft 365, Slack, Notion, Linear, Jira and Home Assistant, plus any MCP server.” — https://github.com/vicotrbb/cubebot#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Talk to one agent, mention several in a room, or group them into teams with an org chart. Describe an outcome in Tasks and the orchestrator splits the work across the right agents.” — https://github.com/vicotrbb/cubebot#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Grants per agent and connection, approvals for sensitive actions, an encrypted vault, an audit log, single sign-on with OpenID Connect, and backups to S3.” — https://github.com/vicotrbb/cubebot#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Idle agents sleep, then "dream" to tidy their memory, and you can see what changed.” — https://github.com/vicotrbb/cubebot#readme
  - “Schedule recurring work, see every agent's runs on one calendar, and layer in your own calendars.” — https://github.com/vicotrbb/cubebot#readme

#### Fortalezas

- Aislamiento fuerte: KVM o contenedor por agente
- Salas, equipos, org chart y orquestador de tareas
- Memoria, rutinas, 34 conectores y voz
- Grants, aprobaciones, auditoría y SSO

#### Carencias y Riesgos

- Instalación y operación técnica (Docker/Kubernetes)
- Proyecto joven y de nicho (173 estrellas)
- El orquestador necesita el socket de Docker, con riesgo de privilegios

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.8.0](https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.5.4–v0.8.0 (12 releases): watchdog administrativo para trabajo riesgoso, monitoreo de sandboxes/pods, roles/grupos RBAC y seguridad de cuenta, 9 conectores nuevos + Ollama/OpenAI-compatible y estabilidad en ejecuciones largas con telemetría de caché.
- **Impacto en la ficha:** Sube a 85.50 S (+1.65): Producto 65→70, Confianza 90→93, Capacidad 84→86 y Autonomía 78→80.
- **Extracto de notas de release:** What's Changed Record each response's stage and cache writes in usage_events by @vicotrbb in #199 Agent bug fixes: cut-off replies, dropped streams, bash env, argument errors by @vicotrbb in #200 Completion check on turns that changed code by @vicotrbb in #201 Keep coding state across turns and compactions by @vicotrbb in #202 Pause runaway turns at hard ceilings; let the watchdog pause a loop by @vicotrbb in #203 Cache hygiene: stable instructions, 1-hour prefix, cache hit rate by @vicotrbb in #204 Measure agents on 30 real tasks graded on end state by @vicotrbb in #205 Clear old tool output and keep recent steps through compaction by @vicotrbb in #206 Buildable sandboxes: current toolchains, bigger guests, shell git through a credential proxy by @vicotrbb in #207 Ask a person before connector sends, deletes and pushes by @vicotrbb in #208 Let edits survive whitespace slips and point at
- **Historial reciente de releases:**
  - `v0.8.0` (2026-12-10) — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0
  - `v0.8.0-rc.3` (2026-12-09) _(pre-release)_ — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc.3
  - `v0.8.0-rc.2` (2026-12-09) _(pre-release)_ — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc.2
  - `v0.8.0-rc` (2026-12-08) _(pre-release)_ — https://github.com/vicotrbb/cubebot/releases/tag/v0.8.0-rc
  - `v0.7.3` (2026-12-02) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.3
  - `v0.7.4` (2026-12-02) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.4
  - `v0.7.2` (2026-11-30) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.2
  - `v0.7.1` (2026-11-30) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.1
  - `v0.7.0` (2026-11-28) — https://github.com/vicotrbb/cubebot/releases/tag/v0.7.0
  - `v0.6.1` (2026-11-24) — https://github.com/vicotrbb/cubebot/releases/tag/v0.6.1

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/vicotrbb/cubebot) · consultado 2026-12-10
- [Web oficial](https://cubebot.io) · consultado 2026-12-10
- [README](https://github.com/vicotrbb/cubebot#readme) · consultado 2026-12-10
- [Releases](https://github.com/vicotrbb/cubebot/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/cubebot) · consultado 2026-12-10

---

### #07 · milind-soni/OpenMausBot (Tier S · 85.15/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `milind-soni-openmausbot`
- **Ranking:** #7 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** milind-soni
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/milind-soni/OpenMausBot
- **Web oficial:** https://www.mausbot.com/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/milind-soni-openmausbot
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · WhatsApp · Telegram · Slack
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 31,769 estrellas · 4,540 forks · 1,499 issues abiertos · creado `2026-08-11` · último push `2026-12-10T23:14:29Z`
- **Topics GitHub:** ai-agents, claude-code, codex, computer-use, docker, electron, grok, grok-bot, grok-bot-alternative, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Cada bot con su propia computadora.
- **Resumen:** Alternativa open source a Grok Bot: un equipo de bots con nombre en una app de chat, cada uno con personalidad, modelo, computadora virtual y apps conectadas, ejecutando Claude o Codex por debajo; para quien quiere su propio equipo de agentes self-hosted.
- **Frente a Grok Bot:** El clon open source más fiel a Grok Bot del lote; le falta madurez y motores propios para igualarlo.
- **Nota de verificación:** README: cada bot tiene personalidad, modelo, computadora y apps; memoria y rutinas por bot; equipos y group chats; aprobaciones. Corre en tu máquina, así que no es 24/7 salvo que lo pongas en un VPS.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 83 | 15% | 12.45 |
| **Autonomía** | `autonomia` | 80 | 15% | 12.00 |
| **Computadora** | `computadora` | 85 | 15% | 12.75 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 92 | 10% | 9.20 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 92 | 10% | 9.20 |
| **Producto** | `producto` | 77 | 15% | 11.55 |
| **Grok Score Total** | `total` | **85.15** | **100%** | **Tier S** (+6.85 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Every bot in the sidebar is a real agent — Claude or Codex running locally under the hood — with its own personality, its own model, its own cloud computer, and its own connected apps.” — https://github.com/milind-soni/OpenMausBot#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Every bot can get its own Linux computer in the cloud, with a desktop you can watch live while it works and take over at any time.” — https://www.mausbot.com/
- ✅ **Memoria** (`memoria`, peso 10):
  - “memory of its thread, model, computer, and apps” — https://github.com/milind-soni/OpenMausBot#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Schedules (routines) can run once, on selected weekdays, or every 5–1,440 minutes, using either a bot's configured model/computer or the Cloud VM runner.” — https://www.mausbot.com/
- ✅ **Apps reales** (`apps`, peso 14):
  - “A one-click marketplace over Composio Sessions: Gmail, Slack, GitHub, Notion, Linear and hundreds more.” — https://github.com/milind-soni/OpenMausBot#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “OpenMausBot is the open-source version of that shape: a team of agents in a chat app, each with its own model, its own computer and its own connected apps.” — https://github.com/milind-soni/OpenMausBot#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “A permission broker turns every risky action into a decision you make, for cloud and local computers alike.” — https://www.mausbot.com/
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “To keep working independently of your laptop, you need an always-on host, such as a separately configured server or the optional paid MausBot Cloud workspace.” — https://www.mausbot.com/
  - “A fix release for servers of your own. A Cloud with many routines no longer freezes.” — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.197
  - “This computer and My Cloud, together. If you have a personal Cloud, bots on this computer and on your Cloud show in one list, know about each other and can hand each other work.” — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.182

#### Fortalezas

- Es lo más cercano al listón del lote: bots con nombre, computadora propia, apps conectadas y aprobaciones
- Self-hosted, bring-your-own-agent y multiplataforma (macOS, Windows, Ubuntu)
- Tracción muy rápida: 31,769 estrellas en unos tres meses

#### Carencias y Riesgos

- Solo tres meses de vida y sin historial de estabilidad ni gobernanza
- Depende de Claude y Codex como motores, sin agentes propios
- Electron más una VM por bot implica peso y coste de recursos

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.201](https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.201) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.1.178–v0.1.201 (18 releases): Script Skill Burgers y rutinas en script, modo unificado equipo local + My Cloud en servidores propios, Local Apps instalables, Claude Agent SDK oficial, Grok Build + SuperGrok y fix de seguridad en conectores de red.
- **Impacto en la ficha:** Sube a 85.15 S (+2.35) y completa ADN 100/100 (8/8): activa Desatendido al confirmar servidores Cloud propios con rutinas; Producto 72→77, Capacidad 80→83, Autonomía 77→80, Computadora 83→85, Rutinas 90→92 y Confianza 90→92.
- **Extracto de notas de release:** Before you update Rolling back: remove script routines first. This release writes the same data format as 0.1.200, so going back is safe, but 0.1.200 and older run a script routine as a plain AI routine on every tick. Connected apps on a Cloud. Clouds that re-registered with Composio after the Dec 3 service-address change kept a new, empty user. On those Clouds, reconnect the apps (or ask us to re-link them). Bots can no longer remove an app's connection. Skill Finder. Every bot's skills now live on one page, Skill Finder in the sidebar. "Manage all skills" in a bot's Skills settings opens it. Shorter replies. Bots now answer short and scannable by default. Operators: leave OMB_EXTENSION_IDS unset for now. Sign-in for the MausBot Chrome extension stays off until its follow-up ships. What's Changed Other changes feat(hermes): expose reasoning effort levels for the Hermes engine by @darthm
- **Historial reciente de releases:**
  - `v0.1.201` (2026-12-10) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.201
  - `v0.1.200` (2026-12-09) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.200
  - `v0.1.199` (2026-12-08) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.199
  - `v0.1.198` (2026-12-06) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.198
  - `v0.1.197` (2026-12-05) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.197
  - `v0.1.196` (2026-12-05) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.196
  - `v0.1.195` (2026-12-04) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.195
  - `v0.1.194` (2026-12-04) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.194
  - `v0.1.193` (2026-12-03) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.193
  - `v0.1.192` (2026-12-02) — https://github.com/milind-soni/OpenMausBot/releases/tag/v0.1.192

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/milind-soni/OpenMausBot) · consultado 2026-12-10
- [Web oficial](https://www.mausbot.com/) · consultado 2026-12-10
- [README](https://github.com/milind-soni/OpenMausBot#readme) · consultado 2026-12-10
- [Releases](https://github.com/milind-soni/OpenMausBot/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/milind-soni-openmausbot) · consultado 2026-12-10

---

### #08 · Anil-matcha/suparagent (Tier S · 85.10/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `anil-matcha-open-duet`
- **Ranking:** #8 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** Anil-matcha
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/Anil-matcha/suparagent
- **Web oficial:** https://suparagent.ai
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/anil-matcha-open-duet
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Telegram
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 7,290 estrellas · 962 forks · 16 issues abiertos · creado `2023-05-25` · último push `2026-12-10T08:04:20Z`
- **Topics GitHub:** agentic-ai, ai-agent, ai-assistant, ai-coworker, ai-employees, ai-workspace, chatgpt-agent, claude-cowork, claude-duet, computer-use, computer-use-agent, grok-bot, grok-bot-alternative, manus-cue, meta-muse, open-source, open-source-alternative, personal-ai-agent, self-hosted, self-hosted-ai
- **Revisión editorial:** fecha `2026-12-10` · confianza **60/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Equipo de agentes con computadoras aisladas.
- **Resumen:** Alternativa open source y autoalojable a Grok Bot y Claude Duet: agentes con nombre, memoria, rutinas, computadora aislada propia y aprobación antes de actuar; ahora con espacios compartidos, roles y permisos.
- **Frente a Grok Bot:** Es de lo más cercano en concepto a Grok Bot dentro del open source; los espacios compartidos mejoran el equipo, pero su madurez sigue por demostrar.
- **Nota de verificación:** Revisión de release v0.8.6 (2026-11-11): espacios compartidos con miembros, roles y permisos, móvil chat-first y cambio de modelo. Se mantiene el slug histórico anil-matcha-open-duet.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 86 | 15% | 12.90 |
| **Autonomía** | `autonomia` | 81 | 15% | 12.15 |
| **Computadora** | `computadora` | 88 | 15% | 13.20 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 92 | 10% | 9.20 |
| **Producto** | `producto` | 71 | 15% | 10.65 |
| **Grok Score Total** | `total` | **85.10** | **100%** | **Tier S** (+6.90 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Give agents a name, role, engine, workspace, memory, and approval settings.” — https://github.com/Anil-matcha/suparagent#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Docker is only needed for the optional isolated agent computers.” — https://github.com/Anil-matcha/suparagent#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Suparagent keeps conversations, memory, routines, and approvals in one place.” — https://github.com/Anil-matcha/suparagent#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Add teammates or create a routine when you want to split up or repeat work.” — https://github.com/Anil-matcha/suparagent#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “- **Connect tools and apps.** Connect services such as GitHub, Gmail, and Google Calendar through your own Composio key, then grant access to selected Claude or Codex agents.” — https://suparagent.ai
  - “- Connected apps are reached through Composio and tested against a fake Composio service, not yet the real service.” — https://suparagent.ai
  - “See [connected apps](docs/CONNECTED_APPS.md).” — https://github.com/Anil-matcha/suparagent#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “A lead can delegate work to specialists or coordinate agents in shared rooms.” — https://github.com/Anil-matcha/suparagent#readme
  - “Share a server install with other people: members, roles and permissions” — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.6
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “a routine never approves an action by itself.” — https://github.com/Anil-matcha/suparagent#readme
  - “Share a server install with other people: members, roles and permissions” — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.6
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Create routines for scheduled, webhook, or manual runs.” — https://github.com/Anil-matcha/suparagent#readme

#### Fortalezas

- Replica casi todo el listón: computadora aislada, rutinas, memoria y aprobaciones
- Espacios compartidos con miembros, roles y permisos
- Autoalojable, con app de escritorio y servicio alojado opcional

#### Carencias y Riesgos

- En desarrollo activo, con limitaciones reconocidas para trabajo importante
- El autoalojamiento añade fricción operativa
- Poca evidencia pública de tests, escala y casos de uso reales

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.8.14](https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.14) · **Fecha:** 2026-12-07 (hace 3 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.8.8–v0.8.14 (7 releases): email y teléfono propios por agente (AgentMail/AgentPhone) con aprobaciones y auditoría, síntesis y perfiles de voz, workspace de datos DuckDB, runtime cloud 24/7, control nativo de escritorio, inbox/automatizaciones y auto-updater.
- **Impacto en la ficha:** Sube a 85.10 S (+2.45): Producto 65→71, Capacidad 83→86, Autonomía 78→81, Computadora 85→88 y Confianza 90→92.
- **Extracto de notas de release:** Full Changelog : v0.8.13...v0.8.14
- **Historial reciente de releases:**
  - `v0.8.14` (2026-12-07) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.14
  - `v0.8.13` (2026-12-07) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.13
  - `v0.8.12` (2026-12-07) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.12
  - `v0.8.11` (2026-12-04) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.11
  - `v0.8.10` (2026-12-01) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.10
  - `v0.8.9` (2026-11-26) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.9
  - `v0.8.8` (2026-11-25) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.8
  - `v0.8.7` (2026-11-16) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.7
  - `v0.8.6` (2026-11-11) — https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.6
  - `mobile-v0.4.0` (2026-11-11) — https://github.com/Anil-matcha/suparagent/releases/tag/mobile-v0.4.0

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/Anil-matcha/suparagent) · consultado 2026-12-10
- [Web oficial](https://suparagent.ai) · consultado 2026-12-10
- [README](https://github.com/Anil-matcha/suparagent#readme) · consultado 2026-12-10
- [Releases](https://github.com/Anil-matcha/suparagent/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/anil-matcha-open-duet) · consultado 2026-12-10

---

### #09 · cosmicstack-labs/mercury-agent (Tier S · 82.40/100 · ADN 86/100)

#### Metadatos clave

- **Slug:** `cosmicstack-labs-mercury-agent`
- **Ranking:** #9 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** cosmicstack-labs
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/cosmicstack-labs/mercury-agent
- **Web oficial:** https://mercuryagent.sh/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/cosmicstack-labs-mercury-agent
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · WhatsApp · Telegram · Slack · Discord · Signal · Voz
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 4,114 estrellas · 428 forks · 32 issues abiertos · creado `2026-04-20` · último push `2026-12-10T22:59:28Z`
- **Topics GitHub:** ai-agent, ai-assistant, llm
- **Revisión editorial:** fecha `2026-12-10` · confianza **74/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Asistente y equipo de bots autoalojado.
- **Resumen:** Agente personal local con herramientas endurecidas por permisos, presupuestos de tokens y acceso multicanal (CLI, Telegram), diseñado para correr 24/7 pidiendo aprobación antes de actuar. Su público es el usuario técnico que quiere un asistente persistente en su propia máquina.
- **Frente a Grok Bot:** Se acerca a Open Interpreter y agentes personales locales, pero está lejos de Grok Bot en operación de apps reales y coordinación de subagentes.
- **Nota de verificación:** README: memoria en SQLite, scheduler, bots persistentes con especialistas, aprobaciones, daemon always-on. Opera archivos, shell, git y web; no es una GUI completa.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Computadora** | `computadora` | 79 | 15% | 11.85 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 92 | 10% | 9.20 |
| **Producto** | `producto` | 73 | 15% | 10.95 |
| **Grok Score Total** | `total` | **82.40** | **100%** | **Tier S** (+9.60 puntos para Tier SS) |

#### ADN Grok Bot (86/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Mercury is an open-source agent with a personality you write yourself, a memory that stays on your disk, and a permission system that sits between the model and your machine.” — https://github.com/cosmicstack-labs/mercury-agent#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “It reads and writes your files, runs commands, ships code through git and GitHub, researches the web and keeps a schedule.” — https://github.com/cosmicstack-labs/mercury-agent#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Second Brain: typed, deduplicated facts in SQLite with full-text search, all on your disk.” — https://github.com/cosmicstack-labs/mercury-agent#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Scheduled automations - Mercury Bots run on schedules, hand work to each other, and deliver finished files.” — https://github.com/cosmicstack-labs/mercury-agent#readme
- ❌ **Apps reales** (`apps`, peso 14):
  - “It runs on your machine, asks before it acts, and works with any model, from Mercury Desktop, your terminal, browser, Telegram, Discord, Slack, or Signal.” — https://mercuryagent.sh/
  - “It answers from what it remembers about you, works with ~50 built-in tools, and follows you from the terminal to Telegram, Discord, Slack, Signal, or the web.” — https://mercuryagent.sh/
  - “You choose per session whether Mercury asks every time or runs freely, and members of a shared Telegram or Discord channel cannot widen their own access.” — https://github.com/cosmicstack-labs/mercury-agent#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Mercury Bots gives it a team. Persistent specialists research, write and ship on their own schedule.” — https://github.com/cosmicstack-labs/mercury-agent#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “It asks before it acts. File access is scoped per folder, shell commands pass through a blocklist and an approval step.” — https://github.com/cosmicstack-labs/mercury-agent#readme
  - “Sends, shares, uploads and deletes always ask you , even under Allow All. They're refused in scheduled tasks and for bots.” — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.3
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “The runtime runs as a login service (LaunchAgent on macOS, systemd on Linux, Task Scheduler on Windows) and restarts itself after a crash.” — https://github.com/cosmicstack-labs/mercury-agent#readme

#### Fortalezas

- Pide aprobación antes de acciones irreversibles y aplica presupuestos de tokens, algo poco común en agentes locales
- Operación continua 24/7 con memoria de lo relevante y varios canales de acceso
- Arquitectura de permisos y límites de coste pensada para uso prolongado sin supervisión

#### Carencias y Riesgos

- No ofrece computadora persistente con navegador y archivos al nivel del listón de 2026
- Laboratorio pequeño con ecosistema e integraciones limitadas
- La capa 'soul-driven' aporta más narrativa que capacidad técnica verificable

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.5.5](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.5) · **Fecha:** 2026-11-22 (hace 18 días)
- **Estado:** reciente · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v1.5.5 (y v1.5.3–v1.5.4): apps móviles iOS/Android con llamadas de voz en ~2s, Google Workspace en un comando, defensa anti-prompt-injection, tokens de dispositivo y escalado humano multicanal.
- **Impacto en la ficha:** Revisión 2026-12-10: sin nuevas releases desde v1.5.5 (2026-11-22); se mantiene sin cambios.
- **Extracto de notas de release:** ☿ Mercury Agent v1.5.5 Devices sign in with a device token, Mercury asks you for what only you can do, and bots use fewer tokens. Devices sign in with a device token Password sign-in from other devices is now off by default. To connect a phone, Mercury Desktop or a browser on another computer, make a token on the computer Mercury runs on: /server token (or mercury devices add ), and paste it in. Devices already signed in keep working. Turn password sign-in back on with /server password on . /server is easier: add allowed addresses by typing them, copying a token closes the token screen, and in Mercury Desktop /server opens its own Remote access window. Mercury asks you for what only you can do CAPTCHAs, codes, a step on a website: Mercury sends it to every chat you've connected (Telegram, WhatsApp, Signal, Discord, Slack), Mercury Desktop and your phones, with the image, and waits. Reply
- **Historial reciente de releases:**
  - `v1.5.5` (2026-11-22) _(pre-release)_ — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.5
  - `captcha-v0.1.0` (2026-11-22) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/captcha-v0.1.0
  - `v1.5.4` (2026-11-17) _(pre-release)_ — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.4
  - `v1.5.3` (2026-11-17) _(pre-release)_ — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.3
  - `optimus-v0.5.2` (2026-11-14) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/optimus-v0.5.2
  - `v1.5.2` (2026-11-12) _(pre-release)_ — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.2
  - `v1.5.1` (2026-11-03) _(pre-release)_ — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.1
  - `v1.5.0` (2026-11-03) _(pre-release)_ — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.0
  - `optimus-v0.5.1` (2026-11-03) — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/optimus-v0.5.1
  - `mercury-dev-latest` (2026-11-02) _(pre-release)_ — https://github.com/cosmicstack-labs/mercury-agent/releases/tag/mercury-dev-latest

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/cosmicstack-labs/mercury-agent) · consultado 2026-12-10
- [Web oficial](https://mercuryagent.sh/) · consultado 2026-12-10
- [README](https://github.com/cosmicstack-labs/mercury-agent#readme) · consultado 2026-12-10
- [Releases](https://github.com/cosmicstack-labs/mercury-agent/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/cosmicstack-labs-mercury-agent) · consultado 2026-12-10

---

### #10 · makecindy/cindy (Tier S · 82.05/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `makecindy-cindy`
- **Ranking:** #10 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** makecindy
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/makecindy/cindy
- **Web oficial:** https://cindy.app
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/makecindy-cindy
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · Móvil · Slack · Telegram · Discord · WeChat · iMessage
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 11,166 estrellas · 1,494 forks · 2,192 issues abiertos · creado `2026-07-22` · último push `2026-12-10T23:40:57Z`
- **Topics GitHub:** agent, ai-agent, ai-assistant, android, claude-code, codex, electron, ios, llm, macos, react-native, typescript, windows
- **Revisión editorial:** fecha `2026-12-10` · confianza **60/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Agente de escritorio y móvil.
- **Resumen:** Agente y equipo de compañeros open source multiplataforma (macOS, Windows, Linux, iOS y Android) con escritorio remoto desde móvil, hosts en la nube, Lead/Workers colaborativos en grupo, memoria sincronizada, automatizaciones por evento/horario y motor de plugins.
- **Frente a Grok Bot:** Avanza hacia el agente personal persistente de Grok Bot, pero en madurez y profundidad de ejecución sigue en la primera liga de proyectos jóvenes.
- **Nota de verificación:** Revisión v0.1.141–v0.1.144 y README actual: compañeros con rol y grupos @mención, Lead/Workers con auto-recuperación, memoria, automatizaciones por PR/horario, hosts cloud/Linux y escritorio remoto móvil. Aprobaciones granulares de acciones irreversibles sigue en falso.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 82 | 15% | 12.30 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Computadora** | `computadora` | 84 | 15% | 12.60 |
| **Memoria** | `memoria` | 88 | 10% | 8.80 |
| **Rutinas** | `rutinas` | 86 | 10% | 8.60 |
| **Equipo** | `equipo` | 88 | 10% | 8.80 |
| **Confianza** | `confianza` | 80 | 10% | 8.00 |
| **Producto** | `producto` | 75 | 15% | 11.25 |
| **Grok Score Total** | `total` | **82.05** | **100%** | **Tier S** (+9.95 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “| | **Pi** | A lean, open-source, extensible agent with support for multiple model providers.” — https://cindy.app
  - “Apache-2.0 · Audit · Fork · Build · Contribute YOUR OWN TEAMMATES Good for a task.” — https://cindy.app
  - “Bring a useful personal workflow to the team.” — https://cindy.app
  - “Cloud companions sync their conversations, memory, skills and shared attachments.” — https://github.com/makecindy/cindy#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Your work computer, home desktop, laptop and phone belong together.” — https://github.com/makecindy/cindy#readme
  - “- **Reach your whole desktop.** Built-in remote desktop on your phone lets you open apps, type and operate a connected computer when a chat isn't enough.” — https://cindy.app
  - “0 3 Your computer desktops, on your phone Built-in remote desktop lets you switch between connected computers.” — https://cindy.app
- ✅ **Memoria** (`memoria`, peso 10):
  - “- **Make experience reusable.** Keep useful preferences and knowledge in memory; turn a good way of working into a Skill you can reuse and share.” — https://cindy.app
  - “0 2 Something to build on Keep preferences, project context and useful methods in memory and skills you can inspect and improve.” — https://cindy.app
  - “Cloud companions sync their conversations, memory, skills and shared attachments through Cindy's services; model providers process the requests sent to them.” — https://cindy.app
  - “Make experience reusable. Keep useful preferences and knowledge in memory; Cloud companions sync their conversations, memory, skills and shared attachments.” — https://github.com/makecindy/cindy#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Build a recurring routine with **automations**, or hand over work through connected chat channels such as Slack and Telegram.” — https://cindy.app
  - “0 3 A working rhythm Set up routines on your computer for recurring checks, work and reports.” — https://cindy.app
  - “- **Create your own companions.** Give them a role, instructions, skills and recurring work — a reviewer, researcher, project partner, or something of your own.” — https://cindy.app
  - “Build a recurring routine with automations, or hand over work through connected chat channels such as Slack and Telegram.” — https://github.com/makecindy/cindy#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “Build a recurring routine with **automations**, or hand over work through connected chat channels such as Slack and Telegram.” — https://cindy.app
  - “## Real work, in your actual tools Work with your files, browser and apps.” — https://cindy.app
  - “- **Reach your whole desktop.** Built-in remote desktop on your phone lets you open apps, type and operate a connected computer when a chat isn't enough.” — https://cindy.app
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Orca multi-agent orchestration) ## Contributing Contributions go through pull requests into `main`.” — https://cindy.app
  - “Apache-2.0 · Audit · Fork · Build · Contribute YOUR OWN TEAMMATES Good for a task.” — https://cindy.app
  - “Let her lead a team.** Use different agents for planning, parallel implementation and independent review, with a shared goal and clear acceptance criteria.” — https://cindy.app
  - “One agent not enough? Let her lead a team.” — https://github.com/makecindy/cindy#readme
  - “群里直接 @ 两位伙伴就能协作同一条请求，也可以只找一位伙伴安排分工” — https://github.com/makecindy/cindy/releases/tag/v0.1.143
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “<details> <summary>How connections and data work</summary> For remote access to your computers, keep them online, sign in with the same account and enable the relevant permissions.” — https://cindy.app
  - “Model sharing requires allowing remote access to that provider; remote desktop also needs its own permissions.” — https://cindy.app
  - “Install a connection, inspect its permissions and authorize your account.” — https://cindy.app
  - “记忆改为账号级… 访客轮次写入记忆前会先征求你的确认… 跨电脑任务改为本机直接校验授权” — https://github.com/makecindy/cindy/releases/tag/v0.1.170
  - “语音审批摘要不再把直连工具参数发送给外部语音服务” — https://github.com/makecindy/cindy/releases/tag/v0.1.163-beta
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Mobile can interact with reachable computers; it does not automatically move offline work into the cloud.” — https://cindy.app
  - “普通自动化支持按单个 PR 触发，定时检查持续跟进... 异常结束的 Worker 会自动续接” — https://github.com/makecindy/cindy/releases/tag/v0.1.141

#### Fortalezas

- Continuidad de sesión, archivos y contexto entre ordenador y teléfono
- Aplicación multiplataforma real: macOS, Windows, iOS y Android
- Aprovecha proveedores y suscripciones de modelos ya contratados

#### Carencias y Riesgos

- Proyecto de julio de 2026 con historial corto y mucho ruido de hype
- Stack Electron y React Native, pesado para un agente de escritorio
- Aprobaciones granulares antes de acciones irreversibles siguen poco documentadas

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.173-beta](https://github.com/makecindy/cindy/releases/tag/v0.1.173-beta) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.1.145–v0.1.173-beta (28 releases): vista de orquestación de equipos, memoria a nivel de cuenta con recibos editables y confirmación antes de escritura de invitados, bots IM (Feishu/Lark/Discord/Telegram) y Cloud Cindy con rutinas, voz en tiempo real + CarPlay, pools de cuentas OpenAI/enrutamiento inteligente y escritorio Linux completo.
- **Impacto en la ficha:** Sube a 82.05 S (+6.15) y completa ADN 100/100 (8/8): activa Aprobaciones (Confianza 60→80), Producto 68→75, Memoria 82→88, Equipo 82→88, Capacidad 78→82, Autonomía 74→78 y Rutinas 82→86.
- **Extracto de notas de release:** Desktop release 0.1.173 更新说明 🤖 团队编排登场 新增团队编排视图，可以批量创建成员、开启协同或追加成员，并直接看到创建结果；使用共享供应商的 Worker 在重启后会自动续跑，中断详情里也会保留 Lead 的归档来源。 @fmfsaisai 🧩 插件交互视图跨端可用 插件交互视图代码包现在可以在远程电脑和手机上打开；决策模型支持远程与共享供应商，并提供统一的模型选择器。插件页的图标白屏、进页卡顿和行高错位已修复，实例停止后不再出现过期确认。 @MagicLizi @Shelly-lu-lab @dashhuang @fmfsaisai @xuzini-xzn 📱 移动端更顺手 宽屏 iPhone 的任务栏抽屉更流畅，滑动手势和返回栈恢复正常；离线伙伴换电脑、草稿重连和行内引用不再丢失或错乱。安卓横屏远程桌面的滚轮不再被遮挡，PDF 预览、附件上传和安装包体积也一并优化。 @dashhuang @elfcv @fmfsaisai @xuzini-xzn 💳 智能路由与用量更准确 智能路由遇到受阻或额度耗尽的来源会自动换走，有 credits 的账号不再置灰；来源行显示使用它的任务，关闭来源后对话下一条消息即换源。DeepSeek 余额、Codex 子代理费用和生图地址已修正。 @dashhuang @fmfsaisai @xuzini-xzn 🔄 跨电脑、Host 与审阅更可靠 附件上传在跨境网络变慢时会自动切到加速线路；同账号未开 Agent-Net 的电脑也能看到已接收的供应商分享。Host 模式支持任务标题与输入建议，本机审阅可以独占运行并转交确认后的材料。 @MagicLizi @dashhuang @qsoyq 👥 伙伴、群聊与通知更完整 群聊消息支持原地编辑，编辑后活跃任务会按新内容自动重跑；伙伴在客户端模式下可以正常新建，主会话不再只读，开启协同后也能永久删除。伙伴通知补上了发送者身份，飞书深链可以直接打开卡片与机器人设置页面。 @dashhuang @fmfsaisai @qsoyq @xuzini-xzn 🗂️
- **Historial reciente de releases:**
  - `v0.1.173-beta` (2026-12-10) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.173-beta
  - `v0.1.172` (2026-12-10) — https://github.com/makecindy/cindy/releases/tag/v0.1.172
  - `v0.1.172-beta` (2026-12-10) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.172-beta
  - `v0.1.171-beta` (2026-12-09) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.171-beta
  - `v0.1.170` (2026-12-09) — https://github.com/makecindy/cindy/releases/tag/v0.1.170
  - `v0.1.170-beta` (2026-12-08) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.170-beta
  - `v0.1.169-beta` (2026-12-08) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.169-beta
  - `v0.1.168` (2026-12-08) — https://github.com/makecindy/cindy/releases/tag/v0.1.168
  - `v0.1.168-beta` (2026-12-08) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.168-beta
  - `v0.1.167-beta` (2026-12-07) _(pre-release)_ — https://github.com/makecindy/cindy/releases/tag/v0.1.167-beta

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/makecindy/cindy) · consultado 2026-12-10
- [Web oficial](https://cindy.app) · consultado 2026-12-10
- [README](https://github.com/makecindy/cindy#readme) · consultado 2026-12-10
- [Releases](https://github.com/makecindy/cindy/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/makecindy-cindy) · consultado 2026-12-10

---

### #11 · nanocoai/nanoclaw (Tier S · 81.40/100 · ADN 86/100)

#### Metadatos clave

- **Slug:** `nanocoai-nanoclaw`
- **Ranking:** #11 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** nanocoai
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/nanocoai/nanoclaw
- **Web oficial:** https://nanoclaw.dev
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/nanocoai-nanoclaw
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Linux · Web
- **Canales:** WhatsApp · Telegram · Slack · Gmail
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 31,254 estrellas · 12,570 forks · 1,079 issues abiertos · creado `2026-01-31` · último push `2026-12-10T18:29:01Z`
- **Topics GitHub:** ai-agents, ai-assistant, claude-code, claude-skills, codex, cursor, docker, openclaw, opencode, self-hosted
- **Revisión editorial:** fecha `2026-12-10` · confianza **64/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Agentes aislados con canales reales.
- **Resumen:** Asistente ligero que ejecuta cada agente en su propio contenedor, con memoria, tareas programadas y canales como WhatsApp, Telegram, Slack y Gmail. Está pensado para quien quiere agentes personales seguros y persistentes.
- **Frente a Grok Bot:** Es el competidor open source más cercano a la visión de bots persistentes de Grok Bot, con menos pulido de producto.
- **Nota de verificación:** Revisión v2026.11.0 estable (2026-11-21): añade tarjetas de aprobación en gateway, aislamiento de llaves por agente con OneCLI 1.45, Cursor Agent SDK, plantillas de agentes y tarjetas con KPIs/gráficos en Slack. Aprobaciones pasa a ON.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 82 | 15% | 12.30 |
| **Autonomía** | `autonomia` | 72 | 15% | 10.80 |
| **Computadora** | `computadora` | 85 | 15% | 12.75 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 76 | 10% | 7.60 |
| **Producto** | `producto` | 73 | 15% | 10.95 |
| **Grok Score Total** | `total` | **81.40** | **100%** | **Tier S** (+10.60 puntos para Tier SS) |

#### ADN Grok Bot (86/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Spawn teammates from chat: every one gets its own bot identity, container, and memory, with shared rooms and canvases.” — https://github.com/nanocoai/nanoclaw#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Container isolation - agents are sandboxed in Docker containers (macOS/Linux/WSL2).” — https://github.com/nanocoai/nanoclaw#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Per-agent workspace - each agent group has its own CLAUDE.md, its own memory, its own container, and only the mounts you allow.” — https://github.com/nanocoai/nanoclaw#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Scheduled tasks: recurring jobs executed by the agent, with optional script gates that avoid waking it when there is no work.” — https://github.com/nanocoai/nanoclaw#readme
- ❌ **Apps reales** (`apps`, peso 14):
  - “It installs Node, pnpm, and Docker if missing, installs a credential gateway and registers your Anthropic credential with it, builds the agent container, and pairs your first channel (Slack, Telegram, Discord, WhatsApp, iMessage, or a local CLI).” — https://github.com/nanocoai/nanoclaw#readme
  - “Channels (Discord, Slack, Telegram, WhatsApp, …) live on a long-lived `channels` branch; alternative providers (OpenCode, Codex, Cursor) ship inside their own skill's `payload/` folder.” — https://github.com/nanocoai/nanoclaw#readme
  - “## What It Supports - **Multi-channel messaging** — WhatsApp, Telegram, Discord, Slack, Microsoft Teams, iMessage, Matrix, Google Chat, Webex, Linear, GitHub, WeChat, and email via Resend.” — https://nanoclaw.dev
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Spawn teammates from chat... with shared rooms and canvases.” — https://github.com/nanocoai/nanoclaw#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Agents run in their own Linux containers with filesystem isolation, not merely behind permission checks.” — https://github.com/nanocoai/nanoclaw#readme
  - “You sign in in the browser, approve the terminal you are running setup from, and enable the perk; the wizard notices and continues on its own.” — https://nanoclaw.dev
  - “**Is this secure?** Agents run in containers, not behind application-level permission checks.” — https://nanoclaw.dev
  - “Each agent gets only the keys you give it. OneCLI moves to 1.45, where new agent groups get only their model key and other keys go to the groups you choose.” — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0
  - “gateway approval cards mark anything they shorten, an approval card changes only after NanoClaw accepts the click” — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.4
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Scheduled tasks: recurring jobs executed by the agent... The host keeps one outbound connection to the portal.” — https://github.com/nanocoai/nanoclaw#readme

#### Fortalezas

- Contenedor aislado por agente, con identidad, memoria y app de Slack propias
- Conexión a apps de mensajería reales y trabajos programados
- Base ligera y fácil de personalizar sobre Anthropic Agents SDK

#### Carencias y Riesgos

- Madurez corta (~9 meses) y dependencia del stack de Anthropic
- El self-hosting exige más configuración que un producto SaaS
- Operación empresarial y documentación aún verdes

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2026.11.0](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0) · **Fecha:** 2026-11-21 (hace 19 días)
- **Estado:** reciente · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v2026.11.0 estable: llaves aisladas por agente (OneCLI 1.45), tarjetas de aprobación en gateway, creación de agentes desde plantillas, Cursor SDK y tarjetas KPI en Slack.
- **Impacto en la ficha:** Revisión 2026-12-10: sin nuevas releases desde v2026.11.0 (2026-11-21); se mantiene sin cambios.
- **Extracto de notas de release:** NanoClaw 2026.11.0 is the new stable release, so /update-nanoclaw on the default stable channel now offers it. 🦐 It covers everything since 2026.10.0 and was tested on the beta channel through nine pre-releases. Five changes you'll notice first: Each agent gets only the keys you give it. OneCLI moves to 1.45, where new agent groups get only their model key and other keys go to the groups you choose. OneCLI's database also gets its own password, which closes a critical security hole (see Security below). On OneCLI installs, both need a step from you. ( #4094 , #4439 ) Agents can create other agents from templates. Ask for one in chat, or pick one from ncl templates list or the public library. ( #4112 ) Cursor is an agent provider. Run /add-cursor , or pick Cursor in setup, and your agents run on Cursor's Agent SDK. ( #4107 ) Cards can show KPI fields, a table and charts. Agents put them
- **Historial reciente de releases:**
  - `v2026.11.0` (2026-11-21) — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0
  - `v2026.11.0-rc.3` (2026-11-19) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-rc.3
  - `v2026.11.0-rc.2` (2026-11-18) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-rc.2
  - `v2026.11.0-rc.1` (2026-11-17) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-rc.1
  - `v2026.11.0-beta.4` (2026-11-16) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.4
  - `v2026.11.0-beta.3` (2026-11-14) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.3
  - `v2026.11.0-beta.2` (2026-11-12) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.2
  - `v2026.11.0-beta.1` (2026-11-09) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0-beta.1
  - `v2026.10.1-rc.2` (2026-10-22) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.10.1-rc.2
  - `v2026.10.1-rc.1` (2026-10-20) _(pre-release)_ — https://github.com/nanocoai/nanoclaw/releases/tag/v2026.10.1-rc.1

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/nanocoai/nanoclaw) · consultado 2026-12-10
- [Web oficial](https://nanoclaw.dev) · consultado 2026-12-10
- [README](https://github.com/nanocoai/nanoclaw#readme) · consultado 2026-12-10
- [Releases](https://github.com/nanocoai/nanoclaw/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/nanocoai-nanoclaw) · consultado 2026-12-10

---

### #12 · clawboo/clawboo (Tier S · 81.00/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `clawboo`
- **Ranking:** #12 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** clawboo
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/clawboo/clawboo
- **Web oficial:** https://www.claw.boo
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/clawboo
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Web
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 175 estrellas · 44 forks · 7 issues abiertos · creado `2026-02-18` · último push `2026-12-01T06:44:30Z`
- **Topics GitHub:** agent-framework, agent-harness, agent-orchestration, agentic-ai, agents, ai, ai-agents, autonomous-agents, claude, clawboo, developer-tools, llm, llm-agents, multi-agent, nodejs, open-source, openclaw, react, self-hosted, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Un jefe AI para tu equipo de agentes.
- **Resumen:** Estudio open source para desplegar equipos de agentes con un jefe que reparte tareas, memoria compartida, rutinas, conectores y aprobaciones; los agentes corren sobre Claude Code, Codex, Hermes, OpenClaw o el runtime propio.
- **Frente a Grok Bot:** Coordina agentes como un equipo real, pero su computadora es local y su ecosistema aún es pequeño frente a Grok Bot.
- **Nota de verificación:** README: estudio de equipos de agentes con Boo Zero como jefe, varios runtimes, memoria compartida, rutinas, conectores y aprobaciones. La computadora es el entorno local; no hay VM aislada por agente.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 74 | 15% | 11.10 |
| **Computadora** | `computadora` | 78 | 15% | 11.70 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 70 | 15% | 10.50 |
| **Grok Score Total** | `total` | **81.00** | **100%** | **Tier S** (+11.00 puntos para Tier SS) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Ask once. Boo Zero, your team lead, splits the work into jobs on one board and hands each job to a teammate.” — https://github.com/clawboo/clawboo#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Share the Playwright or Chrome DevTools connector with an agent, and its Browser tab shows the latest screenshot from its browser. Each of those agents gets its own browser profile, so its logins stay its own.” — https://github.com/clawboo/clawboo#readme
  - “On Linux, each agent can now run as an operating system user of its own, so agents are walled off from each other as well as from Clawboo.” — https://github.com/clawboo/clawboo/releases/tag/clawboo%400.8.0
- ✅ **Memoria** (`memoria`, peso 10):
  - “Memory lives in Clawboo itself, so a fact one teammate saves can be recalled by any teammate, whatever tool it runs on.” — https://github.com/clawboo/clawboo#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Put work on a clock. A team routine posts into the group chat for Boo Zero to pick up, and an agent routine hands one agent a task.” — https://github.com/clawboo/clawboo#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “A Connectors page starts or signs in to popular MCP servers for you (GitHub, Linear, Notion, Figma, Stripe, Playwright, a local folder and more; some ask for a key or token once). Gmail, Slack, Jira and 38 more apps connect through your Composio account: paste a Composio project key once, and Composio keeps those apps' sign-ins.” — https://github.com/clawboo/clawboo#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Boo Zero splits your request into jobs, hands them out, and pulls the results together in the chat.” — https://github.com/clawboo/clawboo#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Risky tool calls that go through Clawboo ask you first, on any runtime.” — https://github.com/clawboo/clawboo#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Every handoff is a real task on a durable board that survives restarts, and the team talks it through in one room.” — https://github.com/clawboo/clawboo#readme

#### Fortalezas

- Boo Zero reparte tareas y coordina varios runtimes
- Memoria compartida y tablero durable
- Rutinas, conectores MCP/Composio y aprobaciones
- Corre local con una sola orden

#### Carencias y Riesgos

- Proyecto pequeño (175 estrellas) y ecosistema joven
- Aislamiento por usuario OS disponible solo en Linux (en macOS/Windows comparte entorno local)
- Depende de runtimes externos y de sus propios límites de permisos

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [clawboo@0.9.2](https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2) · **Fecha:** 2026-11-26 (hace 14 días)
- **Estado:** reciente · **Releases en 90 días:** 8 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** clawboo@0.9.2: envío idempotente en chats 1:1 (POST /api/agents/:agentId/chat) para puentes, scripts y apps externas.
- **Impacto en la ficha:** Sin cambio de puntaje (81.00 S): mejora de interoperabilidad en chat API.
- **Extracto de notas de release:** Patch Changes 2d2cdc5 : A program that posts into an agent's one-to-one chat, such as a script, a bot bridge or a second app, can now send each message once and tell which rows answer it. POST /api/agents/:agentId/chat starts one turn per entryId , ever. Sending the same id to the same chat again stores nothing, starts no turn and answers 202 with "duplicate": true , so retrying after a dropped connection is safe. To try again after a turn failed, send a new id. An id another chat already holds answers 409 with "error": "entry_id_in_use" . Before, that message was dropped and its turn still ran. Every 202 now returns the message's entryId , including the one the server makes when you send none. The reply and every notice of a message's turn (a paused agent, a budget, a failed run, a turn too large for the model, a busy agent, a hand-off that did not start) carry inReplyTo , that message'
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

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/clawboo/clawboo) · consultado 2026-12-10
- [Web oficial](https://www.claw.boo) · consultado 2026-12-10
- [README](https://github.com/clawboo/clawboo#readme) · consultado 2026-12-10
- [Releases](https://github.com/clawboo/clawboo/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/clawboo) · consultado 2026-12-10

---

### #13 · microclaw/microclaw (Tier S · 80.90/100 · ADN 86/100)

#### Metadatos clave

- **Slug:** `microclaw-microclaw`
- **Ranking:** #13 de 33
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** microclaw
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/microclaw/microclaw
- **Web oficial:** https://microclaw.org
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/microclaw-microclaw
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Linux · Web
- **Canales:** Slack · Discord · Telegram · WhatsApp
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 760 estrellas · 144 forks · 0 issues abiertos · creado `2026-02-07` · último push `2026-12-10T22:38:22Z`
- **Topics GitHub:** bot, nanoclaw, openclaw, rust
- **Revisión editorial:** fecha `2026-12-10` · confianza **63/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Asistente self-hosted en tus canales.
- **Resumen:** MicroClaw es un asistente agéntico self-hosted escrito en Rust que vive en tus canales de chat (Discord, Telegram, web, APIs) y corre de forma continua con sesiones reanudables, memoria, skills y tareas programadas; el mismo repositorio incluye MicroClaw Code (agente de código de terminal) y un SDK embebible. Está pensado para usuarios técnicos que quieren su propio bot persistente en servidores controlados por ellos.
- **Frente a Grok Bot:** Frente a un Grok Bot le falta el bot con nombre e identidad propia, la computadora persistente con navegador para entrar en apps reales y las aprobaciones; frente a CLIs de código como Claude Code o Codex gana persistencia, canales y rutinas, pero queda por detrás en madurez y en operación de aplicaciones.
- **Nota de verificación:** README: asistente self-hosted que vive en canales de chat, con memoria, rutinas y trabajo en segundo plano. No opera apps GUI.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 76 | 15% | 11.40 |
| **Computadora** | `computadora` | 78 | 15% | 11.70 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 84 | 10% | 8.40 |
| **Confianza** | `confianza` | 86 | 10% | 8.60 |
| **Producto** | `producto` | 74 | 15% | 11.10 |
| **Grok Score Total** | `total` | **80.90** | **100%** | **Tier S** (+11.10 puntos para Tier SS) |

#### ADN Grok Bot (86/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Read implementation details Personal Infrastructure Agent Run one Server across chats with memory, scheduling, and shell or file tools.” — https://microclaw.org
  - “In MicroClaw Code, Ctrl+B moves a running command to the background and `/jobs` manages background work; `/rewind` takes the conversation back along with the files; sub-agents get their own model (`model.roles.subagent`) and can run as project agents with a `tools` list; and `permissions.reviewer: approve` lets the approval reviewer approve calls it rates SAFE.” — https://github.com/microclaw/microclaw#readme
  - “**MicroClaw Code** (`mccode`) is a coding agent for [Zed](https://zed.dev) and the terminal that works directly in your repository and verifies its edits with your project's own checks.” — https://github.com/microclaw/microclaw#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Agents, Skills, events, and controls Local and authenticated remote Workers No Server, channel, or desktop UI dependency Add to your Rust project cargo add microclaw-sdk --features full Copy Start integrating → 0 2 For developers MicroClaw Code For coding in your own repositories A coding agent for Zed's Agent Panel and your terminal.” — https://microclaw.org
  - “**MicroClaw Code** (`mccode`) is a coding agent for [Zed](https://zed.dev) and the terminal that works directly in your repository and verifies its edits with your project's own checks.” — https://github.com/microclaw/microclaw#readme
  - “```json "agent_servers": { "MicroClaw Code": { "type": "custom", "command": "/path/to/mccode", "args": ["acp"] } } ``` Or run it in the terminal: `cd path/to/your/repo && mccode`.” — https://microclaw.org
- ✅ **Memoria** (`memoria`, peso 10):
  - “It is designed for work that lasts longer than one request: multi-step tool use, resumable sessions, durable delivery, persistent memory, scheduled tasks, and governed extensions all run in the same runtime.” — https://github.com/microclaw/microclaw#readme
  - “Resume session state and load relevant memory, skills, and runtime context.” — https://github.com/microclaw/microclaw#readme
  - “**`microclaw-sdk`** lets other Rust applications run the same channel-independent Agent Engine, tools, policy, memory, skills, and runtime events.” — https://github.com/microclaw/microclaw#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Scheduler + Background Tasks Recurring and one-shot tasks run through the same runtime.” — https://microclaw.org
  - “Download it free ↗ Get started in Zed → 0 3 Always on MicroClaw Server For services, channels, and automation Run a durable agent service for chat channels, Web and agent APIs, schedules, and background work.” — https://microclaw.org
  - “**MicroClaw Server** (`microclaw`) runs continuously for chat channels, Web, APIs, scheduling, and automation.” — https://github.com/microclaw/microclaw#readme
- ❌ **Apps reales** (`apps`, peso 14):
  - “## Community and contributing Questions and ideas are welcome on [Discord](https://discord.gg/eGzEaP6TzR) and [Reddit](https://www.reddit.com/r/microclaw/).” — https://microclaw.org
  - “One embeddable Rust agent core for Server, MicroClaw Code, and your own apps.” — https://microclaw.org
  - “Embeddable Rust SDK Server, Code, and third-party apps use the same Agent Engine through stable run contracts.” — https://microclaw.org
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Bounded Subagents A Main Agent can delegate observable, cancellable work to bounded native or ACP workers.” — https://microclaw.org
  - “Server + Code Embeddable SDK SQLite Persistence 0 1 Build with it Rust SDK For Rust product and platform teams Embed the complete Agent Engine—or only its stable lifecycle contracts—inside your own application.” — https://microclaw.org
  - “Use MicroClaw for real workloads From individual operators to platform teams, one runtime covers multiple paths.” — https://microclaw.org
  - “External coding agents you manage from the chat: each run on its own git branch, the agent's permission mode set by MicroClaw, several agents at once, ordered merges with tests, and runs that survive a restart.” — https://github.com/microclaw/microclaw/releases/tag/v1.6.0
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “In MicroClaw Code, Ctrl+B moves a running command to the background and `/jobs` manages background work; `/rewind` takes the conversation back along with the files; sub-agents get their own model (`model.roles.subagent`) and can run as project agents with a `tools` list; and `permissions.reviewer: approve` lets the approval reviewer approve calls it rates SAFE.” — https://github.com/microclaw/microclaw#readme
  - “Recommended in Zed: diffs, approval cards, modes, and models Full-screen terminal UI and scriptable -p mode Automatic build, lint, and test verification Install, then add it to Zed curl -fsSL https://microclaw.org/install-mccode.sh | bash && mccode setup Copy No Zed yet?” — https://microclaw.org
  - “- **A coding agent that checks its work.** MicroClaw Code edits your repository with reviewable diffs and approvals, then runs your project's build and lint checks and hands failures back to the agent.” — https://github.com/microclaw/microclaw#readme
  - “with default each file write and each command with side effects comes to the chat as a permission request.” — https://github.com/microclaw/microclaw/releases/tag/v1.6.0
  - “live tests of Telegram and Discord in a real client: private chat, first-chat onboarding, commands, approval buttons, group mentions and file sending all work on both” — https://github.com/microclaw/microclaw/releases/tag/v1.8.1
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Use MicroClaw as an always-on Server, as a coding agent in Zed or your terminal, or as an SDK inside your own Rust product.” — https://microclaw.org
  - “Download it free ↗ Get started in Zed → 0 3 Always on MicroClaw Server For services, channels, and automation Run a durable agent service for chat channels, Web and agent APIs, schedules, and background work.” — https://microclaw.org
  - “Scheduler + Background Tasks Recurring and one-shot tasks run through the same runtime.” — https://microclaw.org

#### Fortalezas

- Producto completo y autocontenido: servidor persistente para chats/web/APIs, agente de código de terminal (mccode) que valida sus propios cambios y SDK sobre un mismo motor de agente.
- Persistencia real de trabajo: sesiones reanudables, entrega durable, memoria y skills, además de scheduling y automatización que se disparan sin prompt del usuario.
- Ritmo de desarrollo altísimo (32 releases en 90 días, versiones casi diarias), documentación traducida a diez idiomas, rama stable y base en Rust, lo que le da ventaja en despliegue ligero y coste por tarea.

#### Carencias y Riesgos

- No demuestra en el expediente operar aplicaciones reales sin API (navegador/GUI) ni coordinación de subagentes con handoff, ni un sistema de aprobaciones previas a acciones irreversibles.
- Pre-1.0 con cadencia de releases vertiginosa y avisos explícitos de breaking changes en main: estabilidad y gobernanza aún por consolidar.
- Identidad difusa: es más un asistente genérico que se conecta a tus chats que un roster de bots con nombre, rol propio y entorno dedicado; parte del valor (SDK) es infraestructura para que otros construyan.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.8.7](https://github.com/microclaw/microclaw/releases/tag/v1.8.7) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v1.0.0–v1.8.7 (24 releases): lanzamiento estable 1.0 con Server + Rust SDK (/api/v1), gestión multi-agente ACP en ramas git con merges ordenados, botones y prompts de aprobación en Telegram/Discord/Slack, memoria unificada SQLite/Postgres+pgvector, agenda proactiva gobernada, nuevo setup interactivo y parches RUSTSEC.
- **Impacto en la ficha:** Salta a 80.90 S (+10.05) y ADN 86 (+22): activa Coordinación (Equipo 55→84) y Aprobaciones (Confianza 55→86); suben Capacidad 70→78, Autonomía 68→76, Producto 66→74 y Computadora 75→78.
- **Extracto de notas de release:** A security patch for new serde_json advisories, with one contributed provider. Security serde_json 1.0.157 (from 1.0.151) for RUSTSEC-2026-0649, RUSTSEC-2026-0650 and RUSTSEC-2026-0659. The most serious one: parsing a JSON value from untrusted input could overflow the stack. MicroClaw parses JSON from outside (webhook channel messages, model responses, tool results). serde moves to 1.0.230 because 1.0.229 was yanked. Added AI/ML API as a provider preset ( llm_provider: aimlapi , OpenAI-compatible, AIMLAPI_API_KEY detected by setup) and as a web_search backend ( web_search.backend: aimlapi with web_search.aimlapi_api_key ). Search requests go only to tools.aimlapi.com , and redirects to any other host are refused so the key is never sent elsewhere. Contributed in #587 . Full changelog : v1.8.6...v1.8.7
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

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/microclaw/microclaw) · consultado 2026-12-10
- [Web oficial](https://microclaw.org) · consultado 2026-12-10
- [README](https://github.com/microclaw/microclaw#readme) · consultado 2026-12-10
- [Releases](https://github.com/microclaw/microclaw/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/microclaw-microclaw) · consultado 2026-12-10

---

### #14 · modelflare-ai/AnyModelBot (Tier S · 80.40/100 · ADN 88/100)

#### Metadatos clave

- **Slug:** `modelflare-ai-anymodelbot`
- **Ranking:** #14 de 33
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** modelflare-ai
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/modelflare-ai/AnyModelBot
- **Web oficial:** https://anymodel.bot/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/modelflare-ai-anymodelbot
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux
- **Canales:** Telegram · Slack · Discord · WeChat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 5,388 estrellas · 147 forks · 0 issues abiertos · creado `2026-10-27` · último push `2026-12-09T14:36:25Z`
- **Topics GitHub:** ai-agent, ai-assistant, chatbot, claude, computer-use, deepseek, desktop-app, dsh, electron, feishu, gemini, gpt, grok, llm, local-first, modelflare, multi-model, openai-compatible, personal-ai-agent, wechat
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Bots locales con memoria y workspace.
- **Resumen:** AnyModelBot es una app de escritorio open source (MIT) y local-first que te da tus propios bots personales con nombre, modelo, workspace y memoria propios, capaces de leer y escribir archivos, ejecutar comandos y operar tu escritorio. Se usa desde la app o desde WeChat, Feishu, Telegram, Slack y Discord, con aprobaciones antes de salir del workspace y tareas en segundo plano con reglas programadas.
- **Frente a Grok Bot:** Es el clon local-first más completo del referente Grok Bot y de dots/Claude Duet en cuanto a pilares, pero le falta computadora persistente en la nube y le sobra inmadurez frente a los líderes con ejército de usuarios y años de rodaje.
- **Nota de verificación:** README + revisión previa: workspace, memoria y control del escritorio por bot; multi-modelo, rutinas, canales y aprobaciones. No coordina varios bots entre sí.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 86 | 15% | 12.90 |
| **Autonomía** | `autonomia` | 78 | 15% | 11.70 |
| **Computadora** | `computadora` | 89 | 15% | 13.35 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 55 | 10% | 5.50 |
| **Confianza** | `confianza` | 92 | 10% | 9.20 |
| **Producto** | `producto` | 65 | 15% | 9.75 |
| **Grok Score Total** | `total` | **80.40** | **100%** | **Tier S** (+11.60 puntos para Tier SS) |

#### ADN Grok Bot (88/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “先看看已有的 [issue](https://github.com/modelflare-ai/AnyModelBot/issues) 和[讨论](https://github.com/modelflare-ai/AnyModelBot/discussions)。带 [`good first issue`](https://github.com/modelflare-ai/AnyModelBot/labels/good%20first%20issue) 标签的 issue 适合入门。 2.” — https://anymodel.bot/
- ✅ **Computadora propia** (`computadora`, peso 18):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Memoria** (`memoria`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Rutinas** (`rutinas`, peso 16):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Apps reales** (`apps`, peso 14):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Desatendido** (`desatendido`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.

#### Fortalezas

- Cubre casi todo el listón: identidad por bot, workspace y memoria persistentes, operación de apps y aprobaciones antes de lo irreversible
- Multi-modelo real (GPT, Claude, Gemini, Grok, DeepSeek y 70+ vía una sola clave de Modelflare, o API keys propias) y pago por uso sin suscripción
- Canales de mensajería múltiples (WeChat, Feishu, Telegram, Slack, Discord) que permiten hablarle al bot desde el móvil, más tareas de fondo y reglas programadas
- Local-first: conversaciones, memoria, archivos y claves se quedan en tu equipo; licencia MIT y documentación en cinco idiomas con CI y desarrollo documentado

#### Carencias y Riesgos

- Proyecto de apenas diez días (creado 2026-10-27) con 22 releases en ese lapso: churn altísimo y cero historial de producción o casos reales verificables
- El runtime es tu propia máquina, no una computadora persistente en la nube: si cierras el portátil, el trabajo se detiene; no hay coordinación de varios bots entre sí
- Sin evidencia de tests ni gobernanza; 0 issues abiertos con 42 forks sugiere un tracker aún sin uso, no una calidad probada
- Dependencia comercial fuerte de Modelflare para el arranque y un stack Electron/Python más pesado que un agente nativo

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.53](https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.53) · **Fecha:** 2026-12-03 (hace 7 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.1.48–v0.1.53 (6 releases): canal WhatsApp nativo por QR sin servidor público, lectura de PDF/Word/Excel/PowerPoint y generación de Word/Excel, importación local de skills desde Claude Code/Codex/Cursor, LaTeX/Mermaid, chino tradicional y recarga in-app.
- **Impacto en la ficha:** Sube a 80.40 S (+1.05): Capacidad 84→86 y Producto 60→65 al sumar WhatsApp y suite documental Office/PDF.
- **Extracto de notas de release:** 新增 在应用里充值和订阅： 登录 Modelflare 后，「充值」直接在应用里打开，和 Modelflare 充值页一样先选金额、再选支付方式：每一档都写着到账多少、送多少，订单摘要列出实付、到账额度、赠送、优惠券和发票费。确认后在浏览器里打开支付页面付款（微信支付在应用里扫码），到账后余额自动更新；有没付完的订单时会先拿出来。也能在这里买新的订阅套餐、用兑换码。换套餐、管理自动续费、下载发票和查看订单记录仍在网页上；企业托管的成员照旧在网页上充值。 匿名使用统计： 默认每天发送一份匿名使用统计，只有各功能的使用次数、成败和几项现状（比如接了哪些聊天软件），不含对话、文件、机器人名字和账号，用来看出哪些功能好用、哪些经常出错。第一次发送前会先给出说明；「设置 → 隐私与安全」里可以查看发送的原样内容并关闭，命令行和 Docker 可以用 AMB_TELEMETRY=0 或 DO_NOT_TRACK=1 关闭。 新增 在應用程式裡儲值和訂閱： 登入 Modelflare 後，「儲值」直接在應用程式裡開啟，和 Modelflare 儲值頁一樣先選金額、再選付款方式：每一檔都寫著到帳多少、送多少，訂單摘要列出實付、到帳額度、贈送、優惠券和發票費。確認後在瀏覽器裡開啟付款頁面付款（微信支付在應用程式裡掃碼），到帳後餘額自動更新；有沒付完的訂單時會先拿出來。也能在這裡買新的訂閱方案、使用兌換碼。更換方案、管理自動續訂、下載發票和查看訂單紀錄仍在網頁上；企業託管的成員照舊在網頁上儲值。 匿名使用統計： 預設每天傳送一份匿名使用統計，只有各功能的使用次數、成敗和幾項現狀（例如接了哪些聊天軟體），不含對話、檔案、機器人名字和帳號，用來看出哪些功能好用、哪些經常出錯。第一次傳送前會先給出說明；「設定 → 隱私與安全」裡可以查看傳送的原樣內容並關閉，命令列和 Docker 可以用 AMB_TELEMETRY=0 或 DO_NOT_TRACK=1 關閉。 New Top up and subscribe in the app: once you're signed in to Modelf
- **Historial reciente de releases:**
  - `v0.1.53` (2026-12-03) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.53
  - `v0.1.52` (2026-12-03) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.52
  - `v0.1.51` (2026-12-02) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.51
  - `v0.1.50` (2026-12-01) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.50
  - `v0.1.49` (2026-11-26) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.49
  - `v0.1.48` (2026-11-24) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.48
  - `v0.1.47` (2026-11-22) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.47
  - `v0.1.46` (2026-11-22) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.46
  - `v0.1.45` (2026-11-22) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.45
  - `v0.1.44` (2026-11-20) — https://github.com/modelflare-ai/AnyModelBot/releases/tag/v0.1.44

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/modelflare-ai/AnyModelBot) · consultado 2026-12-10
- [Web oficial](https://anymodel.bot/) · consultado 2026-12-10
- [README](https://github.com/modelflare-ai/AnyModelBot#readme) · consultado 2026-12-10
- [Releases](https://github.com/modelflare-ai/AnyModelBot/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/modelflare-ai-anymodelbot) · consultado 2026-12-10

---

### #15 · ForeactLabs/OpenExecutive (Tier S · 80.25/100 · ADN 82/100)

#### Metadatos clave

- **Slug:** `sentelabsai-openexecutive`
- **Ranking:** #15 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** ForeactLabs
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/ForeactLabs/OpenExecutive
- **Web oficial:** https://openexecutive.ai
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/sentelabsai-openexecutive
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web
- **Canales:** Chat · Email · Slack · Telegram · Discord · Google Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 5,883 estrellas · 643 forks · 4 issues abiertos · creado `2026-06-11` · último push `2026-12-10T19:15:59Z`
- **Topics GitHub:** ai, anthropic, claude, fastapi, llm, multi-agent, nextjs, python, rag, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **76/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Un equipo ejecutivo de agentes.
- **Resumen:** Equipo ejecutivo open source (ahora bajo ForeactLabs) con una voz unificada, memoria episódica en SQLite, scheduler integrado, aprobaciones por montos/reglas, extensión de Chrome para operar webs e integraciones con Slack, Google Chat, Email, Google Workspace, Microsoft 365 y MCP.
- **Frente a Grok Bot:** Se posiciona frente a asistentes ejecutivos como Lindy o agentes multi-rol tipo CrewAI montados a mano, pero le falta la computadora persistente y la autonomía de Grok Bot.
- **Nota de verificación:** Revisión v0.7.4–v0.7.7 y README actual (ForeactLabs/OpenExecutive): documenta memoria episódica en SQLite, scheduler propio con página Schedule, control de navegador Chrome por extensión, canales corporativos y workflows en segundo plano. Computadora propia sigue en falso (usa el Chrome del usuario, no una VM/terminal propia).

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 84 | 15% | 12.60 |
| **Autonomía** | `autonomia` | 80 | 15% | 12.00 |
| **Computadora** | `computadora` | 66 | 15% | 9.90 |
| **Memoria** | `memoria` | 86 | 10% | 8.60 |
| **Rutinas** | `rutinas` | 82 | 10% | 8.20 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 73 | 15% | 10.95 |
| **Grok Score Total** | `total` | **80.25** | **100%** | **Tier S** (+11.75 puntos para Tier SS) |

#### ADN Grok Bot (82/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “**Prompt caching** — The system prompt is structured so the Executive persona, company profile, and knowledge index are cached separately (up to 85% cache hit rate after the first few turns).” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Invite the bot with `bot` + `applications.commands` scopes 4.” — https://openexecutive.ai
  - “Five scoring dimensions (persona coherence, domain accuracy, company context utilization, routing quality, actionability) are each rated 1–5.” — https://github.com/SenteLabsAI/OpenExecutive#readme
- ❌ **Computadora propia** (`computadora`, peso 18):
  - “# Start everything make dev ``` **Trying it on your own computer needs no sign-in setup.** While `AUTH_GOOGLE_ID` and `AUTH_OIDC_ISSUER` are blank, `make dev` uses local login: the web app only accepts connections from this computer, you click **Open**, and you are the owner.” — https://openexecutive.ai
  - “Note that > `make stop` uses `lsof` and has no Windows equivalent; stop the two dev > servers from their own terminals instead.” — https://openexecutive.ai
  - “**For contributors not using `make`:** ```bash cd packages/core uv sync uv run uvicorn openexecutive.api.main:app --reload --port 8000 # In a second terminal cd packages/ui npm install npm run dev ``` `uv run` executes inside the project's virtualenv without activating it, so these commands are the same on macOS, Linux and Windows.” — https://openexecutive.ai
- ✅ **Memoria** (`memoria`, peso 10):
  - “The next session opens with a `<past_decisions>` block so the Executive remembers what it recommended last month.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Then it makes the person's own changes inside Open Executive (alerts, open loops, follow-ups, the watch list, goals, decision outcomes, remembered facts and the company profile), each under the same permissions as in the web app.” — https://openexecutive.ai
  - “Out of the box it supports spend approval thresholds, integration with corporate knowledge systems, and defined governance for how it interacts with human colleagues and other AI systems.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Episodic memory — After every response, a background claude-haiku-5-5 pass extracts key decisions, initiatives, and advice into SQLite.” — https://github.com/ForeactLabs/OpenExecutive#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Beyond Q&A, the system maintains episodic memory of past decisions and initiatives across sessions, and a built-in scheduler can proactively surface follow-ups and time-sensitive actions.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “**Scheduler** — A built-in job runner claims due actions via `UPDATE … RETURNING` to prevent double-firing.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “The API must run as a single instance; do not horizontally scale it without gating the scheduler first.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Scheduler — A built-in job runner claims due actions via UPDATE … RETURNING to prevent double-firing.” — https://github.com/ForeactLabs/OpenExecutive#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “It meets people where they already work, with integrations for Slack, Discord, Telegram, Google Chat, email, Google Workspace, Microsoft 365 (Outlook mail and calendar, OneDrive), Notion, Confluence and any MCP-compatible AI tool, with more on the roadmap.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Google Workspace Microsoft 365 Slack Microsoft Teams Google Chat Discord Telegram Confluence Use it from your AI apps Ask your Executive from Claude, ChatGPT and other apps that support MCP.” — https://openexecutive.ai
  - “The Executive then keeps private, dated notes of what they said, in chat where it can confirm it's them (the web app signed in, their own Slack or Discord, Telegram with a webhook secret) and in Act as me replies they send.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “With the Open Executive extension in Chrome, it looks at the page you're on, clicks, types, fills in forms and opens pages until the job is done.” — https://github.com/ForeactLabs/OpenExecutive#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Multi-agent routing leans heavily on tool use, so pick a model that's strong at it (e.g.” — https://openexecutive.ai
  - “To invite your team, or to run it on a server or with `make docker`, set up Google or SSO sign-in by filling in the `AUTH_*` block (see [docs/auth.md](docs/auth.md) for the Google Cloud Console and SSO steps).” — https://openexecutive.ai
  - “Needs you: approve the $4,200 vendor invoice from Northwind Over the $2,000 limit you set for Operations Approve Ask why Works where your team already works Autonomy You choose how much it does on its own Two ways it works.” — https://openexecutive.ai
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “While a domain is being reviewed its content is withheld from the Executive, so the UI confirms the count before it starts.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “Out of the box it supports spend approval thresholds, integration with corporate knowledge systems, and defined governance for how it interacts with human colleagues and other AI systems.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “The Executive then keeps private, dated notes of what they said, in chat where it can confirm it's them (the web app signed in, their own Slack or Discord, Telegram with a webhook secret) and in Act as me replies they send.” — https://github.com/SenteLabsAI/OpenExecutive#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “**Episodic memory** — After every response, a background `claude-haiku-5-5` pass extracts key decisions, initiatives, and advice into SQLite.” — https://github.com/SenteLabsAI/OpenExecutive#readme
  - “workflows: run background passes in one loop with no step count (#923)” — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.7

#### Fortalezas

- Ocho agentes especialistas coordinados bajo una única persona ejecutiva, con roles y gobernanza definidos
- Integraciones amplias con suites corporativas y herramientas MCP, poco habituales en proyectos abiertos
- Modo 'Act as me' con revisión humana y umbrales de gasto antes de acciones sensibles

#### Carencias y Riesgos

- Arquitectura FastAPI + Next.js pesada para el trabajo que realiza, con sobrecoste de orquestación
- Depende de la extensión Chrome abierta en el navegador de la persona; no tiene máquina/VM propia
- Proyecto de pocos meses, sin despliegues empresariales públicos que validen la gobernanza

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.8.5](https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.5) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.7.8–v0.8.5 (7 releases): puerta única de delegación con entrenamiento, tarjetas de alerta con Undo y conversación directa, hand-over de navegador en segundo plano, compartición de artefactos, páginas de memoria por tema, resúmenes semanales y respuestas en tópicos de Telegram.
- **Impacto en la ficha:** Sube a 80.35 S (+1.95): Computadora 62→66, Producto 70→73, Capacidad 82→84, Autonomía 78→80 y Memoria 84→86.
- **Extracto de notas de release:** 0.8.5 (2026-12-10) Fixed integrations: answer Telegram topic messages in their topic ( #1266 ) ( c02b2df )
- **Historial reciente de releases:**
  - `v0.8.5` (2026-12-10) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.5
  - `v0.8.4` (2026-12-09) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.4
  - `v0.8.3` (2026-12-05) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.3
  - `v0.8.2` (2026-12-03) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.2
  - `v0.8.1` (2026-12-01) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.1
  - `v0.8.0` (2026-11-27) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.8.0
  - `v0.7.8` (2026-11-24) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.8
  - `v0.7.7` (2026-11-18) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.7
  - `v0.7.6` (2026-11-17) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.6
  - `v0.7.5` (2026-11-16) — https://github.com/ForeactLabs/OpenExecutive/releases/tag/v0.7.5

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/ForeactLabs/OpenExecutive) · consultado 2026-12-10
- [Web oficial](https://openexecutive.ai) · consultado 2026-12-10
- [README](https://github.com/ForeactLabs/OpenExecutive#readme) · consultado 2026-12-10
- [Releases](https://github.com/ForeactLabs/OpenExecutive/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/sentelabsai-openexecutive) · consultado 2026-12-10

---

### #16 · Orkas-AI/Orkas (Tier A · 79.90/100 · ADN 66/100)

#### Metadatos clave

- **Slug:** `orkas-ai-orkas`
- **Ranking:** #16 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** Orkas-AI
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/Orkas-AI/Orkas
- **Web oficial:** https://orkas.ai?source=gh-orkas
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/orkas-ai-orkas
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 7,721 estrellas · 512 forks · 26 issues abiertos · creado `2026-04-29` · último push `2026-12-10T22:33:40Z`
- **Topics GitHub:** agent-collaboration, agent-harness, agent-orchestration, agent-team, agent-workflow, ai-assistant, ai-automation, ai-employee, ai-productivity, ai-team, ai-workflow, autonomous-agents, claude-code-gui, claude-cowork, desktop-agent, local-first, multi-agent, multi-agent-system, self-evolving-agents, task-automation
- **Revisión editorial:** fecha `2026-12-10` · confianza **70/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Una oficina de agentes en tu escritorio.
- **Resumen:** App de escritorio local-first que convierte un objetivo en un proyecto con memoria y to-dos, y coordina 16 agentes especialistas junto a Claude Code, Codex, OpenCode, OpenClaw y Hermes, con automatizaciones programadas.
- **Frente a Grok Bot:** Es la propuesta más cercana al equipo de agentes de Grok Bot en este lote, pero le faltan la computadora persistente, las aprobaciones formales y madurez.
- **Nota de verificación:** README: proyectos con memoria, 16 especialistas, un Commander que delega y automatizaciones programadas. Es local-first; no hay evidencia de operar apps GUI ni aprobaciones formales.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 82 | 15% | 12.30 |
| **Computadora** | `computadora` | 89 | 15% | 13.35 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 55 | 10% | 5.50 |
| **Producto** | `producto` | 60 | 15% | 9.00 |
| **Grok Score Total** | `total` | **79.90** | **100%** | **Tier A** (+0.10 puntos para Tier S) |

#### ADN Grok Bot (66/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “16 specialists ship with the app, each with its own skills, memory and tools.” — https://github.com/Orkas-AI/Orkas#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Orkas runs on your computer. It is a local-first multi-agent desktop app.” — https://github.com/Orkas-AI/Orkas#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “A project holds the goal, rules, memory and files, so every new conversation picks up where the last one left off.” — https://github.com/Orkas-AI/Orkas#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Scheduled automations - run any task hourly, daily, weekly or monthly.” — https://github.com/Orkas-AI/Orkas#readme
- ❌ **Apps reales** (`apps`, peso 14):
  - “- **Connectors** — Gmail, Google Calendar, Sheets and Drive, Notion, Slack, Shopify, Stripe and many more.” — https://github.com/Orkas-AI/Orkas#readme
  - “Published web apps cannot directly use desktop AI, local files or connectors.” — https://orkas.ai?source=gh-orkas
  - “- **Apps** — describe a tool and Orkas builds it as a local app inside the desktop app.” — https://github.com/Orkas-AI/Orkas#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “A Commander that plans, delegates and does the rest - it breaks down goals, picks the right agents, skills, connectors and tools.” — https://github.com/Orkas-AI/Orkas#readme
- ❌ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Three things need attention: Sales Orders Rating $12,480 248 4.8 / 5 weekly-review.xlsx To-do Replenish the bestseller ECommerceOperator Lin Pending Confirm the delivery date ECommerceOperator Lin In progress Reply to the review ECommerceReviewer Lin Awaiting confirmation ECommerceReviewer 2026-10-19 10:02 A reply draft for review #HC-0248 is waiting for your approval: Thanks for your feedback.” — https://orkas.ai?source=gh-orkas
  - “Shall we confirm next quarter's budget on Thursday?” — https://orkas.ai?source=gh-orkas
  - “Connections and permissions, your choice You choose which services to connect and which permissions to grant.” — https://orkas.ai?source=gh-orkas
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “Orkas runs on your computer. Automations catch up their most recent missed run when the computer wakes or Orkas starts.” — https://github.com/Orkas-AI/Orkas#readme

#### Fortalezas

- Orquestador propio (Commander) que reparte el trabajo entre agentes y personas, con auto-avance de to-dos.
- Proyectos persistentes con memoria, reglas y archivos, más automatizaciones horarias, diarias o semanales.
- Local-first, con modelo propio incluido o claves del usuario, y el trabajo terminado vuelve a revisión.

#### Carencias y Riesgos

- Sin computadora persistente en la nube ni inicio de sesión en apps de terceros: todo ocurre en tu escritorio.
- Seis meses y 7,721 estrellas: poca evidencia de estabilidad en producción y de gobernanza.
- Orquesta agentes ajenos sobre Electron y JavaScript, con coste y latencia difíciles de acotar.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2026.12.11](https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.11) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v2026.11.26–v2026.12.11 (3 releases): gestión local de conectores y agentes CLI reanudables, mejoras de timeline de video/audio local y estabilidad de agentes del Marketplace.
- **Impacto en la ficha:** Sube a 79.90 A (+0.30): Capacidad 84→85 y Producto 59→60; sigue en Tier A al faltar aprobaciones y ejecución desatendida.
- **Extracto de notas de release:** v2026.12.11 Download Download Orkas Highlights Keep using bundled Agents in existing projects after a Marketplace update and restart. Get immediate feedback when assigning a new or existing project to-do to a disabled Agent. Edit existing to-dos or clear their assignment after the assigned Agent is disabled. Full changelog Compare v2026.12.10...v2026.12.11
- **Historial reciente de releases:**
  - `v2026.12.11` (2026-12-10) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.11
  - `v2026.12.10` (2026-12-10) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.10
  - `v2026.11.26` (2026-11-26) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.11.26
  - `v2026.11.16` (2026-11-16) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.11.16
  - `v2026.11.4` (2026-11-04) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.11.4
  - `v2026.10.27` (2026-10-27) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.10.27
  - `v2026.10.17` (2026-10-21) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.10.17
  - `v2026.10.1` (2026-10-16) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.10.1
  - `v2026.9.22` (2026-09-22) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.9.22
  - `v2026.9.11` (2026-09-11) — https://github.com/Orkas-AI/Orkas/releases/tag/v2026.9.11

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/Orkas-AI/Orkas) · consultado 2026-12-10
- [Web oficial](https://orkas.ai?source=gh-orkas) · consultado 2026-12-10
- [README](https://github.com/Orkas-AI/Orkas#readme) · consultado 2026-12-10
- [Releases](https://github.com/Orkas-AI/Orkas/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/orkas-ai-orkas) · consultado 2026-12-10

---

### #17 · nightly-labs/openbot (Tier A · 79.30/100 · ADN 90/100)

> **⚠️ AVISO NEGATIVO — LICENCIA Y USO COMERCIAL (Source-available · PolyForm-Noncommercial-1.0.0):** Punto negativo — Licencia source-available (PolyForm Noncommercial 1.0.0, no es open source OSI): gratuito (€0) solo para uso personal, estudio o fines no comerciales. La promoción gratuita laboral venció el 2026-12-01: usar OpenBot en el trabajo o en empresa exige licencia comercial de pago activa (Starter €10/mes 1 usuario, Team €25/mes 2 usuarios + €10.80/extra, o Enterprise >25). Solo versiones ≤ 0.1.11 siguen bajo Apache-2.0.

#### Metadatos clave

- **Slug:** `nightly-labs-openbot`
- **Ranking:** #17 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** nightly-labs
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/nightly-labs/openbot
- **Web oficial:** https://openbot.run/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/nightly-labs-openbot
- **Licencia:** `PolyForm-Noncommercial-1.0.0` (**Tipo:** Source-available)
- **Modelo de precio:** `freemium` · **Uso / Precio:** Gratis personal · Pago business
- **Detalle de uso (personal vs. business / costos):** Uso personal / no comercial: €0 en tu equipo o servidor (+ tus modelos). Uso laboral / business: licencia comercial activa de pago — Starter €10/mes (1 usuario, 50 créditos/mes; €7.20 anual con servidor), Team €25/mes (2 usuarios, +€10.80/extra hasta 25, 150 créditos/mes) o Enterprise (>25 usuarios). Servidor gestionado opcional: €30–€100/mes.
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS · Android
- **Canales:** Chat · Web · Móvil
- **Modelos compatibles:** Codex, Claude Code, Grok CLI, Gemini, OpenCode, Cursor, Cline, Kimi, Devin, Copilot, Mistral, Hermes, Ollama/LM Studio, ACP
- **Estadísticas GitHub:** 16,066 estrellas · 1,567 forks · 10,280 issues abiertos · creado `2026-08-12` · último push `2026-12-10T23:59:34Z`
- **Topics GitHub:** ai-agents, bun, codex, electron, local-first, macos, solidjs, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **80/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Equipo de agentes persistentes local o 24/7; gratis personal, de pago para empresas.
- **Resumen:** Espacio de trabajo multiagente (macOS, Windows, Linux, web, iOS y Android) con servidor always-on en VPS/Docker, workspaces persistentes, navegador embebido, Computer Use (cua-driver), rutinas, memoria, canales compartidos e importador directo desde Grok Bot sobre Codex, Claude Code, Grok CLI, Gemini, OpenCode, Cursor, Hermes y más. Ojo: su código es source-available (PolyForm Noncommercial 1.0.0) — gratis solo para uso personal/no comercial y de pago para uso laboral o empresarial.
- **Frente a Grok Bot:** Es uno de los clones más cercanos en experiencia a Grok Bot (hasta incluye importador directo de agentes desde Grok Bot, canales, rutinas, memoria, navegador y servidor 24/7), pero queda por debajo del listón y de líderes 100% open source por dos puntos negativos claros: renuncia a aprobaciones previas (approvalPolicy: never) y su licencia PolyForm Noncommercial cobra por uso business/comercial.
- **Nota de verificación:** README, LICENSE y openbot.run/pricing: 7/8 pilares (ADN 90) con servidor always-on, navegador embebido, cua-driver, canales, rutinas, memoria e importador de Grok Bot. Dos penalizaciones explícitas: (1) Confianza 48 por danger-full-access / approvalPolicy: never; (2) Producto 70 por licencia source-available PolyForm Noncommercial 1.0.0 (gratis personal €0; uso laboral/business requiere licencia paga Starter €10/mes o Team €25/mes).

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 85 | 15% | 12.75 |
| **Autonomía** | `autonomia` | 81 | 15% | 12.15 |
| **Computadora** | `computadora` | 87 | 15% | 13.05 |
| **Memoria** | `memoria` | 86 | 10% | 8.60 |
| **Rutinas** | `rutinas` | 86 | 10% | 8.60 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 48 | 10% | 4.80 |
| **Producto** | `producto` | 69 | 15% | 10.35 |
| **Grok Score Total** | `total` | **79.30** | **100%** | **Tier A** (+0.70 puntos para Tier S) |

#### ADN Grok Bot (90/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Prompt-driven agent creation and editing on desktop and mobile, with editable instructions, avatar, and section review before saving.” — https://github.com/nightly-labs/openbot#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Persistent agents backed by independent Codex, Claude, Grok, OpenCode, Gemini, Cursor, Cline, Kimi, Devin, GitHub Copilot, Mistral, or Hermes sessions and local workspaces.” — https://github.com/nightly-labs/openbot#readme
  - “To run OpenBot as an always-on server of your account on a VPS or home server (Ubuntu 24.04 or 26.04 with systemd), install it from a terminal and sign in with an email code” — https://github.com/nightly-labs/openbot#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “The import adds each agent's name, instructions, avatar, skills, routines, and memories.” — https://github.com/nightly-labs/openbot#readme
  - “Save memory changes that a background subagent makes after the turn ends by @Sniezka1927 in #12911” — https://github.com/nightly-labs/openbot/releases/tag/v0.75.0
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Refuse an unknown trigger event in edit_workflow by @Sniezka1927 in #12892” — https://github.com/nightly-labs/openbot/releases/tag/v0.75.0
  - “The import adds each agent's name, instructions, avatar, skills, routines, and memories.” — https://github.com/nightly-labs/openbot#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “A persistent embedded browser that agents can open, inspect, and control.” — https://github.com/nightly-labs/openbot#readme
  - “Optional Computer Use on macOS, Windows and Linux through the cua-driver binary in the release, which OpenBot starts as its own child process and gives to every provider.” — https://github.com/nightly-labs/openbot#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Shared desktop channel chats with one task owner, explicit delegation, shared history, and Stop, Resume, Reassign, Archive, and Restore controls.” — https://github.com/nightly-labs/openbot#readme
- ❌ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Agents run with danger-full-access and approvalPolicy: never. They can read and modify files, run commands, use the network, and control the embedded browser without per-action confirmations after the explicit first-launch consent.” — https://github.com/nightly-labs/openbot#readme
  - “Full local access is an explicit current product decision, not a security boundary.” — https://github.com/nightly-labs/openbot#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “To run OpenBot as an always-on server of your account on a VPS or home server (Ubuntu 24.04 or 26.04 with systemd), install it from a terminal and sign in with an email code” — https://github.com/nightly-labs/openbot#readme
  - “FIFO message queues with pause, resume, cancellation, and crash-safe persistence.” — https://github.com/nightly-labs/openbot#readme

#### Fortalezas

- Orquesta 12+ backends (Codex, Claude Code, Grok CLI, Gemini, OpenCode, Cursor, Cline, Hermes, Ollama/LM Studio y ACP) con workspaces persistentes, colas FIFO crash-safe e importador directo de agentes desde Grok Bot.
- Modo always-on real en servidor Ubuntu (systemd), Docker (ghcr.io/nightly-labs/openbot), AWS ECS, Umbrel y macOS multi-tenant, controlable desde escritorio, web (openbot.run/app) y apps nativas iOS/Android vía WebRTC v3.
- Navegador embebido persistente (WebContentsView), Computer Use opcional (cua-driver en macOS/Windows/Linux), rutinas/workflows con triggers (edit_workflow) y memoria persistente incluso desde subagentes en segundo plano.
- Canales compartidos con delegación explícita, transferencia de archivos, modo multiplayer personas + agentes y ritmo de lanzamientos casi diario (v0.77.0, 16,066 estrellas).

#### Carencias y Riesgos

- Licencia restrictiva (PolyForm Noncommercial 1.0.0, source-available — no open source OSI): es gratis (€0) únicamente para uso personal o sin ánimo de lucro; vencida la promoción del 2026-12-01, su uso en el trabajo o empresas exige licencia comercial activa (Starter €10/mes 1 usuario, Team €25/mes 2 usuarios + €10.80/extra hasta 25, o Enterprise) y exige CLA para contribuir.
- Sin aprobaciones previas por decisión explícita de diseño: los agentes ejecutan con danger-full-access y approvalPolicy: never sin pedir confirmación por acción irreversible ('Full local access is an explicit current product decision, not a security boundary').
- Volumen muy alto de issues abiertos y cadencia de cambios casi diaria, lo que incrementa la fricción operativa.
- Los planes/APIs de modelos corren aparte y el servidor gestionado cuesta €30–€100/mes si no lo autoalojas.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.88.0](https://github.com/nightly-labs/openbot/releases/tag/v0.88.0) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.78.0–v0.88.0 (18 releases, +Android 1.4.14–1.4.15 y runtime Sunshine/Moonlight): agentes WhatsApp con API key, cuentas Codex por API key, integración Bitwarden CLI y mayor estabilidad multi-host.
- **Impacto en la ficha:** Sube a 79.30 A (+0.45 neto): Capacidad 83→85, Autonomía 80→81 y Computadora 86→87, pero baja Producto 70→69 al vencer la promo laboral del 1 dic 2026 (licencia business ya de pago) y mantiene Confianza 48 por approvalPolicy: never.
- **Extracto de notas de release:** OpenBot v0.88.0
- **Historial reciente de releases:**
  - `v0.88.0` (2026-12-10) — https://github.com/nightly-labs/openbot/releases/tag/v0.88.0
  - `v0.87.0` (2026-12-09) — https://github.com/nightly-labs/openbot/releases/tag/v0.87.0
  - `v0.86.1` (2026-12-08) — https://github.com/nightly-labs/openbot/releases/tag/v0.86.1
  - `mobile-build/ios/1.4.17/49/f6e601e9d88634ced498d3f5277c5984c669382b` (2026-12-08) — https://github.com/nightly-labs/openbot/releases/tag/mobile-build%2Fios%2F1.4.17%2F49%2Ff6e601e9d88634ced498d3f5277c5984c669382b
  - `mobile-build/android/1.4.17/42/301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b` (2026-12-08) — https://github.com/nightly-labs/openbot/releases/tag/mobile-build%2Fandroid%2F1.4.17%2F42%2F301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b
  - `mobile-build/android/1.4.17/41/301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b` (2026-12-08) — https://github.com/nightly-labs/openbot/releases/tag/mobile-build%2Fandroid%2F1.4.17%2F41%2F301a4fcc83f9e27aa3c170d860ce2d0b8c0f2d4b
  - `v0.86.0` (2026-12-07) — https://github.com/nightly-labs/openbot/releases/tag/v0.86.0
  - `v0.85.0` (2026-12-06) — https://github.com/nightly-labs/openbot/releases/tag/v0.85.0
  - `v0.84.0` (2026-12-05) — https://github.com/nightly-labs/openbot/releases/tag/v0.84.0
  - `remote-desktop-runtime-bbb899936a79699677c324f1fbb6501bcb23c2a7e2609bfec77a02760aaabe74` (2026-12-04) — https://github.com/nightly-labs/openbot/releases/tag/remote-desktop-runtime-bbb899936a79699677c324f1fbb6501bcb23c2a7e2609bfec77a02760aaabe74

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/nightly-labs/openbot) · consultado 2026-12-10
- [Web oficial](https://openbot.run/) · consultado 2026-12-10
- [README](https://github.com/nightly-labs/openbot#readme) · consultado 2026-12-10
- [Releases](https://github.com/nightly-labs/openbot/releases) · consultado 2026-12-10
- [Precios y licencia comercial](https://openbot.run/pricing) · consultado 2026-11-23
- [Licencia PolyForm Noncommercial 1.0.0](https://github.com/nightly-labs/openbot/blob/main/LICENSE) · consultado 2026-11-23
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/nightly-labs-openbot) · consultado 2026-12-10

---

### #18 · swk-tools/threebot (Tier A · 78.30/100 · ADN 90/100)

#### Metadatos clave

- **Slug:** `rokaswk-threebot`
- **Ranking:** #18 de 33
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** swk-tools
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/swk-tools/threebot
- **Web oficial:** https://bot.swk.tools/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/rokaswk-threebot
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · iOS
- **Canales:** Chat · Móvil
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 106 estrellas · 21 forks · 10 issues abiertos · creado `2026-11-02` · último push `2026-12-10T23:57:44Z`
- **Topics GitHub:** ai-agents, ai-assistant, claude-code, codex, grok-bot-alternative, llm, mcp, openclaw-alternative, personal-agent, personal-assistant, pwa, self-hosted, self-hosted-ai, t3-code, t3code
- **Revisión editorial:** fecha `2026-12-10` · confianza **72/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Un hilo de T3 convertido en bot.
- **Resumen:** Agentes personales que convierten un hilo de T3 Code en un bot con nombre, memoria y presencia en el móvil, reutilizando las suscripciones de IA que el usuario ya paga. Va dirigido a usuarios técnicos de T3 Code que quieren delegar tareas y rutinas desde el teléfono.
- **Frente a Grok Bot:** Aporta una idea original de 'bot como hilo' frente a asistentes personales como Mercury, pero a día de hoy no es comparable con ningún producto establecido.
- **Nota de verificación:** README: bot con memoria Markdown, rutinas, subagentes, navegador de T3 con control y aprobaciones. Depende de T3 Code y corre en tu máquina.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 72 | 15% | 10.80 |
| **Autonomía** | `autonomia` | 72 | 15% | 10.80 |
| **Computadora** | `computadora` | 72 | 15% | 10.80 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 66 | 15% | 9.90 |
| **Grok Score Total** | `total` | **78.30** | **100%** | **Tier A** (+1.70 puntos para Tier S) |

#### ADN Grok Bot (90/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “The rest of a personal agent Say it once Tell a Bot to do something every weekday at 8 and it becomes a routine.” — https://bot.swk.tools/
  - “It does what a personal assistant does, faster, and runs your other threads for you.” — https://github.com/RokaSwK/threebot#readme
  - “Threebot turns one long-lived T3 thread into someone you can message: a Bot with a face, a memory and a place on your phone.” — https://github.com/RokaSwK/threebot#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “## What's in it **On top of T3 Code** | In Threebot | In T3 Code | |---|---| | A Bot | A long-lived thread in its own project | | Subagents | T3 subagents and delegated threads | | Routines | Scheduled tasks | | A Bot's computer | The T3 browser, with Take control | | The model in Bot details | Your T3 providers | Everything stays a normal T3 thread, so you can open any of it in T3 Code at any time.” — https://bot.swk.tools/
  - “## How it works The browser app talks only to a small Node gateway, and the gateway talks to T3 Code.” — https://bot.swk.tools/
  - “The threads, subagents, scheduled tasks, browser, secure requests and MCP tools are all theirs.” — https://github.com/RokaSwK/threebot#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “- **Memory.** Each Bot keeps a Markdown memory file it updates as it learns, plus one shared by all your Bots.” — https://github.com/RokaSwK/threebot#readme
  - “You can read and edit both in the Memory tab.” — https://github.com/RokaSwK/threebot#readme
  - “Threebot turns one long-lived T3 thread into someone you can message: a Bot with a face, a memory and a place on your phone.” — https://github.com/RokaSwK/threebot#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “## What's in it **On top of T3 Code** | In Threebot | In T3 Code | |---|---| | A Bot | A long-lived thread in its own project | | Subagents | T3 subagents and delegated threads | | Routines | Scheduled tasks | | A Bot's computer | The T3 browser, with Take control | | The model in Bot details | Your T3 providers | Everything stays a normal T3 thread, so you can open any of it in T3 Code at any time.” — https://bot.swk.tools/
  - “The threads, subagents, scheduled tasks, browser, secure requests and MCP tools are all theirs.” — https://github.com/RokaSwK/threebot#readme
  - “Y You Ship Ask Ship Ship Idle Details Library Computer Model Opus 5.5 Medium Lineage Ship Routines Say "every weekday at 8" to make one.” — https://bot.swk.tools/
- ✅ **Apps reales** (`apps`, peso 14):
  - “- **Connected apps.** Gmail, GitHub, Slack and the rest, powered by [Executor](https://executor.sh), if you run it.” — https://github.com/RokaSwK/threebot#readme
  - “Gmail, Calendar, Linear, GitHub, Slack, Notion, Stripe: connect the ones a Bot should work with.” — https://bot.swk.tools/
  - “Connected apps run through [Executor](https://executor.sh).” — https://github.com/RokaSwK/threebot#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “## What's in it **On top of T3 Code** | In Threebot | In T3 Code | |---|---| | A Bot | A long-lived thread in its own project | | Subagents | T3 subagents and delegated threads | | Routines | Scheduled tasks | | A Bot's computer | The T3 browser, with Take control | | The model in Bot details | Your T3 providers | Everything stays a normal T3 thread, so you can open any of it in T3 Code at any time.” — https://bot.swk.tools/
  - “Inbox Paying: Ana, Ravi (Team), Mina, Jonas (Pro).” — https://bot.swk.tools/
  - “It isn't affiliated with or endorsed by its team.” — https://bot.swk.tools/
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “`threebot up` asks T3 Code for a token, starts Threebot as a background service (launchd on macOS, systemd on Linux) and prints its address, <http://127.0.0.1:3780>.” — https://github.com/RokaSwK/threebot#readme
  - “It connects to T3 Code and starts in the background.” — https://bot.swk.tools/

#### Fortalezas

- Convierte un hilo persistente en un bot con memoria, cara propia y acceso desde la PWA
- Rutinas programadas, subagentes, conexión de apps y bóveda de credenciales en un producto pequeño
- Reutiliza suscripciones existentes en vez de revender tokens, con coste marginal casi nulo

#### Carencias y Riesgos

- Cuatro días de vida y 106 estrellas: sin usuarios, tests ni historial de estabilidad
- Dependencia total de T3 Code y de sus planes, con riesgo de rotura por cambios ajenos
- Ecosistema inexistente y documentación limitada al README

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.45](https://github.com/swk-tools/threebot/releases/tag/v0.1.45) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.1.16–v0.1.45 (30 releases, repo migrado a swk-tools/threebot): máquinas enlazadas con failover automático, servidores MCP con OAuth, sincronización canónica .bot/skills/ entre Claude/Codex/Antigravity/Pi, parches de seguridad (GHSA-qm7q-q8h9-jg8q, GHSA-37g9-w4hg-h9qr, bloqueo de login), motor de temas, 8 idiomas y auto-update Windows con SHA-256.
- **Impacto en la ficha:** Sube a 78.30 A (+4.95): Producto 54→66, Capacidad 64→72, Computadora 65→72 y Autonomía 66→72 tras un ciclo intenso de 30 releases.
- **Extracto de notas de release:** v0.1.45 · 2 changes from 1 contributor Pick a model and its effort in one click. The chat composer now shows the current model, effort, and Fast state right under the input. Open it, hover a model, and click one of its signal-style effort bars to switch both at once (or use arrow keys). Effort and permissions are smooth sliders (Supervised → Full access), Fast is a one-click toggle (including Codex's Fast tier), everything else stays under All options, and side-chat changes stay scoped to that chat. Plus 1 more change. Full changelog What's Changed feat(web): pick model and effort in one click from the composer by @n1stal in #302 release: Threebot v0.1.45 by @n1stal in #312 Full Changelog : v0.1.44...v0.1.45
- **Historial reciente de releases:**
  - `v0.1.45` (2026-12-10) — https://github.com/swk-tools/threebot/releases/tag/v0.1.45
  - `v0.1.44` (2026-12-10) — https://github.com/swk-tools/threebot/releases/tag/v0.1.44
  - `v0.1.43` (2026-12-10) — https://github.com/swk-tools/threebot/releases/tag/v0.1.43
  - `v0.1.42` (2026-12-10) — https://github.com/swk-tools/threebot/releases/tag/v0.1.42
  - `v0.1.41` (2026-12-10) — https://github.com/swk-tools/threebot/releases/tag/v0.1.41
  - `v0.1.40` (2026-12-09) — https://github.com/swk-tools/threebot/releases/tag/v0.1.40
  - `v0.1.39` (2026-12-09) — https://github.com/swk-tools/threebot/releases/tag/v0.1.39
  - `v0.1.38` (2026-12-08) — https://github.com/swk-tools/threebot/releases/tag/v0.1.38
  - `v0.1.37` (2026-12-08) — https://github.com/swk-tools/threebot/releases/tag/v0.1.37
  - `v0.1.36` (2026-12-07) — https://github.com/swk-tools/threebot/releases/tag/v0.1.36

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/swk-tools/threebot) · consultado 2026-12-10
- [Web oficial](https://bot.swk.tools/) · consultado 2026-12-10
- [README](https://github.com/swk-tools/threebot#readme) · consultado 2026-12-10
- [Releases](https://github.com/swk-tools/threebot/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/rokaswk-threebot) · consultado 2026-12-10

---

### #19 · agentscope-ai/QwenPaw (Tier A · 78.05/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `agentscope-ai-qwenpaw`
- **Ranking:** #19 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** agentscope-ai
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/agentscope-ai/QwenPaw
- **Web oficial:** http://qwenpaw.agentscope.io/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/agentscope-ai-qwenpaw
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Web · Telegram · Discord · DingTalk · WeChat · QQ · iMessage
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 38,682 estrellas · 3,358 forks · 1,262 issues abiertos · creado `2026-02-24` · último push `2026-12-10T12:34:22Z`
- **Topics GitHub:** agent, agent-harness, agentscope, ai-agent, ai-agents, chatbot, harness-engineering, llm-tools, llms, loop-engineering, mcp, personal-ai-assistant, self-hosted, skills, super-agent, webui
- **Revisión editorial:** fecha `2026-12-10` · confianza **70/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Asistente personal open source.
- **Resumen:** Asistente open source de AgentScope (local o en la nube) con memoria en tres capas (ReMe), browser-use y computer-use, tareas programadas (cron), subagentes y protocolo ACP, modelos locales Piccolo para revisión de herramientas y conexión a Telegram, Discord, DingTalk, Lark, WeChat y QQ.
- **Frente a Grok Bot:** Asistente personal con gran tracción y ecosistema, pero en la liga de los copilotos con herramientas, no de los agentes que trabajan solos en tu computadora.
- **Nota de verificación:** Revisión v2.3.0–v2.3.1-beta.1 y README actual: memoria de 3 capas (ReMe), cron/scheduling, browser-use y computer-use, multi-agente/ACP, servicio en segundo plano y aprobaciones de seguridad en shell más modelos Piccolo de revisión. Pasa a 8/8 pilares.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 74 | 15% | 11.10 |
| **Computadora** | `computadora` | 81 | 15% | 12.15 |
| **Memoria** | `memoria` | 86 | 10% | 8.60 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Equipo** | `equipo` | 78 | 10% | 7.80 |
| **Confianza** | `confianza` | 78 | 10% | 7.80 |
| **Producto** | `producto` | 70 | 15% | 10.50 |
| **Grok Score Total** | `total` | **78.05** | **100%** | **Tier A** (+1.95 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “QwenPaw stands for Qwen Personal Agent Workstation, and also embodies the wisdom of Qwen and the warmth of a Paw.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “- **Information gathering**: Search the web, follow subscriptions, summarize videos, and find what you need in your personal knowledge base.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “**What we collect:** - QwenPaw version (e.g., 1.1.12) - Install method (pip, Docker, or desktop app) - OS and version (e.g., macOS 14.0, Ubuntu 22.04) - Python version (e.g., 3.13) - CPU architecture (e.g., x86_64, arm64) - GPU availability (yes/no) **What we do NOT collect:** No personal data, no files, no credentials, no IP addresses, no identifiable information.” — http://qwenpaw.agentscope.io/
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “[v2.2.0 Release Notes →](https://qwenpaw.agentscope.io/release-notes#v2.2.0) - [2026-08-13] **v2.1.0** | QwenPaw OS Shell, unified Files workspace, QwenPaw Creator, Codex/Qoder Agent integration, Browser-use, Computer-use, workspace checkpoints, and long-running conversation continuity.” — http://qwenpaw.agentscope.io/
  - “- **Remove quarantine attribute (not recommended for most users)** In Terminal run: `xattr -cr "/Applications/QwenPaw Desktop.app"` (or use the path to the `.app` after unzipping).” — http://qwenpaw.agentscope.io/
  - “| | **Security built in** | Kernel-level Sandbox, Tool Guard, File Guard, Skill Scanner, and Access Policy.” — http://qwenpaw.agentscope.io/
- ✅ **Memoria** (`memoria`, peso 10):
  - “Conversations and resources continuously become readable, editable, searchable, and linked Markdown memory.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “| | **Multi-agent & parallel** | Spawn independent agents with their own memory and skills.” — http://qwenpaw.agentscope.io/
  - “- **Information gathering**: Search the web, follow subscriptions, summarize videos, and find what you need in your personal knowledge base.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “Three-layer memory — live working context, full verbatim history, and a self-evolving personal knowledge base powered by ReMe.” — https://github.com/agentscope-ai/QwenPaw#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “| <details> <summary><b>What you can do with QwenPaw</b></summary> <br> - **Automation & scheduling**: Set up recurring tasks — news digests, report generation, multi-channel broadcasting — all on your schedule.” — http://qwenpaw.agentscope.io/
  - “- **Custom workflows**: Combine built-in capabilities, plugins, and scheduled tasks into workflows tailored to your needs.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “Automation & scheduling: Set up recurring tasks — news digests, report generation, multi-channel broadcasting — all on your schedule.” — https://github.com/agentscope-ai/QwenPaw#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “| | **Reachable anywhere** | DingTalk, Lark, WeChat, Discord, Telegram, iMessage, QQ — one instance, all channels.” — http://qwenpaw.agentscope.io/
  - “- **Multi-channel ops**: Push alerts, summaries, or AI-generated content to DingTalk, Lark, Discord, Telegram, and more — simultaneously or per channel.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “| | **Extensible** | Skills for scheduling, documents, browser, news, and more.” — http://qwenpaw.agentscope.io/
  - “v2.1.0 | QwenPaw OS Shell, unified Files workspace, QwenPaw Creator, Codex/Qoder Agent integration, Browser-use, Computer-use” — https://github.com/agentscope-ai/QwenPaw#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “| | **Multi-agent & parallel** | Spawn independent agents with their own memory and skills.” — http://qwenpaw.agentscope.io/
  - “Multi-agent & parallel: Spawn independent agents with their own memory and skills. Sub-agents at runtime. Agent Communication Protocol (ACP) for cross-system orchestration.” — https://github.com/agentscope-ai/QwenPaw#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “# start in the current repo (Coding Mode) ``` It supports streaming replies, slash commands (`/help`, `/resume`, `/theme`, plus the agent's own `/model`, `/clear`, …), pasting files/long text as attachments, and inline tool-permission prompts.” — http://qwenpaw.agentscope.io/
  - “Configurable approval levels: STRICT / SMART / AUTO / OFF.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “- **Access Policy** — Declarative access rules that allow, deny, or request human approval for each capability call, with tool-level granularity and source-aware matching.” — https://github.com/agentscope-ai/QwenPaw#readme
  - “fix(security): require approval for shell-based email sends, HTTP writes, and uploads (#8810)” — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.1
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Let desktop windows share one background service, keep tasks running after closing the last window” — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0

#### Fortalezas

- Despliegue local, Docker o cloud con memoria de 3 capas (ReMe), cron, browser-use y computer-use
- Subagentes independientes, protocolo ACP y modelos locales Piccolo para revisión y compactación
- Ecosistema AgentScope detrás con más de 38,682 estrellas y amplia oferta de canales y plugins

#### Carencias y Riesgos

- La app de escritorio Tauri sigue en fase Beta con optimizaciones pendientes
- Ecosistema muy cargado de canales asiáticos; la configuración inicial y el alcance de plugins son densos
- Gobernanza multi-agente y estabilidad de despliegues complejos aún requieren validación práctica

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.3.1-beta.2](https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.2) · **Fecha:** 2026-12-03 (hace 7 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v2.3.1-beta.2: correcciones de manejo de errores RPC en plugins, consola y coroutines en rama beta.
- **Impacto en la ficha:** Sin cambio de puntaje (78.05 A): parche de estabilidad sobre la línea 2.3.1-beta.
- **Extracto de notas de release:** What's Changed fix(plugins): log unhandled errors in RPC request handlers by @pcbeingused33 in #8818 fix(console): prevent tool configuration refresh loop by @zhaozhuang521 in #8862 test: stop leaking unawaited coroutines from scheduling mocks by @RerankerGuo in #8031 fix(token-usage): count Anthropic cache tokens in the live context meter by @RerankerGuo in #8060 fix(console): keep wide tables and code blocks scrollable in bubbles by @wilac-pv in #8823 docs: refresh bilingual docs for QwenPaw 2.3.1 by @cuiyuebing in #8869 chore: bump the version to 2.3.1b2 by @cuiyuebing in #8883 fix(skills): refine pool cards and builtin update status by @zhaozhuang521 in #8803 feat(sdk): expand plugin SDK 1.2 APIs, lifecycle management, and developer tooling by @lalaliat in #8764 fix(cli): remove deprecated mission command by @xiaoyesoso in #8837 feat(creator): release 2.0.7 with review recovery and m
- **Historial reciente de releases:**
  - `v2.3.1-beta.2` (2026-12-03) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.2
  - `v2.3.1-beta.1` (2026-11-23) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.1-beta.1
  - `v2.3.0.post1` (2026-11-18) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0.post1
  - `v2.3.0` (2026-11-11) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0
  - `v2.3.0-beta.4` (2026-11-10) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0-beta.4
  - `v2.3.0-beta.3` (2026-11-09) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0-beta.3
  - `v2.3.0-beta.2` (2026-11-02) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0-beta.2
  - `v2.3.0-beta.1` (2026-10-27) _(pre-release)_ — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.3.0-beta.1
  - `v2.2.2.post1` (2026-10-22) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.2.2.post1
  - `v2.2.2` (2026-10-15) — https://github.com/agentscope-ai/QwenPaw/releases/tag/v2.2.2

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/agentscope-ai/QwenPaw) · consultado 2026-12-10
- [Web oficial](http://qwenpaw.agentscope.io/) · consultado 2026-12-10
- [README](https://github.com/agentscope-ai/QwenPaw#readme) · consultado 2026-12-10
- [Releases](https://github.com/agentscope-ai/QwenPaw/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/agentscope-ai-qwenpaw) · consultado 2026-12-10

---

### #20 · ai-timon/timon (Tier A · 77.80/100 · ADN 100/100)

#### Metadatos clave

- **Slug:** `ai-timon-timon`
- **Ranking:** #20 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** ai-timon
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/ai-timon/timon
- **Web oficial:** https://github.com/ai-timon/timon
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/ai-timon-timon
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Telegram · CLI
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 964 estrellas · 120 forks · 86 issues abiertos · creado `2026-11-06` · último push `2026-12-10T18:07:08Z`
- **Topics GitHub:** ai-agents, claude-code, codex, deepseek-harness, dsh, dsh-plugin, harness, hermes, hermes-agent, hermes-plugin, kimi, openclaw, orchestrator, timon
- **Revisión editorial:** fecha `2026-12-10` · confianza **55/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Tu equipo de agentes local.
- **Resumen:** Equipo de agentes de IA que corre en tu propia máquina, trabaja con las suscripciones CLI que ya pagas, revisa el código que produce y pide aprobación antes de lo importante. Para desarrolladores que quieren avanzar trabajo mientras duermen sin montar infraestructura.
- **Frente a Grok Bot:** Apunta al patrón correcto de 2026, pero hoy es solo una promesa sin historial frente a Grok Bot o a los coding agents consolidados.
- **Nota de verificación:** Revisión v0.1.8–v0.1.9 y README actual: navegador aislado por misión con grabaciones/skills y pausa humana en pagos/captchas, memoria entre misiones, cron/webhooks/series nocturnas, soporte Google Antigravity (agy) con tarjetas Allow/Deny y servicio en Windows/macOS/Linux. Proyecto pequeño todavía.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 76 | 15% | 11.40 |
| **Autonomía** | `autonomia` | 74 | 15% | 11.10 |
| **Computadora** | `computadora` | 82 | 15% | 12.30 |
| **Memoria** | `memoria` | 82 | 10% | 8.20 |
| **Rutinas** | `rutinas` | 84 | 10% | 8.40 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 56 | 15% | 8.40 |
| **Grok Score Total** | `total` | **77.80** | **100%** | **Tier A** (+2.20 puntos para Tier S) |

#### ADN Grok Bot (100/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Every agent has a role, its own skills and a memory that follows it from mission to mission.” — https://github.com/ai-timon/timon#readme
  - “The **orchestrator** splits the job into tasks and hands each one to the right agent: one codes, another reviews with a different model, a third merges.” — https://github.com/ai-timon/timon#readme
  - “Once it is running, check that everything is in place: ```bash timon doctor # checks the service, the backends and the paths timon backends # lists the agent CLIs Timon found ``` That's it: open Timon and say hi to your orchestrator.” — https://github.com/ai-timon/timon#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “**From source.** Clone this repository and follow [GETTING-STARTED.md](GETTING-STARTED.md): the daemon and the web app run on all three systems without the desktop app.” — https://github.com/ai-timon/timon#readme
  - “🎉 On a server without a screen, install the background service from the terminal: ```bash timon service install --dry-run # shows what will be installed timon service install ``` The [installation guide](https://docs.timon-ai.com/installation/overview) covers each system, remote access from your phone, updates and troubleshooting.” — https://github.com/ai-timon/timon#readme
  - “A built-in browser: isolated per mission, with annotations and recordings.” — https://github.com/ai-timon/timon#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Every agent has a role, its own skills and a memory that follows it from mission to mission.” — https://github.com/ai-timon/timon#readme
  - “Memory that reaches the agent: a rule learned once is injected into the next mission.” — https://github.com/ai-timon/timon#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Routines, cron and webhook triggers, overnight series paced to your quotas.” — https://github.com/ai-timon/timon#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “- Questions, plugins and show-and-tell go to [Discord](https://discord.gg/ZQGARNcpZ3).” — https://github.com/ai-timon/timon#readme
  - “A browser recording now shows a manual step when you act inside an embedded frame (a payment form, a captcha, a sign-in widget), and the learned skill pauses there and asks you to do that part yourself.” — https://github.com/ai-timon/timon/releases/tag/v0.1.9
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “The **orchestrator** splits the job into tasks and hands each one to the right agent: one codes, another reviews with a different model, a third merges.” — https://github.com/ai-timon/timon#readme
  - “- **Want to change the code?** Read [CONTRIBUTING.md](CONTRIBUTING.md): how to run the checks, and the rules a review looks at.” — https://github.com/ai-timon/timon#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “🎉 On a server without a screen, install the background service from the terminal: ```bash timon service install --dry-run # shows what will be installed timon service install ``` The [installation guide](https://docs.timon-ai.com/installation/overview) covers each system, remote access from your phone, updates and troubleshooting.” — https://github.com/ai-timon/timon#readme
  - “**From source.** Clone this repository and follow [GETTING-STARTED.md](GETTING-STARTED.md): the daemon and the web app run on all three systems without the desktop app.” — https://github.com/ai-timon/timon#readme

#### Fortalezas

- Aprovecha suscripciones CLI existentes en vez de API keys, con enfoque local y coste marginal bajo
- Incluye revisión de código y aprobaciones antes de acciones delicadas, piezas correctas del listón
- Multiplataforma (Windows, macOS, Linux) con documentación y Discord desde el primer día

#### Carencias y Riesgos

- Proyecto joven (964 estrellas) con historial corto frente a alternativas consolidadas
- Depende de suscripciones/CLIs de terceros (Claude, Antigravity, etc.) y sus cuotas
- Ecosistema de plugins todavía pequeño

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.1.15](https://github.com/ai-timon/timon/releases/tag/v0.1.15) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 9 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.1.10–v0.1.15 (6 releases): Computer Use nativo en escritorio con control visible y parada inmediata, Remote Computer Use + panel lateral en Chrome, lienzo visual de agentes (organigrama/círculo/línea), diálogo de permisos de carpetas y arranque/updates mucho más rápidos en Windows.
- **Impacto en la ficha:** Sube a 77.80 A (+5.10): Computadora 72→82, Producto 46→56, Capacidad 68→76 y Autonomía 68→74 al incorporar Computer Use local/remoto y extensión Chrome.
- **Extracto de notas de release:** Highlights On Windows, updates finish sooner and the interface appears about 12 seconds sooner after an update; the window also opens about a second and a half sooner at every launch. Settings › System › Updates has an Update channel row, so you can follow the beta channel and get each new version as soon as it is out. When an agent shows you a card, its explanation now appears as a chat message right above it, and a card that expired while you were away can still be answered. The Chrome extension finds Timon on any local port, says why a connection failed, and agents open their pages as tabs in your own window. An agent that keeps repeating the same tool call is warned, then stopped, instead of running until you stop it. Added When the code mailed to a member cannot arrive, an administrator can confirm their address from the Team page, which lets an invited person past the code screen.
- **Historial reciente de releases:**
  - `v0.1.15` (2026-12-10) — https://github.com/ai-timon/timon/releases/tag/v0.1.15
  - `v0.1.14` (2026-12-06) — https://github.com/ai-timon/timon/releases/tag/v0.1.14
  - `v0.1.13` (2026-12-01) — https://github.com/ai-timon/timon/releases/tag/v0.1.13
  - `v0.1.12` (2026-12-01) — https://github.com/ai-timon/timon/releases/tag/v0.1.12
  - `v0.1.11` (2026-11-24) — https://github.com/ai-timon/timon/releases/tag/v0.1.11
  - `v0.1.10` (2026-11-24) — https://github.com/ai-timon/timon/releases/tag/v0.1.10
  - `v0.1.9` (2026-11-18) — https://github.com/ai-timon/timon/releases/tag/v0.1.9
  - `v0.1.8` (2026-11-15) — https://github.com/ai-timon/timon/releases/tag/v0.1.8
  - `v0.1.7` (2026-11-06) — https://github.com/ai-timon/timon/releases/tag/v0.1.7

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/ai-timon/timon) · consultado 2026-12-10
- [README](https://github.com/ai-timon/timon#readme) · consultado 2026-12-10
- [Releases](https://github.com/ai-timon/timon/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/ai-timon-timon) · consultado 2026-12-10

---

### #21 · androoAGI/starnet (Tier A · 77.45/100 · ADN 86/100)

#### Metadatos clave

- **Slug:** `androoagi-starnet`
- **Ranking:** #21 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** androoAGI
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/androoAGI/starnet
- **Web oficial:** https://github.com/androoAGI/starnet-releases/releases/latest
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/androoagi-starnet
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Chat · Telegram · Discord · Slack · Signal · Matrix
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,050 estrellas · 426 forks · 102 issues abiertos · creado `2026-06-14` · último push `2026-12-09T05:57:33Z`
- **Topics GitHub:** agent-harness, ai, ai-agents, byok, desktop-app, game-ui, llm, local-first, multi-agent, openrouter, pixel-art, tauri
- **Revisión editorial:** fecha `2026-12-10` · confianza **72/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Una tripulación de agentes en tu escritorio.
- **Resumen:** StarNet es una app de escritorio local-first donde creas una tripulación de agentes de IA con clases, roles, memoria y permisos propios, y la ves trabajar de verdad con modelos y herramientas reales dentro de una estación pixel-art. Está pensada para usuarios técnicos que quieren un equipo multiagente en su propia máquina con su clave (BYOK).
- **Frente a Grok Bot:** Es un pariente indie y local-first del equipo de bots de Grok Bot: comparte la ambición de tripulación persistente y desatendida, pero sin computadora en la nube ni operación de apps reales, y va por detrás de harnesses multiagente ya consolidados como DeepSeek Harness o hermes-agent en ecosistema y madurez.
- **Nota de verificación:** Revisión v0.15.3–v0.15.4 y README actual: documenta cron schedules/rutinas, tarjetas de aprobación (GUI y CLI starnet approve/deny), canales Telegram/Discord/Slack/Signal/Matrix y endurecimiento de permisos Full Access.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 74 | 15% | 11.10 |
| **Autonomía** | `autonomia` | 70 | 15% | 10.50 |
| **Computadora** | `computadora` | 79 | 15% | 11.85 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 82 | 10% | 8.20 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 82 | 10% | 8.20 |
| **Producto** | `producto` | 64 | 15% | 9.60 |
| **Grok Score Total** | `total` | **77.45** | **100%** | **Tier A** (+2.55 puntos para Tier S) |

#### ADN Grok Bot (86/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “## Features | | | | --- | --- | | **A crew, not a chatbot** | Create agents with distinct classes, personas, and loadouts.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “StarNet can import an existing agent: point it at your on-disk OpenClaw or Hermes home and it mints a StarNet agent from the persona, instructions, memory, and model it finds.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “The layout you draw *is* the workflow the agents run.” — https://github.com/androoAGI/starnet#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “For desktop development: ```bash npm ci npm run desktop:dev # dev shell npm run desktop:build # build installers locally ``` ## Terminal mode The desktop app ships a `starnet` command beside it.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “Its core product law is that **the interface must never assert state the harness cannot prove.** ## Download Desktop builds are published on the [StarNet releases page](https://github.com/androoAGI/starnet-releases/releases/latest).” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “> **Early release:** Windows is the most-tested desktop target.” — https://github.com/androoAGI/starnet#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Honest caveat: local models are smaller than the cloud ones, so expect slower and rougher work on long tasks, and a task needs a large context window — an 8B model takes about 10 GB of graphics memory while it works.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “Run several at once — each gets its own workspace, transcript, memory, and bounded permissions.” — https://github.com/androoAGI/starnet#readme
  - “| | **MCP connectors** | Attach Model Context Protocol servers and paste-a-key/OAuth connectors to extend what agents can touch.” — https://github.com/androoAGI/starnet-releases/releases/latest
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “| | **Recipes, skills, schedules** | Launch proven multi-step recipes, grant reusable skills, and put work on cron schedules with visible output.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “When the last `starnet` session ends it closes again, unless routines are armed or StarNet is set to stay in the tray (the same as closing its window).” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “- Agent memory, transcripts, spend records, tasks, and schedules persist on disk.” — https://github.com/androoAGI/starnet#readme
  - “Recipes, skills, schedules: Launch proven multi-step recipes, grant reusable skills, and put work on cron schedules with visible output.” — https://github.com/androoAGI/starnet#readme
- ❌ **Apps reales** (`apps`, peso 14):
  - “| | **Message it from anywhere** | Wire agents to Telegram, Discord, Slack, Signal, or Matrix and talk to your station away from the desk.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “| | **MCP connectors** | Attach Model Context Protocol servers and paste-a-key/OAuth connectors to extend what agents can touch.” — https://github.com/androoAGI/starnet-releases/releases/latest
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “The station is not decoration — it is a projection of live runtime state, and the product contract is literal: **A room is a capability-scoped team**, **a hallway is** an authorized handoff lane, and **a placed object is a real capability grant**.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “## Features | | | | --- | --- | | **A crew, not a chatbot** | Create agents with distinct classes, personas, and loadouts.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “Run it with no arguments and it opens a live dashboard on the station the app is running: the crew down the left (a spinner on whoever is working), the chosen agent's conversation beside it, and every approval as a card you answer with `y` or `n` (`v` shows the full request first).” — https://github.com/androoAGI/starnet-releases/releases/latest
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Start with one agent, then place bays or summon specialists to run **more, concurrently** — each a **genuinely distinct, bounded agent run** with its own workspace and permissions.” — https://github.com/androoAGI/starnet-releases/releases/latest
  - “Run several at once — each gets its own workspace, transcript, memory, and bounded permissions.” — https://github.com/androoAGI/starnet#readme
  - “- Multiple agents run concurrently with separate workspaces and bounded permissions.” — https://github.com/androoAGI/starnet#readme
  - “the chosen agent's conversation beside it, and every approval as a card you answer with y or n ... starnet approve / starnet deny” — https://github.com/androoAGI/starnet#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “With it closed, `starnet` starts it in the background: the same station with your keys (they stay in the app's keychain), and no window opens; the tray icon shows it's running.” — https://github.com/androoAGI/starnet-releases/releases/latest

#### Fortalezas

- Equipo multiagente real, no un chatbot disfrazado: cada agente tiene workspace, transcript, memoria y permisos acotados, y pueden correr varios en paralelo con handoffs autorizados.
- Night Shift y canales remotos (Telegram, Discord, Slack, Signal, Matrix) permiten dejar a la tripulación trabajando y dirigirla fuera del escritorio.
- Idea de producto genuina: el layout espacial es el contrato de ejecución (sala = equipo con capacidades, pasillo = carril de handoff, objeto = concesión de capacidad), con la UI proyectando estado vivo del runtime.
- Local-first y BYOK con claves en el keychain del SO, plus cadencia de releases muy alta (26 en 90 días) y push diario.

#### Carencias y Riesgos

- Es local-first de escritorio: no hay computadora persistente en la nube ni trabajo con la máquina apagada, así que no cumple el pilar de runtime persistente tipo Grok Bot.
- No hay evidencia de que opere apps reales por navegador o GUI sin API; sus herramientas parecen acotadas al workspace y a integraciones.
- Aún carece de máquina persistente en la nube: las rutinas dependen del equipo encendido o en segundo plano
- Proyecto joven (v0.x, ~5 meses, 67 issues abiertos) sin evidencia de tests, benchmarks ni casos de producción; ecosistema de plugins todavía incipiente.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.16.0](https://github.com/androoAGI/starnet/releases/tag/v0.16.0) · **Fecha:** 2026-12-09 (hace 1 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.15.5 y v0.16.0: nuevos instaladores publicados para Windows (x64) y macOS (ARM64/x64) sin changelog funcional en la release.
- **Impacto en la ficha:** Sin cambio de puntaje (77.45 A): mantiene ritmo de lanzamientos binarios.
- **Extracto de notas de release:** Download Platform Installer Windows (x64) StarNet_0.16.0_x64-setup.exe macOS (Apple Silicon) StarNet_0.16.0_aarch64.dmg macOS (Intel) StarNet_0.16.0_x64.dmg These downloads are mirrored byte-for-byte from the validated StarNet distribution release. Already running StarNet? Update from inside the app; your crew, sessions, keys, and station remain in place. StarNet v0.16.0 This update makes StarNet easier to find your way around: SETTINGS, ABOUT YOU, the FIELD MANUAL and the dossier are now short lists of cards, and SETTINGS › USAGE shows a calendar of what your agents used. A new COMMS session opens on your active quest, agents can draw pictures in their replies, and your phone can send and see pictures. It also fixes save and loading problems you reported. Before you update Codex now reasons at medium by default. If you never picked a reasoning level for an agent on a ChatGPT sign-in, it
- **Historial reciente de releases:**
  - `v0.16.0` (2026-12-09) — https://github.com/androoAGI/starnet/releases/tag/v0.16.0
  - `v0.15.5` (2026-11-30) — https://github.com/androoAGI/starnet/releases/tag/v0.15.5
  - `v0.15.4` (2026-11-20) — https://github.com/androoAGI/starnet/releases/tag/v0.15.4
  - `v0.15.3` (2026-11-19) — https://github.com/androoAGI/starnet/releases/tag/v0.15.3
  - `v0.15.2` (2026-11-18) — https://github.com/androoAGI/starnet/releases/tag/v0.15.2
  - `v0.15.0` (2026-11-07) — https://github.com/androoAGI/starnet/releases/tag/v0.15.0
  - `v0.14.2` (2026-10-31) — https://github.com/androoAGI/starnet/releases/tag/v0.14.2
  - `v0.14.1` (2026-10-26) — https://github.com/androoAGI/starnet/releases/tag/v0.14.1
  - `v0.14.0` (2026-10-25) — https://github.com/androoAGI/starnet/releases/tag/v0.14.0
  - `v0.13.5` (2026-10-16) — https://github.com/androoAGI/starnet/releases/tag/v0.13.5

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/androoAGI/starnet) · consultado 2026-12-10
- [Web oficial](https://github.com/androoAGI/starnet-releases/releases/latest) · consultado 2026-12-10
- [README](https://github.com/androoAGI/starnet#readme) · consultado 2026-12-10
- [Releases](https://github.com/androoAGI/starnet/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/androoagi-starnet) · consultado 2026-12-10

---

### #22 · rowboatlabs/rowboat (Tier A · 77.30/100 · ADN 58/100)

#### Metadatos clave

- **Slug:** `rowboatlabs-rowboat`
- **Ranking:** #22 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** rowboatlabs
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/rowboatlabs/rowboat
- **Web oficial:** https://www.rowboatlabs.com
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/rowboatlabs-rowboat
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web · iOS
- **Canales:** Chat · Email · Reuniones · Web
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 18,362 estrellas · 1,848 forks · 259 issues abiertos · creado `2025-01-13` · último push `2026-12-10T16:58:14Z`
- **Topics GitHub:** agents, agents-sdk, ai, ai-agents, ai-agents-automation, chatgpt, claude-code, claude-cowork, generative-ai, llm, multiagent, opeani, open-source, orchestration, productivity
- **Revisión editorial:** fecha `2026-12-10` · confianza **75/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Tu equipo de AI coworkers con memoria.
- **Resumen:** Asistente open source que organiza equipos de AI coworkers en Spaces: agentes hosted o locales con rol y personalidad, tableros compartidos, aprobaciones y acceso web/móvil, sobre una memoria en grafo y correo integrado.
- **Frente a Grok Bot:** Ya compite como equipo de AI coworkers con roles, aprobaciones y Spaces, pero sigue por debajo de Grok Bot en computadora propia persistente y trabajo desatendido.
- **Nota de verificación:** Revisión de release v1.0.9 (2026-11-11): Spaces con AI teammates, roles y personalidades, agentes hosted Hermes/Claude Code/Codex, Composio, superagentes que delegan, aprobaciones y acceso web/móvil. Se marcan Identidad, Coordinación y Aprobaciones. Computadora sigue en falso: no se documenta un entorno persistente propio.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 82 | 15% | 12.30 |
| **Autonomía** | `autonomia` | 74 | 15% | 11.10 |
| **Computadora** | `computadora` | 60 | 15% | 9.00 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 78 | 10% | 7.80 |
| **Equipo** | `equipo` | 86 | 10% | 8.60 |
| **Confianza** | `confianza` | 78 | 10% | 7.80 |
| **Producto** | `producto` | 78 | 15% | 11.70 |
| **Grok Score Total** | `total` | **77.30** | **100%** | **Tier A** (+2.70 puntos para Tier S) |

#### ADN Grok Bot (58/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Give them roles and personalities, add them to a shared space, and let them work alongside you and each other.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9
- ❌ **Computadora propia** (`computadora`, peso 18):
  - “It indexes your work into a living knowledge graph and uses that to get work done: email client, notes, browser, code mode, meeting note taker, and workspaces for different projects.” — https://github.com/rowboatlabs/rowboat#readme
  - “--- ## The Rowboat desktop app The desktop app is a personal AI assistant that runs on your machine and joins your spaces as you.” — https://www.rowboatlabs.com
  - “They can connect to tools, search the web, use the browser and write code using Claude Code or Codex.” — https://github.com/rowboatlabs/rowboat#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Rowboat maintains **long-lived knowledge** instead: - context accumulates over time - relationships are explicit and inspectable - notes are editable by you, not hidden inside a model - everything lives on your machine as plain Markdown The result is memory that compounds, rather than retrieval that starts cold every time.” — https://www.rowboatlabs.com
  - “It indexes your work into a living knowledge graph and uses that to get work done: email client, notes, browser, code mode, meeting note taker, and workspaces for different projects.” — https://github.com/rowboatlabs/rowboat#readme
  - “Type `@rowboat` in a space and your Rowboat works with your context on your machine, then brings the result back to the room as you.” — https://github.com/rowboatlabs/rowboat#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “</td> <td width="60%"> <img width="1512" height="948" alt="Email screenshot" src="assets/readme-dark/email.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Background agents</h3> You can set up background agents that run on events like new email or on schedule like every day at 8am.” — https://www.rowboatlabs.com
  - “That means you can plug in (for example) search, databases, CRMs, support tools, and automations - or your own internal tools.” — https://github.com/rowboatlabs/rowboat#readme
  - “</td> <td width="60%"> <img width="1512" height="951" alt="Background agents screenshot" src="assets/readme-dark/background-agents.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Built-in Browser</h3> Rowboat includes a browser that lets you and assistant collaborate on web tasks.” — https://www.rowboatlabs.com
  - “Agents that run the space: every space gets its own agent. Spaces gain tasks, an org chart with teams, autonomous mode, and a calendar. Super agents can set up new agents end to end in chat. Connections: connect an app to a space and get its updates there.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4
- ❌ **Apps reales** (`apps`, peso 14):
  - “</td> <td width="60%"> <img width="1512" height="949" alt="Apps screenshot" src="assets/readme-dark/apps.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Integrations</h3> Includes one-click integrations to most popular products.” — https://www.rowboatlabs.com
  - “</td> <td width="60%"> <img width="1512" height="949" alt="Code mode screenshot" src="assets/readme-dark/code-mode.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Apps</h3> You can build your own work surfaces inside Rowboat — they get access to all the tools and integrations, and you can share them with other people.” — https://www.rowboatlabs.com
  - “It is open source, in this repo at [`apps/harbor`](apps/harbor), and it is what Rowboat's hosted servers run.” — https://github.com/rowboatlabs/rowboat#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Managed agents gain Composio integrations for connected services, and super agents can create other agents to delegate work to, with permission prompts on by default.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Choose who can ask each agent for help, follow its progress, and handle approvals in the conversation.” — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “</td> <td width="60%"> <img width="1512" height="948" alt="Email screenshot" src="assets/readme-dark/email.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Background agents</h3> You can set up background agents that run on events like new email or on schedule like every day at 8am.” — https://www.rowboatlabs.com
  - “</td> <td width="60%"> <img width="1512" height="951" alt="Background agents screenshot" src="assets/readme-dark/background-agents.png" /> </td> </tr> <tr> <td width="40%" valign="middle"> <h3>Built-in Browser</h3> Rowboat includes a browser that lets you and assistant collaborate on web tasks.” — https://www.rowboatlabs.com

#### Fortalezas

- Equipos de AI coworkers en Spaces: agentes hosted o locales con rol, personalidad y espacio compartido
- Aprobaciones dentro de la conversación y superagentes que crean y delegan en otros agentes
- Memoria en grafo, correo, reuniones y archivos compartidos, con acceso web y móvil

#### Carencias y Riesgos

- No documenta una computadora propia persistente: orquesta agentes hosted o locales, no un escritorio completo
- Las rutinas programadas y el trabajo desatendido siguen sin evidencia clara
- El stack TypeScript y la coordinación de varios agentes pueden encarecer cada tarea

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.1.4](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4) · **Fecha:** 2026-12-08 (hace 2 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v1.1.0–v1.1.4 (5 releases): regreso de organizaciones, Spaces operados por agentes con tareas, organigrama de equipos, modo autónomo, calendario y conexiones de apps con eventos en vivo.
- **Impacto en la ficha:** Sube a 77.30 A (+3.70) y ADN 58 (+16): activa Rutinas (60→78), Autonomía 68→74, Equipo 82→86, Capacidad 80→82 y Producto 76→78.
- **Extracto de notas de release:** What's new 🤖 Agents that run the space: every space gets its own agent. Spaces gain tasks, an org chart with teams, autonomous mode, and a calendar. Super agents can set up new agents end to end in chat. 🔌 Connections: connect an app to a space and get its updates there. 🎨 A refreshed look: one theme and one component kit across the app, with a new canvas and sheet in Spaces, flat threads, inline thread cards with Reply, and keyboard-friendly dialogs and pickers. ⚡ Faster Spaces: live events update the feed in place instead of refetching it.
- **Historial reciente de releases:**
  - `v1.1.4` (2026-12-08) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.4
  - `v1.1.3` (2026-12-08) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.3
  - `v1.1.2` (2026-12-03) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.2
  - `v1.1.1` (2026-12-02) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1
  - `v1.1.0` (2026-11-24) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.0
  - `v1.0.9` (2026-11-11) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9
  - `v1.0.8` (2026-11-11) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.8
  - `v1.0.7` (2026-11-03) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.7
  - `v1.0.6` (2026-11-03) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.6
  - `v1.0.5` (2026-09-30) — https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.5

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/rowboatlabs/rowboat) · consultado 2026-12-10
- [Web oficial](https://www.rowboatlabs.com) · consultado 2026-12-10
- [README](https://github.com/rowboatlabs/rowboat#readme) · consultado 2026-12-10
- [Releases](https://github.com/rowboatlabs/rowboat/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/rowboatlabs-rowboat) · consultado 2026-12-10

---

### #23 · opencrabs/opencrabs (Tier A · 77.05/100 · ADN 76/100)

#### Metadatos clave

- **Slug:** `opencrabs-opencrabs`
- **Ranking:** #23 de 33
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** opencrabs
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/opencrabs/opencrabs
- **Web oficial:** https://opencrabs.com
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/opencrabs-opencrabs
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Linux · Windows
- **Canales:** Chat · CLI
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,042 estrellas · 112 forks · 35 issues abiertos · creado `2026-02-14` · último push `2026-12-10T23:53:45Z`
- **Topics GitHub:** agent-orchestration, agentic-ai, agentic-framework, autonomous-agents, harness, harness-framework, open-source, opencrabs, orchestration-framework, recursive-self-improvement, rsi, self-healing, self-learning
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Un agente autónomo en un solo binario.
- **Resumen:** Agente autónomo de autoalojamiento escrito en Rust que, en un único binario con TUI, CLI y daemon, construye apps y backends, gestiona archivos, investiga y programa tareas, y se conecta a canales de chat como Discord o Telegram. Está pensado para usuarios técnicos que quieren un agente personal persistente sin telemetría ni dependencia de un proveedor.
- **Frente a Grok Bot:** Está por debajo de los referentes tipo Grok Bot (sin computadora persistente en la nube ni operación de apps reales) y de harnesses maduros como deepseek-harness, pero supera a los frameworks ligeros en producto terminado: es un agente autónomo self-hosted prometedor y aún pre-1.0.
- **Nota de verificación:** Revisión previa + README: identidad, runtime persistente, rutinas y trabajo desatendido en Rust. Sin evidencia de apps GUI, memoria acumulada ni coordinación de equipo.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 78 | 15% | 11.70 |
| **Autonomía** | `autonomia` | 77 | 15% | 11.55 |
| **Computadora** | `computadora` | 80 | 15% | 12.00 |
| **Memoria** | `memoria` | 60 | 10% | 6.00 |
| **Rutinas** | `rutinas` | 90 | 10% | 9.00 |
| **Equipo** | `equipo` | 82 | 10% | 8.20 |
| **Confianza** | `confianza` | 84 | 10% | 8.40 |
| **Producto** | `producto` | 68 | 15% | 10.20 |
| **Grok Score Total** | `total` | **77.05** | **100%** | **Tier A** (+2.95 puntos para Tier S) |

#### ADN Grok Bot (76/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Instead of a hardcoded system prompt, the agent assembles its personality, knowledge, and behavior from workspace files that can be edited between turns.” — https://github.com/opencrabs/opencrabs#readme
  - “After migrating, customize the new profile's `SOUL.md`, `USER.md`, and `config.toml` to give it a different personality and provider setup.” — https://github.com/opencrabs/opencrabs#readme
  - “If it has config files and brain/personality files, OpenCrabs can figure out the mapping.” — https://github.com/opencrabs/opencrabs#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “- **TUI** — to have the terminal UI open automatically on login, that's a terminal / desktop autostart, *not* the service installer: - **Linux desktop:** drop a `.desktop` file in `~/.config/autostart/` with `Exec=x-terminal-emulator -e opencrabs`.” — https://opencrabs.com
  - “The Linux archive carries `opencrabs.desktop` and `opencrabs.png` for the same reason, so your application menu has an entry with the real icon instead of a nameless terminal.” — https://github.com/opencrabs/opencrabs#readme
  - “Your terminal app needs filesystem access or the OS will block operations.” — https://github.com/opencrabs/opencrabs#readme
- ❌ **Memoria** (`memoria`, peso 10):
  - “Each session remembers its provider + model and restores it on switch | | **Fallback Providers** | Configure a chain of fallback providers — if the primary fails, each fallback is tried in sequence automatically.” — https://opencrabs.com
  - “**Per-session provider:** Each session remembers which provider and model it was using.” — https://github.com/opencrabs/opencrabs#readme
  - “This way OpenCrabs starts on boot, shuts down cleanly with the system, channels stay connected, and cron jobs keep ticking without you having to remember to start or stop it.” — https://github.com/opencrabs/opencrabs#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Use only when you genuinely cannot proceed without picking from a short list | | `cron_manage` | Schedule recurring jobs — create, list, enable/disable, delete.” — https://opencrabs.com
  - “### Cron Jobs — Scheduled Isolated Sessions Cron jobs run as isolated sessions in the background.” — https://opencrabs.com
  - “RSI scheduled as a cron job runs on the provider/model stored in the cron row itself (the `cron_manage` provider/model overrides), and `self_improvement_provider`/`self_improvement_model` are dormant there: changing them has no effect on cron-driven cycles.” — https://github.com/opencrabs/opencrabs#readme
- ❌ **Apps reales** (`apps`, peso 14):
  - “#### Bot owner and owner-only commands Every channel has a `bot_owner` field (`[channels.telegram]`, `[channels.discord]`, `[channels.slack]`, `[channels.whatsapp]`, `[channels.trello]`).” — https://opencrabs.com
  - “**Deny-by-default access model (all channels):** if neither `allowed_users` (nor `allowed_phones`/`allowed_roles`) nor `bot_owner` is configured, the bot refuses all interactions — unconfigured installs are locked down by default on Telegram, Discord, Slack, and WhatsApp alike.” — https://github.com/opencrabs/opencrabs#readme
  - “Works in the TUI **and** every connected channel (Telegram, Discord, Slack, WhatsApp).” — https://github.com/opencrabs/opencrabs#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Includes multi-agent debate (Bee Colony) with confidence-weighted consensus.” — https://github.com/opencrabs/opencrabs#readme
  - “#### Multi-Agent Orchestration OpenCrabs supports spawning specialized sub-agents that run autonomously in isolated sessions.” — https://opencrabs.com
  - “Auto-detects VPS environments and disables local embeddings | | **Dynamic Brain System** | System brain assembled from workspace MD files (SOUL, USER, AGENTS, TOOLS, MEMORY) — all editable live between turns | | **Multi-Agent Orchestration** | Spawn typed child agents (General, Explore, Plan, Code, Research) for parallel task execution.” — https://opencrabs.com
  - “This release wires crabs to crabs end to end: the desktop app switches between the local crab and a paired one, streams a session's live events over WebSocket and SSE, writes sessions remotely behind a2a:manage” — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.2
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Already unattended under the default `approval_policy`; `--auto-approve` / `--yolo` only when the policy is `ask`.” — https://github.com/opencrabs/opencrabs#readme
  - “| | **Owner-gated approvals** | Tool-approval and YOLO buttons re-check that the tapper is the owner on every channel, so a group member cannot approve a pending tool or flip the instance to unattended mode.” — https://opencrabs.com
  - “max_concurrent = 4 # tools per turn that may run in parallel (auto-approved batches only; 1 = fully sequential) plan_require_approval = true # true (default): a plan stays Editing until a human approves it (plan-card # button, /execute, reaction consent) or the agent approves under a # user-granted in-session autonomy.” — https://opencrabs.com
  - “and answers remote tool approvals on a card above the composer.” — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.2
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “A background instance holding the profile is shut down on start, exactly as the terminal already preempts the daemon, and the transcript names the process it took over.” — https://github.com/opencrabs/opencrabs#readme
  - “Two tiers: - **65% — soft trigger:** spawns a background LLM compaction that summarizes history back down to ~65% of the budget.” — https://opencrabs.com
  - “Every widget resolves its colours through the theme engine, with no raw ANSI remaining (a suite-level guard fails on any new raw site), and themes can declare an optional canvas background (#1634).” — https://github.com/opencrabs/opencrabs#readme

#### Fortalezas

- Binario único en Rust con TUI, CLI y daemon: despliegue ligero, sin Electron ni capas pesadas, y telemetría cero
- Cobertura funcional amplia para autoalojamiento: shell, edición de archivos, desarrollo de apps, research profundo, planificador y canales de mensajería en un solo producto
- Daemon persistente con tareas programadas y lazo de 'self-healing' declarado, lo que da continuidad entre sesiones en tu propia máquina
- Ritmo de desarrollo muy alto y sano para su edad: 17 releases en 90 días, CI, Docker y licencia MIT con comunidad pequeña pero activa
- Posición honesta y diferenciada en 2026: agente open source, community-funded, para quien no quiere entregar su entorno a un SaaS

#### Carencias y Riesgos

- Las promesas de 'self-improving', 'recursive self-improvement' y 'self-healing' no se sostienen con evidencia en el expediente y suenan a marketing
- No tiene la pieza clave del listón: computadora persistente en la nube ni computer-use que inicie sesión en tus apps reales; opera sobre el entorno local donde lo despliegues
- Proyecto joven y de un solo autor: v0.5.x pre-1.0, 90 issues abiertos para 1,042 estrellas y sin ecosistema de plugins ni integraciones verificadas
- No consta un sistema de aprobaciones antes de acciones irreversibles ni sandbox fuerte, justo lo que exige un agente 'fully autonomous' en producción
- Etiquetado ambiguo (harness, orchestration-framework, agentic-framework) que confunde su propuesta frente a frameworks reales y complica la comparación

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.6.2](https://github.com/opencrabs/opencrabs/releases/tag/v0.6.2) · **Fecha:** 2026-12-07 (hace 3 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.6.1 y v0.6.2 (1.029 commits): comunicación crab-a-crab end-to-end (a2a:manage, WebSocket/SSE), tarjetas de aprobación remota de herramientas, mensajes de voz end-to-end con Kokoro-82M local, tareas en segundo plano detenibles y parches RustSec.
- **Impacto en la ficha:** Salta a 77.05 A (+8.75) y ADN 76 (+22): activa Coordinación (Equipo 55→82) y Aprobaciones (Confianza 55→84); suben Producto 59→68, Capacidad 72→78, Autonomía 74→77 y Computadora 77→80.
- **Extracto de notas de release:** 226 commits since v0.6.1, 6 contributors. 219 files changed, +22,937 / -3,028 lines. This release wires crabs to crabs end to end: the desktop app switches between the local crab and a paired one, streams a session's live events over WebSocket and SSE, writes sessions remotely behind a2a:manage , and answers remote tool approvals on a card above the composer. Custom providers join the GUI models picker, the composer footer grows clickable chips, documents paint mermaid diagrams, and Kokoro-82M finishes the local voice wizard. Linux desktop installs get native decorations and maximized geometry back, installers refuse partial archives, and two RustSec advisories are bumped away. The macOS desktop bundle declares its microphone use so recording gets a permission prompt instead of a silent stream, all-zero takes are refused instead of transcribed into hallucinations, cancelled takes leave a
- **Historial reciente de releases:**
  - `v0.6.2` (2026-12-07) — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.2
  - `v0.6.1` (2026-11-28) — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.1
  - `v0.6.0` (2026-11-15) — https://github.com/opencrabs/opencrabs/releases/tag/v0.6.0
  - `v0.5.15` (2026-10-27) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.15
  - `v0.5.14` (2026-10-25) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.14
  - `v0.5.13` (2026-10-24) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.13
  - `v0.5.12` (2026-10-21) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.12
  - `v0.5.11` (2026-10-16) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.11
  - `v0.5.10` (2026-10-16) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.10
  - `v0.5.5` (2026-10-16) — https://github.com/opencrabs/opencrabs/releases/tag/v0.5.5

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/opencrabs/opencrabs) · consultado 2026-12-10
- [Web oficial](https://opencrabs.com) · consultado 2026-12-10
- [README](https://github.com/opencrabs/opencrabs#readme) · consultado 2026-12-10
- [Releases](https://github.com/opencrabs/opencrabs/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/opencrabs-opencrabs) · consultado 2026-12-10

---

### #24 · Fei-Craft/DS-Bot (Tier A · 74.85/100 · ADN 74/100)

#### Metadatos clave

- **Slug:** `fei2411-ds-bot`
- **Ranking:** #24 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** bots 2026
- **Maker:** Fei-Craft
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/Fei-Craft/DS-Bot
- **Web oficial:** https://github.com/Fei-Craft/DS-Bot
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/fei2411-ds-bot
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Released (`released`)
- **Plataformas:** macOS · Windows · Linux · Web · Android
- **Canales:** Chat · Telegram · Discord · Slack · WeChat · Feishu · DingTalk
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 10,242 estrellas · 1,037 forks · 470 issues abiertos · creado `2026-10-07` · último push `2026-12-10T22:54:24Z`
- **Topics GitHub:** bot, deepseek-harness, dsh-plugin, multi-agent
- **Revisión editorial:** fecha `2026-12-10` · confianza **58/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Bots de larga vida sobre DeepSeek Harness.
- **Resumen:** App de escritorio y Android open source sobre DeepSeek Harness (Fei-Craft/DS-Bot) para crear bots y chats grupales con memoria, navegador aislado por bot, computer use, tareas asíncronas en segundo plano, 25+ CLIs locales (incluido Antigravity), aprobaciones e integración IM.
- **Frente a Grok Bot:** Es más un front-end de bots sobre DSH que un agente tipo Grok Bot; su orquestación multi-bot es la única ventaja frente a los clientes DSH al uso.
- **Nota de verificación:** Revisión v0.3.8–v0.3.10 y README actual (Fei-Craft/DS-Bot): memoria por bot/grupo, navegador aislado, computer use, tarjetas de aprobación en IM, tareas asíncronas y 25+ CLIs locales + APK Android. Rutinas y Desatendido siguen en falso (requiere el PC despierto y sin cron documentado).

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 76 | 15% | 11.40 |
| **Autonomía** | `autonomia` | 70 | 15% | 10.50 |
| **Computadora** | `computadora` | 79 | 15% | 11.85 |
| **Memoria** | `memoria` | 86 | 10% | 8.60 |
| **Rutinas** | `rutinas` | 55 | 10% | 5.50 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 78 | 10% | 7.80 |
| **Producto** | `producto` | 68 | 15% | 10.20 |
| **Grok Score Total** | `total` | **74.85** | **100%** | **Tier A** (+5.15 puntos para Tier S) |

#### ADN Grok Bot (74/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Each bot can have its own working folder and permission preset — just tell the bot when you want to switch folders.” — https://github.com/Fei2411/DS-Bot#readme
  - “### Browser Each bot has its own isolated browser with separate sign-ins, and can import cookies from a file or from your local browsers.” — https://github.com/Fei2411/DS-Bot#readme
  - “You can set a level (view only, background, or foreground) and allowed apps for each bot, with a top bar showing when a bot is working so you can pause or take over at any time; apps like system settings and password managers are never given to a bot.” — https://github.com/Fei2411/DS-Bot#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “The browser feature is available in the desktop app and DSH Desktop only (not in DSH Web), and only the desktop app keeps browser sign-ins after you quit and supports cookie import.” — https://github.com/Fei2411/DS-Bot#readme
  - “![Usage page](docs/images/usage.png) ## Data All data stays on your own computer: in the folder you chose on first start in the desktop app (`~/.ds-bot` by default), or in `bot/` and `sessions/` in the DSH home folder (`~/.dsh` by default) for the plugin.” — https://github.com/Fei2411/DS-Bot#readme
  - “- **DSH Desktop**: In the sidebar, select **Plugins** → **Add plugin**, enter `ds-bot` (in mainland China, set **Registry** to **Mainland China mirror**), then select **Install** and **Enable now**.” — https://github.com/Fei2411/DS-Bot#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “A bot remembers what you like and uses it in later work.” — https://github.com/Fei2411/DS-Bot#readme
  - “DS Bot learned from their designs and does not contain their code: - [AgentMemoryRepo](https://github.com/AgentMemoryRepo/agentmemoryrepo): the Markdown format of Bot memory.” — https://github.com/Fei2411/DS-Bot#readme
  - “You don't need to worry about the context behind it.” — https://github.com/Fei2411/DS-Bot#readme
  - “Bots also have memory. A bot remembers what you like and uses it in later work... A group chat has its own memory and working folder.” — https://github.com/Fei-Craft/DS-Bot#readme
- ❌ **Rutinas** (`rutinas`, peso 16):
  - “While a bot is working, you can send a message to steer it right away, or type `/side` to ask a side question without interrupting its task; it can also draw charts, tables and forms in its replies, or run scheduled tasks.” — https://github.com/Fei2411/DS-Bot#readme
  - “You can set a level (view only, background, or foreground) and allowed apps for each bot, with a top bar showing when a bot is working so you can pause or take over at any time; apps like system settings and password managers are never given to a bot.” — https://github.com/Fei2411/DS-Bot#readme
  - “On Windows, Chrome and Electron apps often ignore background input and need "foreground", and apps running as administrator cannot be controlled; macOS requires 14 or later with Accessibility and Screen Recording permissions; Linux supports X11, with limited Wayland support.” — https://github.com/Fei2411/DS-Bot#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “### IM In Settings → IM, you can link a bot or group chat to WeChat, Feishu, DingTalk, WeCom, QQ, Telegram, Discord or Slack.” — https://github.com/Fei2411/DS-Bot#readme
  - “### Connectors and capabilities In Settings → Connectors, you can sign in to GitHub, Gmail, QQ Mail, 163 and other mailboxes, and remote MCP servers, or import existing configs from Claude Desktop, Cursor and VS Code.” — https://github.com/Fei2411/DS-Bot#readme
  - “### Computer use Turn on Settings → Computer use to let bots operate apps on your computer as far as you allow.” — https://github.com/Fei2411/DS-Bot#readme
  - “Each bot has its own isolated browser with separate sign-ins... Turn on Settings → Computer use to let bots operate apps on your computer as far as you allow.” — https://github.com/Fei-Craft/DS-Bot#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Pick Local agent when creating a bot (or switch in the bot's settings), and it will use the CLI's own sign-in, plan and models while working like any other bot in private chats, group chats, handoffs and memory.” — https://github.com/Fei2411/DS-Bot#readme
  - “- [Hermes Agent](https://github.com/NousResearch/hermes-agent) and [Hermes Bot Mode](https://github.com/NousResearch/Hermes-Bot-Mode): one session per member per group chat, and handoffs that carry the earlier user messages.” — https://github.com/Fei2411/DS-Bot#readme
  - “- [OpenCode](https://github.com/sst/opencode), [goose](https://github.com/block/goose), [pi](https://github.com/badlogic/pi-mono) and [Gemini CLI](https://github.com/google-gemini/gemini-cli): when to condense a long chat, and what a handoff note holds.” — https://github.com/Fei2411/DS-Bot#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Once paired, you can talk to your bots, @ them in groups, and answer question and approval cards directly from your chat app without a public IP or open port on your computer.” — https://github.com/Fei2411/DS-Bot#readme
  - “Each bot can have its own working folder and permission preset — just tell the bot when you want to switch folders.” — https://github.com/Fei2411/DS-Bot#readme
  - “Other bots cannot read its folder, memory or chat history, and sending messages to other bots or writing files outside its folder requires your approval.” — https://github.com/Fei2411/DS-Bot#readme
  - “Once paired, you can talk to your bots, @ them in groups, and answer question and approval cards directly... local commands added by a bot need your approval before they run.” — https://github.com/Fei-Craft/DS-Bot#readme
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “You can set a level (view only, background, or foreground) and allowed apps for each bot, with a top bar showing when a bot is working so you can pause or take over at any time; apps like system settings and password managers are never given to a bot.” — https://github.com/Fei2411/DS-Bot#readme
  - “On Windows, Chrome and Electron apps often ignore background input and need "foreground", and apps running as administrator cannot be controlled; macOS requires 14 or later with Accessibility and Screen Recording permissions; Linux supports X11, with limited Wayland support.” — https://github.com/Fei2411/DS-Bot#readme

#### Fortalezas

- Patrón diferencial: bots persistentes que se hablan entre sí y forman grupos, no un único chat
- Instalación sencilla en Windows sin Node ni DSH previo, con comunidad china muy activa
- Tracción rápida: más de 10,242 estrellas en menos de un mes

#### Carencias y Riesgos

- Sin rutinas cron programadas ni ejecución desatendida 24/7 sin el PC encendido
- Depende de DeepSeek Harness y de los límites de las cuentas/CLIs locales
- Proyecto aún joven (v0.3.10) en evolución rápida e instaladores sin firma comercial

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.4.10-alpha.4](https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.10-alpha.4) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.4.0–v0.4.9 (+alphas 0.4.10): selector unificado de modelos y CLI locales con chequeo de cuotas, acceso remoto vía Tailscale/SSH/relay, archivo estructurado de historial (read_own_chat), múltiples carpetas de proyecto por bot/grupo y acciones rápidas en bandeja del sistema.
- **Impacto en la ficha:** Sube a 74.85 A (+2.45): Capacidad 72→76, Autonomía 66→70, Producto 64→68, Computadora 76→79 y Memoria 84→86.
- **Extracto de notas de release:** Download / 下载 System / 系统 Download / 下载 Size / 大小 Windows 10/11 (64-bit / 64 位) Double-click to install / 双击安装 DS-Bot-0.4.10-alpha.4-win-x64.exe 348 MB macOS, Apple chip / Apple 芯片 DS-Bot-0.4.10-alpha.4-mac-arm64.zip 444 MB macOS, Intel DS-Bot-0.4.10-alpha.4-mac-x64.zip 460 MB Linux, AppImage DS-Bot-0.4.10-alpha.4-linux-x86_64.AppImage 406 MB Linux, deb (Debian, Ubuntu) DS-Bot-0.4.10-alpha.4-linux-amd64.deb 315 MB Android (phone app / 手机 App) DS-Bot-0.4.10-alpha.4-android.apk 59 MB The .blockmap , latest*.yml and ds-bot-*.tgz files and the source code archives are for updates and the plugin: you do not need to download them. .blockmap 、 latest*.yml 、 ds-bot-*.tgz 和源代码是给自动更新和插件用的，不用下载。 To check a download, compare its SHA-256 with SHA256SUMS.txt . / 下载后可以用 SHA256SUMS.txt 核对 SHA-256。 Alpha pre-release built from dev @ 6eb1a663 . Enable Alpha in Settings → About → Update channel to receive
- **Historial reciente de releases:**
  - `v0.4.10-alpha.4` (2026-12-10) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.10-alpha.4
  - `v0.4.10-alpha.3` (2026-12-10) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.10-alpha.3
  - `v0.4.10-alpha.2` (2026-12-10) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.10-alpha.2
  - `v0.4.10-alpha.1` (2026-12-09) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.10-alpha.1
  - `v0.4.9` (2026-12-09) — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.9
  - `v0.4.8` (2026-12-08) — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.8
  - `nightly` (2026-12-07) _(pre-release)_ — https://github.com/Fei-Craft/DS-Bot/releases/tag/nightly
  - `v0.4.7` (2026-12-05) — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.7
  - `v0.4.6` (2026-12-05) — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.6
  - `v0.4.5` (2026-12-01) — https://github.com/Fei-Craft/DS-Bot/releases/tag/v0.4.5

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/Fei-Craft/DS-Bot) · consultado 2026-12-10
- [README](https://github.com/Fei-Craft/DS-Bot#readme) · consultado 2026-12-10
- [Releases](https://github.com/Fei-Craft/DS-Bot/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/fei2411-ds-bot) · consultado 2026-12-10

---

### #25 · nano-muse/nanoMuse (Tier A · 74.65/100 · ADN 72/100)

#### Metadatos clave

- **Slug:** `nano-muse-nanomuse`
- **Ranking:** #25 de 33
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** nano-muse
- **Lenguaje principal:** Kotlin
- **Repositorio GitHub:** https://github.com/nano-muse/nanoMuse
- **Web oficial:** https://nanomuse.cn/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/nano-muse-nanomuse
- **Licencia:** `GPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · macOS · Windows · Linux · iOS · Android
- **Canales:** Chat · Voz · Móvil
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 4,394 estrellas · 552 forks · 201 issues abiertos · creado `2026-09-23` · último push `2026-12-10T16:53:00Z`
- **Topics GitHub:** agent-skills, ai-agent, android, computer-use, cross-device, desktop-app, gui-agent, ios, linux, llm, mcp, meta-muse, mobile-agent, muse, nanomuse, openminis, openmuse, personal-agent
- **Revisión editorial:** fecha `2026-12-10` · confianza **66/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Tu agente, en todos tus dispositivos.
- **Resumen:** Agente personal open source con nombre e identidad propia que vive en Android, iOS/iPadOS, Windows, macOS, Linux y el navegador; recuerda, trabaja en segundo plano y pide aprobación antes de lo irreversible. Para usuarios que quieren un asistente personal que actúe en todos sus dispositivos.
- **Frente a Grok Bot:** Conceptualmente es el que más se parece a Grok Bot del lote, pero su madurez y ecosistema están a años luz del referente.
- **Nota de verificación:** Revisión previa + README: identidad, memoria y computer-use con aprobaciones en móvil, escritorio y web. Sin coordinación de varios bots.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 80 | 15% | 12.00 |
| **Autonomía** | `autonomia` | 80 | 15% | 12.00 |
| **Computadora** | `computadora` | 85 | 15% | 12.75 |
| **Memoria** | `memoria` | 92 | 10% | 9.20 |
| **Rutinas** | `rutinas` | 55 | 10% | 5.50 |
| **Equipo** | `equipo` | 55 | 10% | 5.50 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 58 | 15% | 8.70 |
| **Grok Score Total** | `total` | **74.65** | **100%** | **Tier A** (+5.35 puntos para Tier S) |

#### ADN Grok Bot (72/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “> [!NOTE] > **nanoMuse keeps evolving** > > A personal agent should not live only in someone else's cloud, so nanoMuse is the open-source, low-cost alternative: on your own devices, with a model you choose and a relay you can host yourself.” — https://nanomuse.cn/
  - “We want to build it with developers and users everywhere, so that each person truly owns a personal agent.” — https://github.com/nano-muse/nanoMuse#readme
  - “- `2026-10-07` 📄 Our paper is available on [arXiv](https://arxiv.org/abs/2610.08699): *nanoMuse: An Open-Source Personal Agent for Every Device You Own*, by Guangyi Liu, Yong Liu and Jiangning Zhang (Zhejiang University); the citation is at the end of this page.” — https://github.com/nano-muse/nanoMuse#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “A provider without picture or video models leaves those two off, and the app says so.</td> </tr> </table> ## How it works Each device runs its own agent: the phone inside the APK (Alpine Linux under proot, a shell, a browser, MCP), the computer inside nanoMuse Desktop (DeepSeek Harness with the Python runtime for the hands).” — https://nanomuse.cn/
  - “- `2026-10-09` 🚀 Version [1.0.0 Keel](https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.0) is out, for the phone, the desktop and the browser; it installs over the version before and keeps your data, and its release notes list every change.” — https://github.com/nano-muse/nanoMuse#readme
  - “nanoMuse 是同一个智能体，在你的 Android 手机、iPhone 和 iPad、Mac、Windows、Linux 和网页上。几台设备共用一个账号，看到同样的对话：在手机上说一句，它在你的电脑上执行，要确认的事回到你手里的这台设备上。 It does things instead of answering questions: a shell, a browser, MCP servers and skills, and with Hands on, the apps on your phone and the windows on your computer through their screens.” — https://nanomuse.cn/
- ✅ **Memoria** (`memoria`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Rutinas** (`rutinas`, peso 16):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Apps reales** (`apps`, peso 14):
  - “nanoMuse 是同一个智能体，在你的 Android 手机、iPhone 和 iPad、Mac、Windows、Linux 和网页上。几台设备共用一个账号，看到同样的对话：在手机上说一句，它在你的电脑上执行，要确认的事回到你手里的这台设备上。 It does things instead of answering questions: a shell, a browser, MCP servers and skills, and with Hands on, the apps on your phone and the windows on your computer through their screens.” — https://nanomuse.cn/
  - “[Issues](https://github.com/nano-muse/nanoMuse/issues) · [Discussions](https://github.com/nano-muse/nanoMuse/discussions) · [Discord](https://discord.gg/bkTySmm28X).” — https://github.com/nano-muse/nanoMuse#readme
  - “It is a demo; the apps for your phone and your computer are under Download .” — https://nanomuse.cn/
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “The devices share one account and show the same conversations: say it on the phone, it runs on your PC, and the approval comes back to the device in your hand.” — https://nanomuse.cn/
- ✅ **Desatendido** (`desatendido`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.

#### Fortalezas

- Cobertura multi-dispositivo real (móvil, escritorio y navegador) con memoria y computer-use
- Modelo de aprobación antes de acciones irreversibles y continuidad con la app cerrada
- Enfoque de agente personal con identidad propia, alineado con el estándar de 2026

#### Carencias y Riesgos

- Seis semanas de vida: sin historial, tests públicos ni casos de producción
- Ecosistema incipiente (4,394 estrellas) y equipo pequeño
- La fiabilidad del control de GUI en móviles y escritorios es la pieza más frágil y no hay benchmarks

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.0.11](https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.11) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v1.0.10 y v1.0.11 'Lantern': sincronización multidispositivo de SOUL.md/USER.md/MEMORY.md/IDENTITY.md/AGENTS.md, sincronización cifrada de proveedores BYOK y niveles locales de seguridad configurables (Cautious/Balanced/Unattended) en Android, iOS y escritorio.
- **Impacto en la ficha:** Sube a 74.65 A (+1.25): Producto 51→58 y Memoria 90→92.
- **Extracto de notas de release:** nanoMuse 1.0.11 · Lantern 🐉 nanoMuse 1.0.11 “Lantern” brings your agent's personality, memory, own-key providers and chat media into sync across every device, while making everyday tasks calmer and harder to interrupt. Across Android, iPhone, desktop and the runtime, SOUL.md , USER.md , MEMORY.md ( GLOBAL.md ), IDENTITY.md and AGENTS.md now evolve as you talk and stay in sync through /v1/me/docs . Own-key and custom API providers can sync encrypted across devices via /v1/me/providers , chat history sync drops its old per-account count caps, and chat screenshots and uploaded media follow the conversation with a dedicated switch in Data controls. The other thread is smoother execution. Local safety levels (Cautious, Balanced and Unattended) let routine local work run without constant approval prompts while still pausing for protected actions, missing info or a sign-in hand-over, now inclu
- **Historial reciente de releases:**
  - `v1.0.11` (2026-12-10) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.11
  - `v1.0.10` (2026-12-07) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.10
  - `v1.0.9` (2026-10-30) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.9
  - `v1.0.8` (2026-10-29) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.8
  - `v1.0.7` (2026-10-25) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.7
  - `v1.0.6` (2026-10-24) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.6
  - `v1.0.5` (2026-10-13) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.5
  - `v1.0.4` (2026-10-12) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.4
  - `v1.0.3` (2026-10-11) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.3
  - `v1.0.2` (2026-10-11) — https://github.com/nano-muse/nanoMuse/releases/tag/v1.0.2

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/nano-muse/nanoMuse) · consultado 2026-12-10
- [Web oficial](https://nanomuse.cn/) · consultado 2026-12-10
- [README](https://github.com/nano-muse/nanoMuse#readme) · consultado 2026-12-10
- [Releases](https://github.com/nano-muse/nanoMuse/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/nano-muse-nanomuse) · consultado 2026-12-10

---

### #26 · openBitFun/OpenBitFun (Tier A · 73.90/100 · ADN 78/100)

#### Metadatos clave

- **Slug:** `gcwing-openbitfun`
- **Ranking:** #26 de 33
- **Categoría:** Agente general (`general`)
- **Generación:** bots 2026
- **Maker:** openBitFun
- **Lenguaje principal:** Rust
- **Repositorio GitHub:** https://github.com/openBitFun/OpenBitFun
- **Web oficial:** openbitfun.com
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/gcwing-openbitfun
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux · Web
- **Canales:** Chat · Telegram · WeChat · Feishu
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 4,796 estrellas · 333 forks · 139 issues abiertos · creado `2026-02-02` · último push `2026-12-10T08:58:02Z`
- **Topics GitHub:** agent-teams, agentic, agentic-os, agentic-runtime, ai-coding, ai-ide, ai-sdk, bitfun, computer-use-agent, cowork, dsh-plugin, openclaw, vibe-coding
- **Revisión editorial:** fecha `2026-12-10` · confianza **55/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Workspace de agentes con computer-use.
- **Resumen:** Workspace de agentes de escritorio con runtime Rust, capacidades de computer-use y equipos de agentes. Apunta a usuarios que quieren un agente generalista más allá del código.
- **Frente a Grok Bot:** Apunta al espacio de agentes de escritorio con computer-use, pero con mucha menos tracción que OpenDesign o NanoClaw.
- **Nota de verificación:** Revisión v1.0.11–v1.0.12 y README actual (openBitFun/OpenBitFun): añade aprobación de herramientas basada en modelo y desde móvil, memoria a largo plazo, cron/hooks y ejecución persistente en hosts remotos vía SSH. Sin equipo multi-bot ni identidad por bot.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 80 | 15% | 12.00 |
| **Autonomía** | `autonomia` | 72 | 15% | 10.80 |
| **Computadora** | `computadora` | 81 | 15% | 12.15 |
| **Memoria** | `memoria` | 80 | 10% | 8.00 |
| **Rutinas** | `rutinas` | 76 | 10% | 7.60 |
| **Equipo** | `equipo` | 55 | 10% | 5.50 |
| **Confianza** | `confianza` | 78 | 10% | 7.80 |
| **Producto** | `producto` | 67 | 15% | 10.05 |
| **Grok Score Total** | `total` | **73.90** | **100%** | **Tier A** (+6.10 puntos para Tier S) |

#### ADN Grok Bot (78/100) y Evidencia Documental Verificada

- ❌ **Identidad** (`identidad`, peso 10):
  - “- **App Evolution**: Enable more people to shape software, from personal tools to versions tailored to a profession or industry.” — https://github.com/openBitFun/OpenBitFun#readme
  - “## Extend OpenBitFun with OpenBitFun **Customize the roles, tools, interface, and source code.** Start with an agent that fits your work, then extend the workspace around it: - **Build a specialist agent.** Choose a model, define its role, and equip it with the tools and workflows it needs for motion comic production, visual design, code review, or your own field.” — openbitfun.com
  - “OpenBitFun is a highly customizable, open-source agent workspace that keeps work moving your way.” — https://github.com/openBitFun/OpenBitFun#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “**Switch the device, switch the entire workspace.** Choose another connected computer in the desktop app, and the interface switches to that device's sessions, workspaces, files, and task status.” — https://github.com/openBitFun/OpenBitFun#readme
  - “File access, terminals, and workspace commands target that environment; the Agent Runtime stays on the OpenBitFun host.” — https://github.com/openBitFun/OpenBitFun#readme
  - “Move between your home computer, office computer, and server from the same app.” — https://github.com/openBitFun/OpenBitFun#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Persistent sessions, interruption recovery, long-term memory, and support for extended tasks help keep work moving.” — https://github.com/openBitFun/OpenBitFun#readme
  - “**You can ask OpenBitFun's Code Agent to modify and extend OpenBitFun itself.** Learn more about [agent management](./docs/interactive-capabilities/capabilities/feature.agents.md), [Hooks and compatibility](./docs/features/agent-hooks.md), and the [product architecture](./docs/architecture/product-architecture.md).” — openbitfun.com
  - “## Built for sustained work The Rust Agent Runtime manages session state, context, and tool execution.” — openbitfun.com
  - “The Rust Agent Runtime manages session state, context, and tool execution. Persistent sessions, interruption recovery, long-term memory, and support for extended tasks help keep work moving.” — https://github.com/openBitFun/OpenBitFun#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “</details> ## Turn everyday needs into useful apps Build a Git insights panel for a repository, a workspace for presentations, or a form that brings routine actions together.” — openbitfun.com
  - “fix(cron): stop retrying failed scheduled occurrences” — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.12
- ✅ **Apps reales** (`apps`, peso 14):
  - “| | **Creative** | **Creation and customization.** Build Mini Apps or extend OpenBitFun's interface and capabilities to make the workspace your own.” — openbitfun.com
  - “See the [connection FAQ](./src/apps/relay-server/FAQ.md) for login, internet access, and self-hosting requirements.” — https://github.com/openBitFun/OpenBitFun#readme
  - “A private Relay requires a matching client build: see the [deployment guide](./src/apps/relay-server/README.md#for-community-developers-and-forks).” — https://github.com/openBitFun/OpenBitFun#readme
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “**Your phone is a remote controller.** Send instructions, check progress, and respond to approval requests from your phone or browser.” — https://github.com/openBitFun/OpenBitFun#readme
  - “Here are three directions we want to explore: - **Lights-Out Factory**: Plan and design during the day, let tasks continue on a server, and come back the next morning to review the results.” — openbitfun.com
  - “Send instructions, check progress, and respond to approval requests from your phone or browser.” — https://github.com/openBitFun/OpenBitFun#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Both paths use the online OpenBitFun identity service for sign-in; LAN mode is not an offline-login option.” — https://github.com/openBitFun/OpenBitFun#readme
  - “Tasks run on the selected host and keep going when you switch views or disconnect the phone.” — https://github.com/openBitFun/OpenBitFun#readme

#### Fortalezas

- Runtime Rust con app de escritorio pulida y multiplataforma
- Computer-use, agent teams y control remoto entre dispositivos
- Cuatro modos de harness y personalización hasta el código fuente

#### Carencias y Riesgos

- Comunidad pequeña (~4,796 estrellas) frente a otros productos del lote
- Proyecto joven con poca validación externa
- Mini apps y marketplace aún en fase temprana

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.0.0-beta.3](https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.3) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v1.0.13 y beta pública v2.0.0-beta.1–beta.3: nueva generación 2.0 con superficies UI unificadas e instalador firmado para Windows.
- **Impacto en la ficha:** Sube a 73.90 A (+0.75): Capacidad 78→80 y Producto 64→67 por el inicio de la beta pública 2.0.
- **Extracto de notas de release:** What's Changed fix(session): Use config IDs for token anchors by @wsp1911 in #4050 fix(installer): request elevation when the maintenance lock requires it by @kev1n77 in #4072 docs: announce OpenBitFun 2.0 public beta by @GCWing in #4083 chore(release): prepare 1.0.13 stable release by @wgqqqqq in #4082 fix(core): Backport compaction recovery and bounded image replay to 1.0 by @wsp1911 in #4107 fix(acp): synchronize model selection with session config by @guantw in #4103 fix(models): Stop offering image-service models as chat models by @wgqqqqq in #4110 perf(ci): cut 2.0 release packaging time by 41–59% with shared UI prebuild, lean split Rust cache, and crate-local LTO by @wgqqqqq in #4111 fix(link,mobile-nsh): surface signed_out refresh failures instead of using stale cached credentials by @wgqqqqq in #4112 fix(mobile-nsh): avoid iOS Keychain V7 SecItemUpdate auth loop on SecAccessCont
- **Historial reciente de releases:**
  - `v2.0.0-beta.3` (2026-12-10) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.3
  - `channel-v2-beta` (2026-12-10) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/channel-v2-beta
  - `v2.0.0-beta.2` (2026-12-08) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.2
  - `v2.0.0-beta.1` (2026-12-04) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/v2.0.0-beta.1
  - `v1.0.13` (2026-12-04) — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.13
  - `v1.0.12` (2026-11-20) — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.12
  - `v1.0.11` (2026-11-16) — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.11
  - `v1.0.10` (2026-11-09) — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.10
  - `nightly` (2026-11-09) _(pre-release)_ — https://github.com/openBitFun/OpenBitFun/releases/tag/nightly
  - `v1.0.9` (2026-11-06) — https://github.com/openBitFun/OpenBitFun/releases/tag/v1.0.9

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/openBitFun/OpenBitFun) · consultado 2026-12-10
- [Web oficial](openbitfun.com) · consultado 2026-12-10
- [README](https://github.com/openBitFun/OpenBitFun#readme) · consultado 2026-12-10
- [Releases](https://github.com/openBitFun/OpenBitFun/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/gcwing-openbitfun) · consultado 2026-12-10

---

### #27 · rome-os/rome (Tier A · 73.35/100 · ADN 62/100)

#### Metadatos clave

- **Slug:** `rome-os-rome`
- **Ranking:** #27 de 33
- **Categoría:** Agente general (`general`)
- **Generación:** agentes 2025
- **Maker:** rome-os
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/rome-os/rome
- **Web oficial:** https://romeos.cc
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/rome-os-rome
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Técnico (`technical`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** Web · Linux · iOS
- **Canales:** Chat · Voz · Slack · Discord
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,108 estrellas · 74 forks · 397 issues abiertos · creado `2026-08-23` · último push `2026-12-10T23:47:31Z`
- **Topics GitHub:** agent, agent-os, ai-agent, ai-assistant, claude-code, codex, grok-bot-alternative, llm, muse-alternative, open-source, personal-ai, self-hosted, workflow-automation
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Un agent OS persistente.
- **Resumen:** Rome es un agente personal de código abierto (agent OS) que vive en un entorno persistente, ejecuta tareas programadas, orquesta agentes recursivos y puede lanzar programas en tu Mac, presentándose como alternativa open source a Grok Bot y Meta's Muse. Está pensado para usuarios que quieren un agente propio en la nube de Rome o autoalojado, no para desarrolladores que construyen agentes desde cero.
- **Frente a Grok Bot:** Juega en la categoría de agentes personales persistentes que lideran Grok Bot y Muse, pero con 2,5 meses de vida y versión 0.1.x está muy por detrás en madurez y adopción (1,108 estrellas frente a cientos de miles de los referentes).
- **Nota de verificación:** Revisión previa + README: agente personal que vive en un entorno persistente, con memoria y ejecución. Sin evidencia de trabajo desatendido.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 80 | 15% | 12.00 |
| **Autonomía** | `autonomia` | 73 | 15% | 10.95 |
| **Computadora** | `computadora` | 82 | 15% | 12.30 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 55 | 10% | 5.50 |
| **Equipo** | `equipo` | 55 | 10% | 5.50 |
| **Confianza** | `confianza` | 82 | 10% | 8.20 |
| **Producto** | `producto` | 66 | 15% | 9.90 |
| **Grok Score Total** | `total` | **73.35** | **100%** | **Tier A** (+6.65 puntos para Tier S) |

#### ADN Grok Bot (62/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “## How Rome compares Rome sits where two product waves meet: persistent agents and personal software.” — https://romeos.cc
  - “Grok Bot compounds hosted bot state and skills, and Muse compounds personal context and artifacts.” — https://romeos.cc
  - “The personal software platforms share Rome's thesis that software should be built per person.” — https://romeos.cc
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “And Hermes offers one general interface to the agent (chat clients, a desktop app, the terminal), while Rome grows a purpose-built app for each repeated workload.” — https://romeos.cc
  - “**[Grok Bot](https://docs.x.ai/grok-bot/overview)** gives persistent bots a shared cloud computer.” — https://romeos.cc
  - “**Manus** delegates a goal to an agent on a persistent cloud computer: files stay, installed tools stay, and scheduled jobs, long-running bots, and databases can live on the machine.” — https://romeos.cc
- ✅ **Memoria** (`memoria`, peso 10):
  - “Repeated work deserves a place of its own: an inbox that remembers what was triaged, a code review loop you can inspect, a price tracker that keeps watching, or a morning brief that arrives on schedule.” — https://romeos.cc
  - “” Ray @zoolsher What makes Rome special Private & trusted You decide what Rome can access, connect, and remember.” — https://romeos.cc
  - “Rome scales the other axis, the environment: the tools, workflows, memory, and interfaces an agent works within ([why this matters](VISION.md)).” — https://github.com/rome-os/rome#readme
- ❌ **Rutinas** (`rutinas`, peso 16):
  - “Its [skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations) support repeated work.” — https://romeos.cc
  - “Rome also works as an open source alternative to [Grok Bot and Meta's Muse](#how-rome-compares) for persistent agents, scheduled tasks, and custom apps.” — https://romeos.cc
  - “Ask follow-up questions and summarize what we should improve.”</td> </tr> </table> Rome can handle one-off tasks, scheduled work, long-running follow-through, and purpose-built app experiences without forcing everything into one chat window.” — https://romeos.cc
- ✅ **Apps reales** (`apps`, peso 14):
  - “Rome also works as an open source alternative to [Grok Bot and Meta's Muse](#how-rome-compares) for persistent agents, scheduled tasks, and custom apps.” — https://romeos.cc
  - “## Rome Apps **Rome App is the new way to interact with your agent.** Chat is a good place to ask for something once.” — https://romeos.cc
  - “The app is that capability's human interface: apps organize human interaction; capabilities organize agent action.” — https://romeos.cc
  - “desktop: run Computer Use inside the Mac app (#3233) · connector: follow new Gmail through Rome's Google connection (#3232)” — https://github.com/rome-os/rome/releases/tag/v1.1.259
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - “**Manus** delegates a goal to an agent on a persistent cloud computer: files stay, installed tools stay, and scheduled jobs, long-running bots, and databases can live on the machine.” — https://romeos.cc
  - “Rome is a guardrailed environment where human and agent collaborate, and the collaboration compounds.” — https://github.com/rome-os/rome#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “A Rome action is a building block: agents, apps, and interfaces all call it, and it can pause for approval.” — https://romeos.cc
  - “An action is a building block rather than a loose script: agents, routines, and app interfaces all call the same one, it can pause for approval, and every run is recorded.” — https://romeos.cc
  - “[Join the preview →](https://romeos.cc/login) The Mac app signs in to Rome Cloud, opens your Rome in its window, and connects the Mac as a device your Rome can run programs on.” — https://romeos.cc
  - “feat(computer-use): enforce per-chat Mac approvals in Core (#3100) · scope a Mac approval to the asking chat (#3073)” — https://github.com/rome-os/rome/releases/tag/desktop-v1.2.3
- ❌ **Desatendido** (`desatendido`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.

#### Fortalezas

- Tesis diferencial clara: escalar el entorno (herramientas, memoria, SOPs) en vez del modelo, con capacidades compuestas que persisten entre interacciones.
- Agente persistente con tareas programadas, apps propias y ejecución de programas en el dispositivo del usuario, no un chat con herramientas.
- Ritmo de ingeniería alto: CI, documentación, Discord, app de Mac y unos 50 releases en 90 días bajo licencia MIT.
- Se posiciona explícitamente como alternativa open source a Grok Bot y Muse, con cloud privado por usuario.

#### Carencias y Riesgos

- Pre-1.0 y sin historial: nació en agosto de 2026, versiones 0.1.x/0.11.x y Rome Cloud todavía en preview.
- 291 issues abiertos para 1,108 estrellas: backlog desproporcionado y señal de producto aún inestable.
- El expediente no aporta evidencia de aprobaciones, benchmarks, tests de extremo a extremo ni casos reales de producción.
- La frontera con un harness es difusa ('guardrailed environment', 'agents build their own harnesses'): el README no deja claro qué queda listo sin programar ni integrar.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v1.1.259](https://github.com/rome-os/rome/releases/tag/v1.1.259) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v1.1.223–v1.1.259, desktop-v1.2.0–v1.2.3 y builds iOS 1.0 RC (83 releases): Computer Use nativo en la app de Mac con aprobaciones por chat en Core, voz continua entre páginas y pantalla bloqueada en iOS, conector Gmail y App Store RC.
- **Impacto en la ficha:** Salta a 73.35 A (+7.20) y ADN 62 (+24): activa Apps reales y Aprobaciones (Confianza 55→82), Producto 56→66, Capacidad 73→80, Computadora 75→82 y Autonomía 67→73.
- **Extracto de notas de release:** The Rome runtime image yunfanye/rome:1.1.259 , built from cca06ca . Rome Cloud offers it to instances on its own. To run it yourself, pull yunfanye/rome:1.1.259 . Changes since v1.1.258 New desktop: run Computer Use inside the Mac app ( #3233 ) connector: follow new Gmail through Rome's Google connection ( #3232 ) concierge: say which task took a follow-up ( #3231 ) web: choose a platform when linking a device ( #3228 ) Fixes node: separate remote access controls ( #3234 ) web: load a newer Rome into pages left open across an upgrade ( #3196 ) computer-use: stop clicks from raising background windows ( #3222 ) Full changelog: v1.1.258...v1.1.259
- **Historial reciente de releases:**
  - `v1.1.259` (2026-12-10) — https://github.com/rome-os/rome/releases/tag/v1.1.259
  - `v1.1.258` (2026-12-10) — https://github.com/rome-os/rome/releases/tag/v1.1.258
  - `v1.1.257` (2026-12-09) — https://github.com/rome-os/rome/releases/tag/v1.1.257
  - `v1.1.256` (2026-12-08) — https://github.com/rome-os/rome/releases/tag/v1.1.256
  - `v1.1.255` (2026-12-08) — https://github.com/rome-os/rome/releases/tag/v1.1.255
  - `ios-v1.0.0-202612080646` (2026-12-08) _(pre-release)_ — https://github.com/rome-os/rome/releases/tag/ios-v1.0.0-202612080646
  - `v1.1.254` (2026-12-07) — https://github.com/rome-os/rome/releases/tag/v1.1.254
  - `v1.1.253` (2026-12-07) — https://github.com/rome-os/rome/releases/tag/v1.1.253
  - `v1.1.252` (2026-12-07) — https://github.com/rome-os/rome/releases/tag/v1.1.252
  - `ios-v1.0.0-202612070808` (2026-12-07) _(pre-release)_ — https://github.com/rome-os/rome/releases/tag/ios-v1.0.0-202612070808

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/rome-os/rome) · consultado 2026-12-10
- [Web oficial](https://romeos.cc) · consultado 2026-12-10
- [README](https://github.com/rome-os/rome#readme) · consultado 2026-12-10
- [Releases](https://github.com/rome-os/rome/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/rome-os-rome) · consultado 2026-12-10

---

### #28 · AKamaly/CludeGods (Tier A · 73.20/100 · ADN 88/100)

#### Metadatos clave

- **Slug:** `cludegods`
- **Ranking:** #28 de 33
- **Categoría:** Bot personal (`personal`)
- **Generación:** bots 2026
- **Maker:** AKamaly
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/AKamaly/CludeGods
- **Web oficial:** https://github.com/AKamaly/CludeGods
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/cludegods
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS
- **Canales:** Voz · Chat · Slack
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 56 estrellas · 6 forks · 0 issues abiertos · creado `2026-11-01` · último push `2026-11-02T15:10:51Z`
- **Topics GitHub:** ai-agents, always-on-agents, claude, claude-code, macos, voice, voice-assistant, voicemode
- **Revisión editorial:** fecha `2026-12-10` · confianza **58/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Claude Code con voz y workers always-on.
- **Resumen:** Toolkit para macOS que convierte Claude Code en un equipo de workers always-on con voz en tiempo real, computer use, memoria, horarios, espacios, Slack y aprobaciones por clic.
- **Frente a Grok Bot:** Excelente para voz y workers always-on en Mac, pero no es un equipo coordinado ni un producto multiplataforma como Grok Bot.
- **Nota de verificación:** README: toolkit macOS sobre Claude Code y VoiceMode con workers always-on, voz, computer use, memoria, horarios, Spaces, Slack y aprobaciones por clic. No hay evidencia de coordinación entre workers.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 76 | 15% | 11.40 |
| **Autonomía** | `autonomia` | 74 | 15% | 11.10 |
| **Computadora** | `computadora` | 78 | 15% | 11.70 |
| **Memoria** | `memoria` | 84 | 10% | 8.40 |
| **Rutinas** | `rutinas` | 86 | 10% | 8.60 |
| **Equipo** | `equipo` | 55 | 10% | 5.50 |
| **Confianza** | `confianza` | 84 | 10% | 8.40 |
| **Producto** | `producto` | 54 | 15% | 8.10 |
| **Grok Score Total** | `total` | **73.20** | **100%** | **Tier A** (+6.80 puntos para Tier S) |

#### ADN Grok Bot (88/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Each worker is its own Claude Code chat with a name, a role, a god, a voice and its own hours.” — https://github.com/AKamaly/CludeGods#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Computer use: browser, terminal & files” — https://github.com/AKamaly/CludeGods#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “A built-in Memory space holds the rules every worker reads before it starts; it changes only through a draft you approve, whatever the setting.” — https://github.com/AKamaly/CludeGods#readme
- ✅ **Rutinas** (`rutinas`, peso 16):
  - “Give a worker a schedule, and the pane wakes it at that time: to run its charter if it has one, or to check in on its role if not.” — https://github.com/AKamaly/CludeGods#readme
- ✅ **Apps reales** (`apps`, peso 14):
  - “mention a worker in your own Slack workspace and it answers in the thread” — https://github.com/AKamaly/CludeGods#readme
- ❌ **Coordinación** (`coordinacion`, peso 12):
  - Sin evidencia documental directa en las fuentes revisadas.
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Permissions by click, never by voice” — https://github.com/AKamaly/CludeGods#readme
- ✅ **Desatendido** (`desatendido`, peso 10):
  - “Give a worker a schedule, and the pane wakes it at that time: to run its charter if it has one, or to check in on its role if not.” — https://github.com/AKamaly/CludeGods#readme

#### Fortalezas

- Voz en tiempo real y workers always-on sobre Claude Code
- Computer use con navegador, terminal y archivos
- Aprobaciones por clic y permisos por worker
- Spaces, Slack y memoria compartida

#### Carencias y Riesgos

- Solo macOS Apple Silicon; es un toolkit, no un producto hosted
- No coordina workers entre sí ni reparte trabajo automáticamente
- Proyecto pequeño (56 estrellas) y dependiente de Claude Code/VoiceMode

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.5.0](https://github.com/AKamaly/CludeGods/releases/tag/v0.5.0) · **Fecha:** 2026-11-02 (hace 38 días)
- **Estado:** estable · **Releases en 90 días:** 5 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** 0.5.0: instalación en una línea, voz guiada y plantillas de workers.
- **Impacto en la ficha:** Revisión 2026-12-10: sin nuevas releases desde v0.5.0 (2026-11-02); se mantiene sin cambios.
- **Extracto de notas de release:** Added One-line install: curl -fsSL https://raw.githubusercontent.com/AKamaly/CludeGods/main/bootstrap.sh | bash clones CludeGods to ~/.cludegods/src , installs it and the three panes, and checks the result. Add | bash -s -- --voice for voice too. Safe to run again. cludegods ( ~/.claude/skills/gods/bin/cludegods ): setup voice (guided, picks up where it stopped, ends with a spoken self-test and a mic check), doctor (health checks with one-click repairs, also in the Workers pane), update , uninstall and version . uninstall.sh : removes CludeGods, backing everything up first; --keep-data keeps your workers, spaces and settings. Prebuilt CallPill: each published release carries CallPill-macos.zip . The installer uses it, re-signed on your Mac, when it cannot build CallPill itself (no Xcode command line tools). Voice from the first /gods : with no local voice yet, the call says what voice ne
- **Historial reciente de releases:**
  - `v0.5.0` (2026-11-02) — https://github.com/AKamaly/CludeGods/releases/tag/v0.5.0
  - `v0.4.0` (2026-11-02) — https://github.com/AKamaly/CludeGods/releases/tag/v0.4.0
  - `v0.3.0` (2026-11-01) — https://github.com/AKamaly/CludeGods/releases/tag/v0.3.0
  - `v0.2.0` (2026-11-01) — https://github.com/AKamaly/CludeGods/releases/tag/v0.2.0
  - `v0.1.0` (2026-11-01) — https://github.com/AKamaly/CludeGods/releases/tag/v0.1.0

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/AKamaly/CludeGods) · consultado 2026-12-10
- [README](https://github.com/AKamaly/CludeGods#readme) · consultado 2026-12-10
- [Releases](https://github.com/AKamaly/CludeGods/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/cludegods) · consultado 2026-12-10

---

### #29 · netease-youdao/LobsterAI (Tier A · 71.85/100 · ADN 46/100)

#### Metadatos clave

- **Slug:** `netease-youdao-lobsterai`
- **Ranking:** #29 de 33
- **Categoría:** Agente general (`general`)
- **Generación:** agentes 2025
- **Maker:** netease-youdao
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/netease-youdao/LobsterAI
- **Web oficial:** https://lobsterai.youdao.com
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/netease-youdao-lobsterai
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 6,460 estrellas · 1,022 forks · 184 issues abiertos · creado `2026-02-12` · último push `2026-12-10T15:03:50Z`
- **Topics GitHub:** ai-agents, ai-assistants, automations, autonomous-agents-, browser-automation, computer-use, deepseek-harness, desktop-apps, dsh, llms, local-first, model-context-protocol, multi-agent, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **68/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Agente de escritorio sobre OpenClaw.
- **Resumen:** Agente de escritorio open source construido sobre OpenClaw que ejecuta tareas reales en tu ordenador (archivos, navegador, documentos de Office, análisis de datos y presentaciones) y acepta órdenes desde el móvil vía WeChat, Feishu, DingTalk y Telegram. Orientado a profesionales de oficina que quieren delegar trabajo sin programar.
- **Frente a Grok Bot:** Está un escalón por debajo de Grok Bot: hace trabajo real en el escritorio y se controla desde el móvil, pero carece de computadora persistente en la nube, rutinas y aprobaciones explícitas.
- **Nota de verificación:** Revisión previa + README: agente de escritorio construido sobre OpenClaw que ejecuta tareas reales en tu computadora. Sin evidencia de equipo o rutinas.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 82 | 15% | 12.30 |
| **Autonomía** | `autonomia` | 77 | 15% | 11.55 |
| **Computadora** | `computadora` | 60 | 15% | 9.00 |
| **Memoria** | `memoria` | 78 | 10% | 7.80 |
| **Rutinas** | `rutinas` | 58 | 10% | 5.80 |
| **Equipo** | `equipo` | 78 | 10% | 7.80 |
| **Confianza** | `confianza` | 74 | 10% | 7.40 |
| **Producto** | `producto` | 68 | 15% | 10.20 |
| **Grok Score Total** | `total` | **71.85** | **100%** | **Tier A** (+8.15 puntos para Tier S) |

#### ADN Grok Bot (46/100) y Evidencia Documental Verificada

- ❌ **Identidad** (`identidad`, peso 10):
  - “Multi-instance platforms can route each bot to a different agent.” — https://github.com/netease-youdao/LobsterAI#readme
  - “| | **Library** | Every file your agents create, collected in one place across sessions, both local and shared.” — https://lobsterai.youdao.com
  - “<div align="center"> <img src="public/logo.png" alt="LobsterAI logo" width="88" /> # LobsterAI **The open-source desktop AI agent that does real work on your computer.** Describe a task in plain language.” — https://lobsterai.youdao.com
- ❌ **Computadora propia** (`computadora`, peso 18):
  - “<div align="center"> <img src="public/logo.png" alt="LobsterAI logo" width="88" /> # LobsterAI **The open-source desktop AI agent that does real work on your computer.** Describe a task in plain language.” — https://lobsterai.youdao.com
  - “| | **Computer use** | Let the agent operate desktop apps on Windows x64 and macOS 13 or later.” — https://lobsterai.youdao.com
  - “LobsterAI reads your files, runs tools, drives a browser,<br/> edits Office documents, and hands back finished work — at your desk or from your phone.” — https://lobsterai.youdao.com
- ✅ **Memoria** (`memoria`, peso 10):
  - “| | **Memory and Dreaming** | Durable memory files, plus optional scheduled "Dreaming" runs that consolidate what the agent learned, so preferences carry across sessions.” — https://lobsterai.youdao.com
  - “- The renderer is sandboxed with context isolation and talks to the main process only through the preload IPC bridge.” — https://github.com/netease-youdao/LobsterAI#readme
  - “Agent memory and runtime state live alongside it under `openclaw/`.” — https://github.com/netease-youdao/LobsterAI#readme
  - “This release moves the agent engine from OpenClaw to DeepSeek Harness (DSH) — 106 PRs... Sessions, experts, memory, IM channels, media generation, office editing and plugins were all rebuilt on the new engine.” — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27
- ❌ **Rutinas** (`rutinas`, peso 16):
  - “**Go further.** Install kits from **Kits · Skills · Connectors**, set up recurring work in **Scheduled Tasks**, or connect a chat app under **Settings → IM Bot**.” — https://github.com/netease-youdao/LobsterAI#readme
  - “- **It keeps working when you step away.** Schedule recurring jobs, or message your desktop agent from WeChat, Feishu, DingTalk, Telegram, and more.” — https://github.com/netease-youdao/LobsterAI#readme
  - “| | **Skills** | Built-in skills for documents, spreadsheets, slides, PDFs, web search, browser automation, image and video generation, stock research, writing, email, and more.” — https://lobsterai.youdao.com
- ✅ **Apps reales** (`apps`, peso 14):
  - “| | **IM channels** | WeChat, WeCom, DingTalk, Feishu/Lark, QQ, NetEase IM, NetEase Bee, POPO, Telegram, Discord, and email.” — https://lobsterai.youdao.com
  - “- **It keeps working when you step away.** Schedule recurring jobs, or message your desktop agent from WeChat, Feishu, DingTalk, Telegram, and more.” — https://github.com/netease-youdao/LobsterAI#readme
  - “| | **Computer use** | Let the agent operate desktop apps on Windows x64 and macOS 13 or later.” — https://lobsterai.youdao.com
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Agents that work together — cross-agent collaboration and specialist delegation let the main agent hand off subtasks to dedicated specialists (#3137)” — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “**Give it a task.** Pick a working folder, describe what you want, and approve actions as it works.” — https://github.com/netease-youdao/LobsterAI#readme
  - “It owns sessions, messages, permissions, artifacts, agents, and IM bindings, and stores them locally in SQLite.” — https://github.com/netease-youdao/LobsterAI#readme
  - “- File operations, shell commands, and network access are permission-gated, and the agent asks before it acts.” — https://github.com/netease-youdao/LobsterAI#readme
  - “Mobile remote control runs on the DSH runtime, so phone sessions behave like desktop ones — subagent activations, job settlement, and approvals for paid media generation all survive the trip.” — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3
- ❌ **Desatendido** (`desatendido`, peso 10):
  - Sin evidencia documental directa en las fuentes revisadas.

#### Fortalezas

- Opera el escritorio real (archivos, navegador, Office) y devuelve entregables, no solo chat
- Control remoto desde apps de mensajería, lo que permite delegar desde el móvil
- Respaldo corporativo de NetEase Youdao, licencia MIT y releases activos

#### Carencias y Riesgos

- Depende de OpenClaw y de una app Electron pesada; no tiene computadora en la nube ni sesiones propias
- No se evidencian rutinas aprendidas, subagentes ni aprobaciones antes de acciones irreversibles
- Nueve meses de vida y poca documentación pública sobre tests y casos empresariales

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [2026.12.3](https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3) · **Fecha:** 2026-12-04 (hace 6 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** 2026.11.27–2026.12.3 (3 releases): migración completa de motor desde OpenClaw a DeepSeek Harness (DSH, 106 PRs), colaboración y delegación entre agentes especialistas, control remoto móvil con aprobaciones, marketplace de conectores y restauración de todos los canales IM (WeCom/Weixin/Feishu/DingTalk/QQ/Telegram/Discord/POPO).
- **Impacto en la ficha:** Salta a 71.85 A (+9.15) y ADN 46 (+32): activa Memoria, Coordinación y Aprobaciones tras la migración a DSH; suben Equipo 55→78, Memoria 60→78, Confianza 55→74, Producto 61→68, Computadora 55→60 y Capacidad 78→82.
- **Extracto de notas de release:** What's Changed Remote control goes mobile, the connector marketplace gets real, and cloud sync stops dragging your account along. Highlights Your desktop, now in your pocket. Mobile remote control runs on the DSH runtime, so phone sessions behave like desktop ones — subagent activations, job settlement, and approvals for paid media generation all survive the trip. A bigger, sturdier connector marketplace. New connectors, an authorization flow that recovers instead of dead-ending, and clean Windows sign-in with no stray console windows. Cloud sync, minus the account lock-in. Account sync is now decoupled, the console is consolidated under one default policy, and older clients keep working through legacy batch sync. ✨ Features Mobile remote control Migrated mobile remote control to the DSH runtime, landed across a series of PRs ( #3256 , #3262 , #3265 , #3271 , #3273 , #3275 , #3278 , #328
- **Historial reciente de releases:**
  - `2026.12.3` (2026-12-04) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.12.3
  - `2026.11.30` (2026-11-30) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.30
  - `2026.11.27` (2026-11-27) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.27
  - `2026.11.20` (2026-11-21) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.20
  - `2026.11.16` (2026-11-16) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.16
  - `2026.11.6` (2026-11-06) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.11.6
  - `2026.10.30` (2026-10-31) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.10.30
  - `2026.10.23` (2026-10-23) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.10.23
  - `2026.10.16` (2026-10-16) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.10.16
  - `2026.10.13` (2026-10-14) — https://github.com/netease-youdao/LobsterAI/releases/tag/2026.10.13

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/netease-youdao/LobsterAI) · consultado 2026-12-10
- [Web oficial](https://lobsterai.youdao.com) · consultado 2026-12-10
- [README](https://github.com/netease-youdao/LobsterAI#readme) · consultado 2026-12-10
- [Releases](https://github.com/netease-youdao/LobsterAI/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/netease-youdao-lobsterai) · consultado 2026-12-10

---

### #30 · agentvivekkumar/dontbemichael (Tier A · 70.15/100 · ADN 60/100)

#### Metadatos clave

- **Slug:** `agentvivekkumar-dontbemichael`
- **Ranking:** #30 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** agentes 2025
- **Maker:** agentvivekkumar
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/agentvivekkumar/dontbemichael
- **Web oficial:** https://dontbemichael.com
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/agentvivekkumar-dontbemichael
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,381 estrellas · 584 forks · 139 issues abiertos · creado `2026-09-15` · último push `2026-12-10T23:38:59Z`
- **Topics GitHub:** agentic, agentic-ai, ai, ai-agents, ai-assistant, anthropic, business-automation, claude, claude-code, desktop-app, electron, email-automation, local-first, macos, multi-agent, office-automation, open-source, privacy, small-business, windows
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Una oficina de agentes para tu negocio.
- **Resumen:** Una «oficina» de agentes de IA de escritorio (macOS y Windows) para pequeñas empresas: Michael, el office manager, reparte el trabajo entre compañeros con rol, carpeta y memoria propios, y te escala en la bandeja «Needs you» solo lo que requiere tu decisión. Todo corre en tu computadora y se apoya en tus suscripciones existentes de Claude Code y Codex.
- **Frente a Grok Bot:** Es el patrón de «equipo de agentes de escritorio con orquestador» bien ejecutado como producto para pymes, pero está por debajo del referente Grok Bot: sin computadora persistente en la nube, sin operar apps reales y sin trabajo desatendido cuando te desconectas.
- **Nota de verificación:** Revisión previa + README: oficina de agentes de escritorio con identidad, memoria, computadora y coordinación; aprobaciones.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 67 | 15% | 10.05 |
| **Autonomía** | `autonomia` | 60 | 15% | 9.00 |
| **Computadora** | `computadora` | 67 | 15% | 10.05 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 55 | 10% | 5.50 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 57 | 15% | 8.55 |
| **Grok Score Total** | `total` | **70.15** | **100%** | **Tier A** (+9.85 puntos para Tier S) |

#### ADN Grok Bot (60/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “Each team member is a [Claude Code](https://claude.com/claude-code) agent with a specific role (finance, customer support, sales, marketing, and more).” — https://dontbemichael.com
  - “Every team member is an AI agent with a clear job, its own folder, and its own memory.” — https://github.com/agentvivekkumar/dontbemichael#readme
  - “A teammate who needs the file asks for it, and the app copies it across, so nobody opens another team member's folder.” — https://dontbemichael.com
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Everything runs on your computer, on the Claude plan you already have.” — https://github.com/agentvivekkumar/dontbemichael#readme
  - “The login is tested before it is saved, and the password stays encrypted on your computer, never in a file an agent can read.” — https://dontbemichael.com
  - “He is the only one who sends you desktop notifications.” — https://github.com/agentvivekkumar/dontbemichael#readme
- ✅ **Memoria** (`memoria`, peso 10):
  - “Your answer goes back to whoever asked, and they remember it.” — https://github.com/agentvivekkumar/dontbemichael#readme
  - “</td> <td width="50%"> <img src="./branding/reference/studio/kelly-memory.png" alt="Kelly's Memory tab: her preferences, facts, where things live and the steps she knows" width="100%"> </td> </tr> <tr> <td width="50%" valign="middle"> ### You stay in charge Spending money, deleting things and changes of scope come to you.” — https://dontbemichael.com
  - “- **Company knowledge.** Add your documents and policies in Memory & Knowledge: Word, Excel, PowerPoint, PDF, and scans or photos (on a Mac or a Windows PC).” — https://github.com/agentvivekkumar/dontbemichael#readme
- ❌ **Rutinas** (`rutinas`, peso 16):
  - “Envelopes fly between pods as work moves, Michael points before he hands a job out, scheduled jobs ring his wall clock, and idle teammates trade lines across the office.” — https://dontbemichael.com
  - “Scheduled outcomes, such as a weekly summary, arrive on Needs you as quiet Report cards you clear with Got it.” — https://github.com/agentvivekkumar/dontbemichael#readme
  - “A Claude Max plan keeps the office running all day; smaller plans reach their usage limit during the day, and the office takes a break until it resets, while scheduled jobs still go out on time and wait in the inbox.” — https://dontbemichael.com
- ❌ **Apps reales** (`apps`, peso 14):
  - “The Gmail and Calendar connected to your Claude account are separate: they are listed under Claude connectors in Settings, off until you turn them on and give them to a team member.” — https://dontbemichael.com
  - “- **Claude connectors.** Settings, Connections, Claude connectors lists every connector on your Claude account (HubSpot, Google Drive, Gmail, QuickBooks and the rest), read from Claude by itself.” — https://github.com/agentvivekkumar/dontbemichael#readme
  - “- **A mailbox for each team member.** Connect Gmail, Google Workspace, iCloud, Yahoo, Zoho or any other IMAP mailbox with an app password in Settings, Connections, Mailboxes.” — https://github.com/agentvivekkumar/dontbemichael#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “- **A fresh start without losing work.** A team member that has sat idle with a long conversation writes a handoff of anything unfinished, then starts fresh.” — https://github.com/agentvivekkumar/dontbemichael#readme
  - “Envelopes fly between pods as work moves, Michael points before he hands a job out, scheduled jobs ring his wall clock, and idle teammates trade lines across the office.” — https://dontbemichael.com
  - “Every team member is an AI agent with a clear job, its own folder, and its own memory.” — https://github.com/agentvivekkumar/dontbemichael#readme
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Send on approval puts each email on Needs you, where you can edit it, approve it, ask for changes or stop it; the team member sends what you approved and learns from your edits.” — https://dontbemichael.com
  - “Email, only if you let it: a new mailbox starts on Send on approval, so each email waits on Needs you first, and the team member sends exactly what you approved, unless you tell them to send that kind without asking, which you can revoke on their Access tab.” — https://dontbemichael.com
  - “- **Hand it out per team member.** On a team member's Access tab, under Email, choose **Give them a mailbox**, pick it, choose **Read and answer email**, and set **Can send**, **Send on approval** or **Draft only**.” — https://dontbemichael.com
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “A tidy up in the background merges and updates them, so memory gets better instead of piling up.” — https://dontbemichael.com
  - “**Also** - **Updates.** A new version downloads in the background and arrives as a card from Michael on Needs you, with Later and Restart to update (or Download, for an install that can't update itself).” — https://dontbemichael.com

#### Fortalezas

- Orquestador con identidad (Michael) sobre un roster de agentes con trabajo definido, carpeta y memoria propias: se dirige con lenguaje natural, sin programar ni montar el runtime.
- La bandeja «Needs you» convierte la aprobación y el escalado en el mecanismo central del producto: el equipo no cierra lo irreversible ni las decisiones de negocio sin ti.
- Es una app descargable para usuario final que reutiliza tus suscripciones de Claude Code/Codex en lugar de revender tokens, con 41 releases en 90 días y bombo diario de correcciones.
- Enfoque local-first: los datos y la memoria de cada agente viven en tu máquina, lo que encaja con el discurso de privacidad de una pyme.

#### Carencias y Riesgos

- No hay runtime en la nube: si cierras el portátil, la oficina se detiene, y no se demuestran rutinas disparadas por horario o evento (Pulse se anuncia como informe, no como disparador verificado).
- No opera tus apps reales: trabaja sobre archivos y sobre los CLI de Claude Code/Codex, sin navegador ni control de GUI, así que no entra en tus herramientas sin API.
- v0.3.x con ~2 meses de vida y 123 issues abiertos: el historial es corto y no hay evidencia de tests, CI ni casos de producción para llamarlo estable.
- La inteligencia depende por completo de las suscripciones de terceros: límites de uso, cambios de proveedor y coste por tarea quedan fuera de su control.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v0.5.8](https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.8) · **Fecha:** 2026-12-10 (hace 0 días)
- **Estado:** activo · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v0.4.4–v0.5.8 (15 releases): Google Calendar y Drive con permisos granulares por miembro (Off/Read-only/Can change), enlaces Google Meet, control de aprobación para invitados externos, nuevos modelos y mayor resiliencia en Windows.
- **Impacto en la ficha:** Sube a 70.15 A (+2.55): Producto 50→57, Capacidad 62→67 y Autonomía 55→60; asciende a Tier A.
- **Extracto de notas de release:** Don't Be Michael v0.5.8 An AI office for your small business. Pick your kind of business, pick your team, and Michael, your office manager, runs the floor while you run the business. What's new in 0.5.8 The office opens even when antivirus or a sync tool holds one of its setup files, and nothing is saved to the office's shared history until its list of private files can be written. One member's folder that cannot be read no longer stops messages for the whole team, and a failed automatic update download is handled once. Automatic failure reports now name what broke, such as the Windows crash code, an engine crash, the part a Work style answer left out, or the system call that failed. Every feature, release by release: docs/FEATURES.md Download Platform Download Mac (Apple Silicon and Intel) Dont-Be-Michael-0.5.8-mac-universal.dmg Windows 11 (x64): Dont-Be-Michael-0.5.8-win-x64-setup.exe
- **Historial reciente de releases:**
  - `v0.5.8` (2026-12-10) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.8
  - `v0.5.7` (2026-12-10) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.7
  - `v0.5.6` (2026-12-09) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.6
  - `v0.5.5` (2026-12-08) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.5
  - `v0.5.4` (2026-12-07) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.4
  - `v0.5.3` (2026-12-07) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.3
  - `v0.5.2` (2026-12-06) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.2
  - `v0.5.1` (2026-12-06) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.1
  - `v0.5.0` (2026-12-04) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.5.0
  - `v0.4.9` (2026-12-02) — https://github.com/agentvivekkumar/dontbemichael/releases/tag/v0.4.9

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/agentvivekkumar/dontbemichael) · consultado 2026-12-10
- [Web oficial](https://dontbemichael.com) · consultado 2026-12-10
- [README](https://github.com/agentvivekkumar/dontbemichael#readme) · consultado 2026-12-10
- [Releases](https://github.com/agentvivekkumar/dontbemichael/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/agentvivekkumar-dontbemichael) · consultado 2026-12-10

---

### #31 · Ryder-Sun/Meldwork (Tier B · 68.80/100 · ADN 40/100)

#### Metadatos clave

- **Slug:** `ryder-sun-meldwork`
- **Ranking:** #31 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** sesion 2024
- **Maker:** Ryder-Sun
- **Lenguaje principal:** JavaScript
- **Repositorio GitHub:** https://github.com/Ryder-Sun/Meldwork
- **Web oficial:** https://ryder-sun.github.io/Meldwork/
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/ryder-sun-meldwork
- **Licencia:** `Apache-2.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 1,620 estrellas · 112 forks · 8 issues abiertos · creado `2026-07-29` · último push `2026-11-16T05:27:33Z`
- **Topics GitHub:** agent-collaboration, agent-orchestration, agent-workforce, ai-agent, ai-agent-workspace, human-in-the-loop, local-ai, multi-agent-collaboration, multi-agent-system
- **Revisión editorial:** fecha `2026-12-10` · confianza **62/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Varios agentes trabajando en tu Mac.
- **Resumen:** Meldwork es una app de escritorio local-first para macOS donde varios agentes que ya usas trabajan como un equipo sobre un mismo objetivo, con alcance y permisos acotados, decisiones humanas en el bucle y entregables que quedan en tu máquina. Está pensada para quien ya tiene agentes instalados y quiere coordinarlos sin reenviar contexto ni empalmar salidas a mano.
- **Frente a Grok Bot:** Frente a Grok Bot y los equipos de agentes persistentes de 2026, Meldwork iguala la coordinación entre agentes y las aprobaciones, pero al quedarse en un workspace local sobre agentes externos, sin computadora persistente en la nube, rutinas ni trabajo desatendido, está un escalón por debajo del estado del arte.
- **Nota de verificación:** Revisión previa + README: app de escritorio local-first donde varios agentes trabajan juntos. Sin evidencia de rutinas o apps GUI.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 68 | 15% | 10.20 |
| **Autonomía** | `autonomia` | 62 | 15% | 9.30 |
| **Computadora** | `computadora` | 73 | 15% | 10.95 |
| **Memoria** | `memoria` | 60 | 10% | 6.00 |
| **Rutinas** | `rutinas` | 55 | 10% | 5.50 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 90 | 10% | 9.00 |
| **Producto** | `producto` | 59 | 15% | 8.85 |
| **Grok Score Total** | `total` | **68.80** | **100%** | **Tier B** (+1.20 puntos para Tier A) |

#### ADN Grok Bot (40/100) y Evidencia Documental Verificada

- ❌ **Identidad** (`identidad`, peso 10):
  - “Zcode remains before Pi Agent with its official logo and native default configuration; WorkBuddy can reuse a configured desktop model selected in Meldwork.” — https://github.com/Ryder-Sun/Meldwork#readme
  - “<p align="center"> <img src="frontend/public/logos/meldwork-readme-banner-en.png" alt="Meldwork README banner" width="100%"> </p> <p align="center"> <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a> </p> # Meldwork — Let Agents collaborate to move tasks forward **Set the goal.” — https://ryder-sun.github.io/Meldwork/
  - “Once you choose the participants, goal, context, and permissions, Agents in Auto Discussion can build on each other's work, request contributions or reviews, and advance the task within the authorized scope.” — https://github.com/Ryder-Sun/Meldwork#readme
- ✅ **Computadora propia** (`computadora`, peso 18):
  - “Is A local-first desktop workspace for multi-Agent collaboration.” — https://ryder-sun.github.io/Meldwork/
  - “The [desktop guide](desktop/README.md) contains the current adapter, installation, provider, and capability matrix.” — https://github.com/Ryder-Sun/Meldwork#readme
  - “Desktop and frontend regression checks passed 1,700 and 379 tests respectively.” — https://github.com/Ryder-Sun/Meldwork#readme
- ❌ **Memoria** (`memoria`, peso 10):
  - “**Scope** the goal, working directory, context, attachments, Skills, knowledge sources, and permissions.” — https://github.com/Ryder-Sun/Meldwork#readme
  - “Once you choose the participants, goal, context, and permissions, Agents in Auto Discussion can build on each other's work, request contributions or reviews, and advance the task within the authorized scope.” — https://github.com/Ryder-Sun/Meldwork#readme
  - “## Revisit the process and continue the work Meldwork keeps task context, Agent replies, run state, and deliverables locally so you can see how work progressed, where it stalled, and what needs attention next.” — https://ryder-sun.github.io/Meldwork/
- ❌ **Rutinas** (`rutinas`, peso 16):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Apps reales** (`apps`, peso 14):
  - “Approved Agent Connectors can be added through the Agent Connector SDK.” — https://ryder-sun.github.io/Meldwork/
  - “Approved Agent Connectors can be added through the Agent Connector SDK; custom executables use the desktop custom-Agent path.” — https://ryder-sun.github.io/Meldwork/
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “Workflow Modes In a run How it differs FAQ Download V1.0.9 中 / EN Workflow Modes In a run How it differs FAQ Download V1.0.9 LOCAL-FIRST · MULTI-AGENT COLLABORATION Set the Goal.” — https://ryder-sun.github.io/Meldwork/
  - “Meldwork is a local-first multi-Agent collaboration workspace .” — https://ryder-sun.github.io/Meldwork/
  - “Meldwork is a local-first multi-Agent collaboration workspace for research, analysis, writing, planning, review, and implementation.” — https://ryder-sun.github.io/Meldwork/
- ✅ **Aprobaciones** (`aprobaciones`, peso 10):
  - “Once you choose the participants, goal, context, and permissions, Agents in Auto Discussion can build on each other's work, request contributions or reviews, and advance the task within the authorized scope.” — https://github.com/Ryder-Sun/Meldwork#readme
  - “You do not need to direct every round, but you still set the goal, grant permissions, and make key decisions.” — https://github.com/Ryder-Sun/Meldwork#readme
  - “Missing information, permission requests, or tradeoffs may require your input.” — https://github.com/Ryder-Sun/Meldwork#readme
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “Local-first describes where Meldwork stores and coordinates work; it does not promise that an Agent's model provider is offline.” — https://github.com/Ryder-Sun/Meldwork#readme
  - “Not fully offline — a selected Agent may send prompts to its own CLI provider.” — https://ryder-sun.github.io/Meldwork/
  - “Local-first describes where Meldwork stores and coordinates the work; it does not mean the model runs offline.” — https://ryder-sun.github.io/Meldwork/

#### Fortalezas

- Colaboración multi-agente real: la Auto Discussion permite que los agentes construyan sobre el trabajo ajeno, pidan contribuciones o revisiones y avancen la tarea dentro del alcance autorizado.
- Modelo de permisos y human-in-the-loop: alcance por tarea, escrituras en el workspace opt-in, solicitudes de permiso y decisiones clave reservadas al usuario.
- Local-first y trazabilidad: historial de colaboración, estado de ejecución y entregables se guardan localmente, de modo que el trabajo se puede revisar y retomar.
- Entrada multimodal local (documentos, imágenes, audio, video, PDF y archivos de código) y soporte de Skills y fuentes de conocimiento en la misma ejecución.

#### Carencias y Riesgos

- No aporta el motor de agente: depende de las herramientas de agente ya instaladas en el Mac, así que sin ellas no hay capacidad propia.
- Solo Apple silicon macOS y sin runtime en la nube: no sigue trabajando con el portátil cerrado, no tiene rutinas programadas ni opera apps reales con sesión iniciada.
- Proyecto de unos tres meses con todas las versiones en pre-release 1.0.x y sin evidencia de tests ni de despliegues empresariales; la memoria es de estado de ejecución, no memoria acumulada por agente.
- Ecosistema pequeño y cerrado: no se documentan plugins, MCP ni integraciones más allá de los agentes locales que el usuario tenga instalados.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [Meldwork-V1.0.9](https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.9) · **Fecha:** 2026-11-02 (hace 38 días)
- **Estado:** estable · **Releases en 90 días:** 5 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Impacto en la ficha:** Revisión 2026-12-10: sin nuevas releases desde Meldwork-V1.0.9 (2026-11-02); se mantiene sin cambios.
- **Extracto de notas de release:** Meldwork V1.0.9 预览版 本版本适用于 Apple 芯片 macOS。安装包使用 ad-hoc 临时签名，尚未使用 Apple Developer ID 签名或公证；首次打开时，macOS 可能需要在“系统设置 → 隐私与安全性”中选择“仍要打开”。 更新 自动讨论根据原生 Agent 的明确完成信号结束发言，所有参与者须认可同一版交付物后才结束。 改进本地 Agent 认证状态，正确识别 CLI 仅在标准错误中报告的认证失败；修复知识库图标资源，并精简启动页面文案。 真实六 Agent 无限轮讨论在九轮后完成，六方认可同一候选交付物，文件哈希一致。此次版本验证包括 1,700 项桌面测试、379 项前端测试、13 项官网测试、构建与安装包完整性检查。 已知限制 安装 CLI 不代表模型连接已验证。OpenClaw 的隔离环境可能无法使用现有原生配置；WorkBuddy CLI 可能需要单独登录；Zcode 需要有效的原生提供方凭据。 ZGCI smart-router-v2 已通过 Zcode 临时配置实测，但本版本不会自动写入或部署该提供方配置。 下载 DMG 安装，或下载 ZIP 解压； SHA256SUMS.txt 可用于校验文件完整性。 English Apple silicon macOS preview. The artifacts are ad-hoc signed and are not Apple Developer ID signed or notarized. On first launch, macOS may require Open Anyway in System Settings → Privacy &amp; Security . Unlimited Auto Discussion completes native turns on explicit completion and requires all participants to approve the same delivery version. A real
- **Historial reciente de releases:**
  - `Meldwork-V1.0.9` (2026-11-02) _(pre-release)_ — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.9
  - `Meldwork-V1.0.8` (2026-10-27) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.8
  - `Meldwork-V1.0.7` (2026-10-27) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.7
  - `Meldwork-V1.0.6` (2026-10-18) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.6
  - `Meldwork-V1.0.5` (2026-09-17) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.5
  - `Meldwork-V1.0.4` (2026-09-01) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.4
  - `Meldwork-V1.0.3` (2026-08-18) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.3
  - `Meldwork-V1.0.2` (2026-08-17) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.2
  - `Meldwork-V1.0.1` (2026-08-12) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Meldwork-V1.0.1
  - `Release-V1.0.0` (2026-08-11) — https://github.com/Ryder-Sun/Meldwork/releases/tag/Release-V1.0.0

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/Ryder-Sun/Meldwork) · consultado 2026-12-10
- [Web oficial](https://ryder-sun.github.io/Meldwork/) · consultado 2026-12-10
- [README](https://github.com/Ryder-Sun/Meldwork#readme) · consultado 2026-12-10
- [Releases](https://github.com/Ryder-Sun/Meldwork/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/ryder-sun-meldwork) · consultado 2026-12-10

---

### #32 · zhayujie/CowAgent (Tier B · 68.45/100 · ADN 22/100)

#### Metadatos clave

- **Slug:** `zhayujie-cowagent`
- **Ranking:** #32 de 33
- **Categoría:** Bot personal (`personal`)
- **Generación:** sesion 2024
- **Maker:** zhayujie
- **Lenguaje principal:** Python
- **Repositorio GitHub:** https://github.com/zhayujie/CowAgent
- **Web oficial:** https://cowagent.ai
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/zhayujie-cowagent
- **Licencia:** `MIT` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Medio (`moderate`)
- **Madurez:** Released (`released`)
- **Plataformas:** Web · Linux
- **Canales:** WhatsApp · Telegram · Discord · Web
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 48,303 estrellas · 10,462 forks · 61 issues abiertos · creado `2022-08-07` · último push `2026-12-10T14:53:35Z`
- **Topics GitHub:** ai, ai-agent, ai-agents, chatgpt-on-wechat, claude, claude-code, codex, cowagent, deepseek, harness, llm, mcp, multi-agent, openai, openclaw, personal-agent, skills
- **Revisión editorial:** fecha `2026-12-10` · confianza **66/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Asistente con canales y memoria.
- **Resumen:** Asistente personal open source con canales de mensajería, memoria, skills y soporte multiagente. Está pensado para usuarios que quieren un asistente propio en WeChat y otras apps.
- **Frente a Grok Bot:** Es el veterano de los asistentes multi-canal, superado en autonomía por NanoClaw y en alcance por Grok Bot.
- **Nota de verificación:** Revisión previa + README: asistente personal con canales de mensajería, memoria, skills y soporte multiagente. Sin evidencia de computadora GUI.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 70 | 15% | 10.50 |
| **Autonomía** | `autonomia` | 58 | 15% | 8.70 |
| **Computadora** | `computadora` | 55 | 15% | 8.25 |
| **Memoria** | `memoria` | 90 | 10% | 9.00 |
| **Rutinas** | `rutinas` | 55 | 10% | 5.50 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 55 | 10% | 5.50 |
| **Producto** | `producto` | 80 | 15% | 12.00 |
| **Grok Score Total** | `total` | **68.45** | **100%** | **Tier B** (+1.55 puntos para Tier A) |

#### ADN Grok Bot (22/100) y Evidencia Documental Verificada

- ❌ **Identidad** (`identidad`, peso 10):
  - “CowAgent - Open-Source Super AI Assistant CowAgent Docs Skills Blog Download GitHub Log in 48k 中文 Log in Console Open-Source Agent Harness Your Own Personal AI Agent Plans tasks proactively, uses tools, skills and MCP, and gets to know you over time through long-term memory, a knowledge base and self-evolution.” — https://cowagent.ai
  - “See [Personal Knowledge Base](https://docs.cowagent.ai/knowledge/index).” — https://github.com/zhayujie/CowAgent#readme
  - “**Personal knowledge base** complements the time-ordered memory by organizing structured knowledge **by topic**.” — https://github.com/zhayujie/CowAgent#readme
- ❌ **Computadora propia** (`computadora`, peso 18):
  - “Download Desktop App Try Online NEW View Source CLI install → 48k GitHub Stars 10+ Model Providers 10+ Channels Your browser doesn't support embedded video.” — https://cowagent.ai
  - “Tool System Built-in file I/O, terminal, browser, scheduler, memory retrieval, web search, and 10+ more tools — with native MCP integration.” — https://cowagent.ai
  - “### Tool System **Built-in tools** cover file I/O (`read` / `write` / `edit` / `ls`), terminal (`bash`), file sending (`send`), memory retrieval (`memory`), environment variables (`env_config`), web fetching (`web_fetch`), scheduling (`scheduler`), web search (`web_search`), vision (`vision`), and browser automation (`browser`).” — https://cowagent.ai
- ✅ **Memoria** (`memoria`, peso 10):
  - “It plans tasks proactively, uses tools, skills and MCP, and gets to know you over time through long-term memory, a knowledge base and self-evolution.” — https://github.com/zhayujie/CowAgent#readme
  - “CowAgent - Open-Source Super AI Assistant CowAgent Docs Skills Blog Download GitHub Log in 48k 中文 Log in Console Open-Source Agent Harness Your Own Personal AI Agent Plans tasks proactively, uses tools, skills and MCP, and gets to know you over time through long-term memory, a knowledge base and self-evolution.” — https://cowagent.ai
  - “Long-term Memory Three-tier architecture (context → daily → core) with automatic Deep Dream distillation and hybrid keyword + vector retrieval.” — https://cowagent.ai
- ❌ **Rutinas** (`rutinas`, peso 16):
  - “### Tool System **Built-in tools** cover file I/O (`read` / `write` / `edit` / `ls`), terminal (`bash`), file sending (`send`), memory retrieval (`memory`), environment variables (`env_config`), web fetching (`web_fetch`), scheduling (`scheduler`), web search (`web_search`), vision (`vision`), and browser automation (`browser`).” — https://cowagent.ai
  - “> **2026.09.10:** [v2.1.8](https://github.com/zhayujie/CowAgent/releases/tag/2.1.8) — Multi-Agent teams, manual scheduled task creation, context-usage visualization, new models and search providers, workspace file editing.” — https://github.com/zhayujie/CowAgent#readme
  - “> **2026.07.20:** [v2.1.4](https://github.com/zhayujie/CowAgent/releases/tag/2.1.4) — Desktop experience improvements, MCP OAuth authorization, Lark channel enhancements, scheduler improvements and data backup, new models.” — https://github.com/zhayujie/CowAgent#readme
- ❌ **Apps reales** (`apps`, peso 14):
  - “> **2026.06.01:** [v2.1.0](https://github.com/zhayujie/CowAgent/releases/tag/2.1.0) — Internationalization, new channels (Telegram, Discord, Slack, WeChat Customer Service), CLI interaction upgrades, streamlined one-line install, MCP Streamable HTTP support, new models (claude-opus-4-8, MiMo).” — https://github.com/zhayujie/CowAgent#readme
  - “Multi-Agent teams are available on the Web, the desktop client, and IM channel integrations.” — https://github.com/zhayujie/CowAgent#readme
  - “[email protected] Product CowAgent Cloud Desktop App Self-Host Skill Hub Resources Docs Quick Start Changelog Blog Community Discord Issues Enterprise © 2026 CowAgent.” — https://cowagent.ai
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “<br/> ## 👥 Multi-Agent Team Create a team of Agents, each with its own memory, capabilities, knowledge, and workspace.” — https://cowagent.ai
  - “Multi-Agent teams are available on the Web, the desktop client, and IM channel integrations.” — https://github.com/zhayujie/CowAgent#readme
  - “<img src="https://cdn.jsdelivr.net/gh/zhayujie/cowagent-assets@main/screenshots/en/agent-team-overview.png" alt="CowAgent Multi-Agent Team" width="800"/> > See [Agent Team](https://docs.cowagent.ai/multi-agent/team) for details.” — https://cowagent.ai
- ❌ **Aprobaciones** (`aprobaciones`, peso 10):
  - “> **2026.08.20:** [v2.1.7](https://github.com/zhayujie/CowAgent/releases/tag/2.1.7) — Multiple workspaces, session-level permission modes, task notifications, desktop improvements, plus new model support.” — https://github.com/zhayujie/CowAgent#readme
  - “> **2026.07.29:** [v2.1.5](https://github.com/zhayujie/CowAgent/releases/tag/2.1.5) — Workspace with file preview, core tool improvements (file search, write-time validation, background commands), context compaction (`/compact`), one-click prompt optimization, security hardening.” — https://github.com/zhayujie/CowAgent#readme
  - “Self-Evolution Reviews conversations automatically to improve skills, follow up on unfinished tasks, and consolidate memory and knowledge.” — https://cowagent.ai
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “Plug in any major LLM provider, run it 24/7 on your computer or server, and reach it from the web and all major IM platforms.” — https://github.com/zhayujie/CowAgent#readme
  - “**[Open the cloud console](https://cloud.cowagent.ai)** to create a dedicated instance with built-in models, online 24/7.” — https://github.com/zhayujie/CowAgent#readme
  - “> **2026.07.29:** [v2.1.5](https://github.com/zhayujie/CowAgent/releases/tag/2.1.5) — Workspace with file preview, core tool improvements (file search, write-time validation, background commands), context compaction (`/compact`), one-click prompt optimization, security hardening.” — https://github.com/zhayujie/CowAgent#readme

#### Fortalezas

- Cuatro años de recorrido, 48,303 estrellas y despliegue en un comando
- Multi-canal, multi-modelo y multiagente con memoria y skills
- Comunidad y documentación maduras, con releases frecuentes

#### Carencias y Riesgos

- Arquitectura de chat clásica en Python, más lenta que runtimes nuevos
- Sin computadora persistente ni operación de apps de escritorio
- Modernidad limitada frente a los agentes de 2026 con contenedores propios

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [2.3.0](https://github.com/zhayujie/CowAgent/releases/tag/2.3.0) · **Fecha:** 2026-11-26 (hace 14 días)
- **Estado:** reciente · **Releases en 90 días:** 6 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** 2.3.0: nueva app móvil nativa para iOS, Android y HarmonyOS (ejecución local en el teléfono o conexión remota a CowAgent en escritorio/servidor).
- **Impacto en la ficha:** Sube a 68.45 B (+0.45): Producto 77→80 por la llegada de la app móvil nativa.
- **Extracto de notas de release:** 🌐 English | 中文 📱 Mobile App CowAgent now has a mobile app for iOS, Android, and HarmonyOS, on both phones and tablets. The app works in two ways: run the Agent directly on your phone, or connect to CowAgent on a computer or server. The app is in public beta. On iOS, install it through TestFlight; on Android, download the APK directly; on HarmonyOS, install it through the invitation test in Huawei AppGallery. The official release is coming to app stores soon. Scan the code on the download page to install. Give it a try, and share issues or suggestions through GitHub Issues . Run on your phone : the app includes the full Agent core, so no computer or server is needed. Once a model is configured, chat, skills, memory, the knowledge base, and scheduled tasks are all available, with data stored locally on the phone. Connect to other devices : scan a pairing QR code to connect to CowAgent on
- **Historial reciente de releases:**
  - `2.3.0` (2026-11-26) — https://github.com/zhayujie/CowAgent/releases/tag/2.3.0
  - `2.2.2` (2026-10-30) — https://github.com/zhayujie/CowAgent/releases/tag/2.2.2
  - `2.2.1` (2026-10-14) — https://github.com/zhayujie/CowAgent/releases/tag/2.2.1
  - `2.2.0` (2026-09-30) — https://github.com/zhayujie/CowAgent/releases/tag/2.2.0
  - `2.1.9` (2026-09-14) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.9
  - `2.1.8` (2026-09-11) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.8
  - `2.1.7` (2026-08-21) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.7
  - `2.1.6` (2026-08-12) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.6
  - `2.1.5` (2026-07-29) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.5
  - `2.1.4` (2026-07-20) — https://github.com/zhayujie/CowAgent/releases/tag/2.1.4

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/zhayujie/CowAgent) · consultado 2026-12-10
- [Web oficial](https://cowagent.ai) · consultado 2026-12-10
- [README](https://github.com/zhayujie/CowAgent#readme) · consultado 2026-12-10
- [Releases](https://github.com/zhayujie/CowAgent/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/zhayujie-cowagent) · consultado 2026-12-10

---

### #33 · 777genius/agent-teams-ai (Tier B · 63.35/100 · ADN 22/100)

#### Metadatos clave

- **Slug:** `777genius-agent-teams-ai`
- **Ranking:** #33 de 33
- **Categoría:** Equipo (`teams`)
- **Generación:** sesion 2024
- **Maker:** 777genius
- **Lenguaje principal:** TypeScript
- **Repositorio GitHub:** https://github.com/777genius/agent-teams-ai
- **Web oficial:** https://agentteams.live
- **Dossier en GitHub:** https://github.com/Hyugomon/radar-agentes/tree/main/research/777genius-agent-teams-ai
- **Licencia:** `AGPL-3.0` (**Tipo:** Open source)
- **Modelo de precio:** `free` · **Uso / Precio:** Gratis
- **Detalle de uso (personal vs. business / costos):** Código abierto + tus modelos
- **Dificultad de setup:** Fácil (`easy`)
- **Madurez:** Beta (`beta`)
- **Plataformas:** macOS · Windows · Linux
- **Canales:** Chat
- **Modelos compatibles:** BYOK / multi-modelo
- **Estadísticas GitHub:** 2,630 estrellas · 421 forks · 50 issues abiertos · creado `2026-02-21` · último push `2026-12-10T23:51:11Z`
- **Topics GitHub:** agent-orchestration, agent-teams, agent-to-agent, ai-agents, claude, claude-code, codex, coding-agent, cursor, developer-tools, electron, github-copilot, kiro, llm, mcp-server, multi-agent, multi-agent-systems, openai, opencode, typescript
- **Revisión editorial:** fecha `2026-12-10` · confianza **72/100**

#### Descripción, Veredicto y Comparación con Grok Bot

- **Tagline:** Equipos de agentes con roles.
- **Resumen:** App de escritorio gratuita (Electron/TypeScript) para montar equipos de agentes con roles y un tablero kanban: los agentes toman tareas, se mensajean entre ellos y se revisan el trabajo mientras tú das órdenes de alto nivel. Envuelve Claude Code, Codex, OpenCode, Cursor, Grok, Copilot y más de 300 modelos, y se dirige a quien quiere una 'empresa de IA' sin programar.
- **Frente a Grok Bot:** Es un orquestador de equipos de agentes competente y muy activo, por encima de la media de los wrappers de CLIs, pero queda un escalón por debajo de la clase Grok Bot al carecer de runtime persistente en la nube, rutinas, aprobaciones y entrada en apps reales.
- **Nota de verificación:** Revisión previa + README: app de escritorio para montar equipos de agentes con roles y un líder. Sin evidencia de rutinas o computadora completa.

#### Desglose de Puntuación (8 Dimensiones)

| Dimensión | Clave | Nota (0–100) | Peso | Aporte ponderado |
|---|---|---:|---:|---:|
| **Capacidad** | `capacidad` | 73 | 15% | 10.95 |
| **Autonomía** | `autonomia` | 60 | 15% | 9.00 |
| **Computadora** | `computadora` | 55 | 15% | 8.25 |
| **Memoria** | `memoria` | 60 | 10% | 6.00 |
| **Rutinas** | `rutinas` | 55 | 10% | 5.50 |
| **Equipo** | `equipo` | 90 | 10% | 9.00 |
| **Confianza** | `confianza` | 55 | 10% | 5.50 |
| **Producto** | `producto` | 61 | 15% | 9.15 |
| **Grok Score Total** | `total` | **63.35** | **100%** | **Tier B** (+6.65 puntos para Tier A) |

#### ADN Grok Bot (22/100) y Evidencia Documental Verificada

- ✅ **Identidad** (`identidad`, peso 10):
  - “- **Built-in code editor** — edit project files with Git support without leaving the app - **Branch strategy** - choose per teammate at launch: use the main checkout or run selected agents in their own git worktree.” — https://agentteams.live
  - “</details> <details> <summary><strong>What happens if an agent gets stuck?</strong></summary> <br /> Send a direct message to course-correct, or open the teammate status to inspect diagnostics and restart the agent.” — https://agentteams.live
  - “Agent Teams also has a nudge system: the app can send a short control message when there is a clear reason to wake an agent up, such as after a known rate-limit cooldown, when a teammate has not synced with its current task or review, or when progress appears stalled.” — https://github.com/777genius/agent-teams-ai#readme
- ❌ **Computadora propia** (`computadora`, peso 18):
  - “Terminal Run commands in a visual terminal workspace with team and local shells, persistent history, autocomplete, and terminal settings.” — https://agentteams.live
  - “Desktop alerts, sounds, click-to-focus, and webhooks.” — https://github.com/777genius/agent-teams-ai#readme
  - “Desktop platform coverage is about native app/CLI support only; web and mobile are excluded.” — https://github.com/777genius/agent-teams-ai#readme
- ❌ **Memoria** (`memoria`, peso 10):
  - “The lead will automatically create a fully described task and attach your files directly to the task for complete context.” — https://github.com/777genius/agent-teams-ai#readme
  - “View token usage, context-window share, and estimated cost by category.” — https://github.com/777genius/agent-teams-ai#readme
  - “- **Team member stats** — global performance statistics per member - **Attach code context** — reference files or snippets in messages, like in Cursor.” — https://agentteams.live
- ❌ **Rutinas** (`rutinas`, peso 16):
  - Sin evidencia documental directa en las fuentes revisadas.
- ❌ **Apps reales** (`apps`, peso 14):
  - “It exposes the current Electron renderer through the local Chrome DevTools Protocol endpoint on `127.0.0.1:9222`, avoiding window-selection ambiguity when packaged or other Electron apps are also open.” — https://agentteams.live
  - “Do not start a browser/web dev server for normal development; that path is limited and is not the supported way to run agent teams locally.” — https://github.com/777genius/agent-teams-ai#readme
- ✅ **Coordinación** (`coordinacion`, peso 12):
  - “For coding and broader project work.</sub> <sub>Check also: - [universal-agent-plugins](https://universal-agent-plugins.com) - Multi-agent CLI to install, update, repair, and remove Agent Plugins 1.0 and Agent Skills across Codex/ChatGPT, Claude, Cursor, Gemini, Copilot, Qoder, Pi, OpenCode, and more.” — https://agentteams.live
  - “And when you have a lot of teammates, you need a good way to organize and manage them.” — https://github.com/777genius/agent-teams-ai#readme
  - “Sure, you can set up something similar with regular Claude, but keeping track of everything without a proper frontend is difficult, and we are targeting precisely this multi-agent use case.” — https://github.com/777genius/agent-teams-ai#readme
- ❌ **Aprobaciones** (`aprobaciones`, peso 10):
  - “04 Stay in the Loop Jump in with comments, approvals, direct messages, or quick actions.” — https://agentteams.live
  - “SDK for universal plugins (hooks, detect, install/manage) - [review-router-ai](https://github.com/777genius/review-router-ai) - Free, open source CodeRabbit.” — https://agentteams.live
  - “Powerfull AI code review that runs inside your CI/CD (privacy) using your Claude/Codex/other subscription accounts (pool)/API.” — https://github.com/777genius/agent-teams-ai#readme
- ❌ **Desatendido** (`desatendido`, peso 10):
  - “Give agents distinct roles, let them work autonomously in parallel, and coordinate across team boundaries.” — https://agentteams.live

#### Fortalezas

- Orquestación multi-agente real: equipos con roles, mensajería agente-a-agente, revisión por pares y tablero kanban como plano de control.
- Cobertura de proveedores excepcional (300+ modelos, 200+ proveedores, modelos gratuitos sin auth) y reutilización de los mejores coding agents en vez de reimplementarlos.
- Proyecto muy vivo: 12 releases en 90 días (v2.18.6), CI, 2,630 estrellas, 396 forks y Discord activo; app de escritorio instalable sin escribir código.
- Se dirige en lenguaje natural de alto nivel (eres 'el jefe'), lo que lo mantiene del lado del producto y no del framework.

#### Carencias y Riesgos

- No hay computadora persistente propia por agente: todo corre en tu escritorio local y depende de los CLIs/credenciales que tú conectas.
- Sin rutinas por horario o evento, sin aprobaciones antes de acciones irreversibles y sin operación de apps reales: no sigue trabajando con el portátil cerrado.
- No demuestra memoria acumulada por agente ni sandbox aislado; el estado es el tablero y el historial de tareas.
- Capa Electron pesada sobre agentes de terceros: el rendimiento y el coste real dependen del proveedor elegido, y AGPL-3.0 limita su adopción comercial.

#### Última Release Revisada y Actividad Reciente

- **Último tag:** [v2.19.0](https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0) · **Fecha:** 2026-11-25 (hace 15 días)
- **Estado:** reciente · **Releases en 90 días:** 10 · **Fuente:** `releases.atom` · **Revisado:** `2026-12-10`
- **Qué trae:** v2.19.0: nueva página Attention para ver tareas y mensajes sin leer de todos los equipos + plantillas de equipo importables/exportables.
- **Impacto en la ficha:** Sube a 63.35 B (+0.30): Producto 59→61.
- **Extracto de notas de release:** What's New Find tasks and unread messages across all teams on the new Attention page, with a header indicator. Create, edit, import, and export your own team templates, or use built-in templates (big thanks to @hassanbht ) Connect external AI agents to the running desktop app with guided setup. Route notifications by event to Telegram, Discord, Slack, Microsoft Teams, Google Chat, or custom HTTPS webhooks. Choose review flow settings New teams keep tasks and conversations separate for each project by default. Existing teams retain their shared history. Traditional Chinese (Taiwan) is now available (thanks @keepinmind2054 🙏🏼) Fixes Prevent unwanted console windows when Windows teammates run commands. Fix startup failures when launching OpenCode teammates on Linux. Prevent Settings crashes while provider model statuses refresh. Reuse only the correct Git worktree when restarting a teamma
- **Historial reciente de releases:**
  - `v2.19.0` (2026-11-25) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0
  - `v2.18.7` (2026-11-11) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.7
  - `v2.18.6` (2026-11-05) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.6
  - `v2.18.5` (2026-11-04) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.5
  - `v2.18.4` (2026-10-27) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.4
  - `v2.18.3` (2026-10-26) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.3
  - `v2.18.2` (2026-10-25) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.2
  - `v2.18.1` (2026-10-25) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.1
  - `v2.18.0` (2026-10-24) — https://github.com/777genius/agent-teams-ai/releases/tag/v2.18.0
  - `release-tooling-v2.17.10-windows-resume-ota` (2026-10-09) — https://github.com/777genius/agent-teams-ai/releases/tag/release-tooling-v2.17.10-windows-resume-ota

#### Fuentes Oficiales Consultadas

- [Repositorio GitHub](https://github.com/777genius/agent-teams-ai) · consultado 2026-12-10
- [Web oficial](https://agentteams.live) · consultado 2026-12-10
- [README](https://github.com/777genius/agent-teams-ai#readme) · consultado 2026-12-10
- [Releases](https://github.com/777genius/agent-teams-ai/releases) · consultado 2026-12-10
- [Dossier de investigación](https://github.com/Hyugomon/radar-agentes/tree/main/research/777genius-agent-teams-ai) · consultado 2026-12-10

---

## 4. Índices Rápidos para Consulta

### 4.1 Agrupación por Tier

- **Tier S (≥ 80 pts · 15 repos):**
  - #1 **elie222/rakazo** — 87.80 pts · ADN 100
  - #2 **rerun-build/rerun** — 87.30 pts · ADN 100
  - #3 **agentes-chat/agentes-chat** — 86.90 pts · ADN 100
  - #4 **leepokai/Codync** — 85.50 pts · ADN 100
  - #5 **NousResearch/hermes-agent** — 85.50 pts · ADN 100
  - #6 **vicotrbb/cubebot** — 85.50 pts · ADN 100
  - #7 **milind-soni/OpenMausBot** — 85.15 pts · ADN 100
  - #8 **Anil-matcha/suparagent** — 85.10 pts · ADN 100
  - #9 **cosmicstack-labs/mercury-agent** — 82.40 pts · ADN 86
  - #10 **makecindy/cindy** — 82.05 pts · ADN 100
  - #11 **nanocoai/nanoclaw** — 81.40 pts · ADN 86
  - #12 **clawboo/clawboo** — 81.00 pts · ADN 100
  - #13 **microclaw/microclaw** — 80.90 pts · ADN 86
  - #14 **modelflare-ai/AnyModelBot** — 80.40 pts · ADN 88
  - #15 **ForeactLabs/OpenExecutive** — 80.25 pts · ADN 82
- **Tier A (≥ 70 pts · 15 repos):**
  - #16 **Orkas-AI/Orkas** — 79.90 pts · ADN 66
  - #17 **nightly-labs/openbot** — 79.30 pts · ADN 90 · ⚠️ Source-available (Gratis personal · Pago business)
  - #18 **swk-tools/threebot** — 78.30 pts · ADN 90
  - #19 **agentscope-ai/QwenPaw** — 78.05 pts · ADN 100
  - #20 **ai-timon/timon** — 77.80 pts · ADN 100
  - #21 **androoAGI/starnet** — 77.45 pts · ADN 86
  - #22 **rowboatlabs/rowboat** — 77.30 pts · ADN 58
  - #23 **opencrabs/opencrabs** — 77.05 pts · ADN 76
  - #24 **Fei-Craft/DS-Bot** — 74.85 pts · ADN 74
  - #25 **nano-muse/nanoMuse** — 74.65 pts · ADN 72
  - #26 **openBitFun/OpenBitFun** — 73.90 pts · ADN 78
  - #27 **rome-os/rome** — 73.35 pts · ADN 62
  - #28 **AKamaly/CludeGods** — 73.20 pts · ADN 88
  - #29 **netease-youdao/LobsterAI** — 71.85 pts · ADN 46
  - #30 **agentvivekkumar/dontbemichael** — 70.15 pts · ADN 60
- **Tier B (≥ 60 pts · 3 repos):**
  - #31 **Ryder-Sun/Meldwork** — 68.80 pts · ADN 40
  - #32 **zhayujie/CowAgent** — 68.45 pts · ADN 22
  - #33 **777genius/agent-teams-ai** — 63.35 pts · ADN 22

### 4.2 Agrupación por Categoría

- **Equipos (`teams`) (22 repos):**
  - #1 **elie222/rakazo** (S, 87.80 pts, ADN 100)
  - #2 **rerun-build/rerun** (S, 87.30 pts, ADN 100)
  - #3 **agentes-chat/agentes-chat** (S, 86.90 pts, ADN 100)
  - #4 **leepokai/Codync** (S, 85.50 pts, ADN 100)
  - #6 **vicotrbb/cubebot** (S, 85.50 pts, ADN 100)
  - #7 **milind-soni/OpenMausBot** (S, 85.15 pts, ADN 100)
  - #8 **Anil-matcha/suparagent** (S, 85.10 pts, ADN 100)
  - #9 **cosmicstack-labs/mercury-agent** (S, 82.40 pts, ADN 86)
  - #10 **makecindy/cindy** (S, 82.05 pts, ADN 100)
  - #11 **nanocoai/nanoclaw** (S, 81.40 pts, ADN 86)
  - #12 **clawboo/clawboo** (S, 81.00 pts, ADN 100)
  - #15 **ForeactLabs/OpenExecutive** (S, 80.25 pts, ADN 82)
  - #16 **Orkas-AI/Orkas** (A, 79.90 pts, ADN 66)
  - #17 **nightly-labs/openbot** (A, 79.30 pts, ADN 90)
  - #19 **agentscope-ai/QwenPaw** (A, 78.05 pts, ADN 100)
  - #20 **ai-timon/timon** (A, 77.80 pts, ADN 100)
  - #21 **androoAGI/starnet** (A, 77.45 pts, ADN 86)
  - #22 **rowboatlabs/rowboat** (A, 77.30 pts, ADN 58)
  - #24 **Fei-Craft/DS-Bot** (A, 74.85 pts, ADN 74)
  - #30 **agentvivekkumar/dontbemichael** (A, 70.15 pts, ADN 60)
  - #31 **Ryder-Sun/Meldwork** (B, 68.80 pts, ADN 40)
  - #33 **777genius/agent-teams-ai** (B, 63.35 pts, ADN 22)
- **Bots personales (`personal`) (6 repos):**
  - #13 **microclaw/microclaw** (S, 80.90 pts, ADN 86)
  - #14 **modelflare-ai/AnyModelBot** (S, 80.40 pts, ADN 88)
  - #18 **swk-tools/threebot** (A, 78.30 pts, ADN 90)
  - #25 **nano-muse/nanoMuse** (A, 74.65 pts, ADN 72)
  - #28 **AKamaly/CludeGods** (A, 73.20 pts, ADN 88)
  - #32 **zhayujie/CowAgent** (B, 68.45 pts, ADN 22)
- **Agentes generales (`general`) (5 repos):**
  - #5 **NousResearch/hermes-agent** (S, 85.50 pts, ADN 100)
  - #23 **opencrabs/opencrabs** (A, 77.05 pts, ADN 76)
  - #26 **openBitFun/OpenBitFun** (A, 73.90 pts, ADN 78)
  - #27 **rome-os/rome** (A, 73.35 pts, ADN 62)
  - #29 **netease-youdao/LobsterAI** (A, 71.85 pts, ADN 46)

### 4.3 Repositorios con ADN Grok Bot completo (12 repos con 100/100 · 8/8 pilares)

- #1 **elie222/rakazo** — 87.80 pts (Tier S, `Apache-2.0`)
- #2 **rerun-build/rerun** — 87.30 pts (Tier S, `AGPL-3.0`)
- #3 **agentes-chat/agentes-chat** — 86.90 pts (Tier S, `AGPL-3.0`)
- #4 **leepokai/Codync** — 85.50 pts (Tier S, `Apache-2.0`)
- #5 **NousResearch/hermes-agent** — 85.50 pts (Tier S, `MIT`)
- #6 **vicotrbb/cubebot** — 85.50 pts (Tier S, `Apache-2.0`)
- #7 **milind-soni/OpenMausBot** — 85.15 pts (Tier S, `Apache-2.0`)
- #8 **Anil-matcha/suparagent** — 85.10 pts (Tier S, `Apache-2.0`)
- #10 **makecindy/cindy** — 82.05 pts (Tier S, `Apache-2.0`)
- #12 **clawboo/clawboo** — 81.00 pts (Tier S, `MIT`)
- #19 **agentscope-ai/QwenPaw** — 78.05 pts (Tier A, `Apache-2.0`)
- #20 **ai-timon/timon** — 77.80 pts (Tier A, `AGPL-3.0`)

### 4.4 Repositorios con aviso negativo de licencia / uso comercial (1 repos)

- #17 **nightly-labs/openbot** — 79.30 pts (Tier A) · Licencia `PolyForm-Noncommercial-1.0.0` (Source-available) · **Gratis personal · Pago business**: Punto negativo — Licencia source-available (PolyForm Noncommercial 1.0.0, no es open source OSI): gratuito (€0) solo para uso personal, estudio o fines no comerciales. La promoción gratuita laboral venció el 2026-12-01: usar OpenBot en el trabajo o en empresa exige licencia comercial de pago activa (Starter €10/mes 1 usuario, Team €25/mes 2 usuarios + €10.80/extra, o Enterprise >25). Solo versiones ≤ 0.1.11 siguen bajo Apache-2.0.
