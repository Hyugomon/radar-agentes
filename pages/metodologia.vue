<template>
  <div class="container" style="padding-top: 40px">
    <span class="eyebrow">METODOLOGÍA · 2026</span>
    <h1 style="font-size: 38px; max-width: 980px; margin-top: 14px">Cómo calificamos a los agentes</h1>
    <p class="muted" style="font-size: 16px; max-width: 860px; margin-top: 12px">
      Comparamos agentes instalables con código público. Grok Bot sirve como referencia conceptual.
      Cada ficha enlaza la versión publicada, los archivos examinados y los reportes relevantes.
    </p>
    <section v-if="meta.rubric" class="panel" style="margin-top: 26px; padding: 22px 24px">
      <h2 style="font-size: 18px">Cómo interpretar las cuatro notas principales</h2>
      <p class="lede">Los intervalos orientan el juicio editorial. Dentro de cada tramo cuentan el alcance, la recuperación ante fallos y las limitaciones observadas. Un 85 no significa un 85 % de tareas completadas.</p>
      <div class="table-wrap">
        <table class="calc" style="min-width: 700px">
          <thead><tr><th>Dimensión</th><th v-for="band in meta.bands" :key="band">{{ band }}</th></tr></thead>
          <tbody>
            <tr v-for="r in meta.rubric" :key="r.key">
              <td class="dim-name">{{ r.label }}</td>
              <td v-for="level in r.levels" :key="level">{{ level }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="lede" style="margin-top: 14px">La comparación anterior incluye una nota de Producto más amplia y otra de Equipo. Ahora se evalúa directamente la interfaz y se distingue tener varios bots de poder delegar entre ellos. Las variaciones combinan estos criterios con los cambios del software.</p>
    </section>

    <div class="grid-2" style="margin-top: 26px">
      <div class="panel" style="padding: 22px 24px">
        <h2 style="font-size: 16px; margin-bottom: 10px">Qué entra y qué no</h2>
        <div class="callout" style="margin-bottom: 14px">
          <b>Entra:</b> repos open source con licencia OSI publicada que puedas instalar o autoalojar como
          bot, agente, asistente o equipo. Excepcionalmente pueden entrar repos <b>source-available</b> con
          código público (p. ej. PolyForm Noncommercial), <b>marcados con aviso negativo</b> sobre su licencia
          y condiciones de uso personal vs. business y penalizados en puntuación.
        </div>
        <div class="callout callout--warn" style="margin-bottom: 14px">
          <b>No entra:</b> productos cerrados como Grok Bot, Dots, Muse o Cue. Son la referencia, no
          competidores. Tampoco frameworks, SDKs, runtimes e infraestructura: LangChain, LangGraph,
          CrewAI, AutoGen, OpenAI Agents SDK y compañía no son agentes finales.
        </div>
        <div class="manifesto__badges" style="justify-content: flex-start; max-width: none">
          <span v-for="x in meta.excluded" :key="x" class="tag">{{ x }}</span>
        </div>

        <h2 style="font-size: 16px; margin: 22px 0 10px">Cómo revisamos cada proyecto</h2>
        <ol style="margin: 0; padding-left: 18px; color: var(--ink-2); font-size: 13.5px; line-height: 1.7">
          <li>Buscamos la última publicación del agente en GitHub. Distinguimos compilaciones preliminares, clientes auxiliares y etiquetas de código.</li>
          <li>Leemos una muestra de la implementación y enlazamos las líneas del commit examinado. Si se revisó la rama principal, puede incluir cambios posteriores a la publicación.</li>
          <li>Contrastamos reseñas y reportes públicos con la versión afectada y la respuesta del proyecto. Distinguimos la experiencia de un usuario de una propuesta o un informe de un colaborador.</li>
          <li>Asignamos ocho notas, calculamos su suma ponderada y usamos el ADN para desempatar. Las estrellas no dan puntos.</li>
        </ol>
        <h2 style="font-size: 16px; margin: 22px 0 10px">Confianza editorial</h2>
        <p class="lede">Partimos de 60 por la revisión estática con referencias. Sumamos 5 al examinar la publicación directamente, 10 por una reseña externa de uso y 10 por un reporte público sin afiliación declarada o 5 si procede de un colaborador. Esta cifra describe la cobertura de evidencia y queda fuera de la nota.</p>

        <h2 style="font-size: 16px; margin: 22px 0 10px">Escalera de tiers</h2>
        <div class="ladder">
          <div v-for="t in meta.tiers" :key="t.name" class="rung"><b>{{ t.name }}</b>≥ {{ t.floor }}</div>
        </div>

        <h2 style="font-size: 16px; margin: 22px 0 10px">Límites, dicho claro</h2>
        <ul style="margin: 0; padding-left: 18px; color: var(--ink-2); font-size: 13.5px; line-height: 1.7">
          <li v-for="(l, i) in meta.limits" :key="i">{{ l }}</li>
        </ul>
      </div>

      <div class="panel" style="padding: 22px 24px">
        <h2 style="font-size: 16px; margin-bottom: 10px">Dimensiones y pesos</h2>
        <p class="lede">Se mantienen los ocho pesos. Los permisos y el control forman parte de la nota. La confianza editorial se presenta aparte.</p>
        <table class="calc">
          <tbody>
            <tr v-for="d in meta.dimensions" :key="d.key">
              <td class="dim-name">{{ d.label }}<small>{{ d.hint }}</small></td>
              <td class="num"><b>{{ Math.round(d.weight * 100) }}%</b></td>
            </tr>
          </tbody>
        </table>

        <h2 style="font-size: 16px; margin: 22px 0 10px">ADN Grok Bot</h2>
        <p class="lede">Suman {{ meta.agency_max }}. Se marcan solo con evidencia; ante la duda, falso. No es lo mismo tener “memoria” en el marketing que recordar por bot.</p>
        <table class="calc">
          <tbody>
            <tr v-for="p in meta.pillars" :key="p.key">
              <td class="dim-name">{{ p.label }}<small>{{ p.hint }}</small></td>
              <td class="num"><b>{{ p.weight }}</b></td>
            </tr>
          </tbody>
        </table>

        <h2 style="font-size: 16px; margin: 22px 0 10px">Calibración 2026</h2>
        <div v-for="c in meta.calibration" :key="c.band" style="display: flex; gap: 12px; padding: 7px 0; border-bottom: 1px solid var(--line-2); font-size: 13px">
          <b style="color: var(--accent); min-width: 64px">{{ c.band }}</b>
          <span><b>{{ c.verdict }}</b> — {{ c.text }}</span>
        </div>

        <h2 style="font-size: 16px; margin: 22px 0 10px">Cobertura</h2>
        <div class="kvrow" style="padding: 6px 0; border-bottom: 1px solid var(--line-2)"><span>Total en ranking</span><b>{{ fmt(counts.ready) }}</b></div>
        <div class="kvrow" style="padding: 6px 0; border-bottom: 1px solid var(--line-2)"><span>Repos open source (OSI)</span><b>{{ fmt(counts.open ?? counts.ready) }}</b></div>
        <div v-if="counts.sourceAvailable" class="kvrow" style="padding: 6px 0; border-bottom: 1px solid var(--line-2)"><span>Con aviso de licencia</span><b>{{ fmt(counts.sourceAvailable) }}</b></div>
        <div class="kvrow" style="padding: 6px 0; border-bottom: 1px solid var(--line-2)"><span>Bots personales</span><b>{{ fmt(counts.personal) }}</b></div>
        <div class="kvrow" style="padding: 6px 0; border-bottom: 1px solid var(--line-2)"><span>Equipos</span><b>{{ fmt(counts.teams) }}</b></div>
        <div class="kvrow" style="padding: 6px 0; border-bottom: 1px solid var(--line-2)"><span>Agentes generales</span><b>{{ fmt(counts.general) }}</b></div>
      </div>
    </div>

    <div class="panel" style="padding: 22px 24px; margin-top: 24px">
      <h2 style="font-size: 16px; margin-bottom: 10px">El listón, en una frase</h2>
      <p class="muted" style="font-size: 14px; max-width: 920px">
        Grok Bot gana porque junta las piezas que casi nadie junta: varios bots con nombre, una computadora
        persistente con navegador y terminal, memoria, skills y rutinas, coordinación entre bots y
        aprobaciones antes de lo irreversible. Es cerrado y no entra al ranking; los repos open source se
        miden contra esa lista. Un repo puede ser mejor en una pieza —más barato, más abierto, más privado—
        pero si le falta la mitad del paquete, no es el listón.
      </p>
      <a href="https://docs.x.ai/grok-bot/overview" target="_blank" rel="noopener" class="btn" style="margin-top: 14px">Ver la documentación oficial de Grok Bot ↗</a>
    </div>
  </div>
</template>

<script setup lang="ts">
const { data, refresh } = await useFetch('/api/agents')
useRadarRefresh(() => data.value?.version, refresh)
const meta = computed(() => data.value!.meta)
const counts = computed(() => data.value?.counts || {})

function fmt(n: number) { return new Intl.NumberFormat('es-PE').format(n || 0) }

useHead({
  title: 'Metodología: cómo se califica a los agentes',
  meta: [{ name: 'description', content: 'Rúbrica de 8 dimensiones, 8 piezas del ADN Grok Bot y tiers. Revisión de código, versiones y experiencias públicas.' }]
})
</script>
