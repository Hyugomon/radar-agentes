<template>
  <article>
    <div class="block" style="margin-top: 18px">
      <div class="callout">
        <b>#{{ agent.rank }}</b> del ranking · <b>{{ agent.catLabel }}</b> · Grok Score
        <b>{{ agent.total.toFixed(1) }}/100</b>. {{ meta.ranking_rule }}
      </div>
    </div>

    <div v-if="agent.licenseWarning || (agent.licenseType && agent.licenseType !== 'Open source')" class="block" style="margin-top: 12px">
      <div class="callout callout--warn">
        <b>⚠️ Punto negativo · Licencia y uso ({{ agent.licenseType }} · {{ agent.license }}):</b>
        {{ agent.licenseWarning || agent.priceNote }}
      </div>
    </div>

    <div class="block">
      <h3>Qué es</h3>
      <p class="verdict-summary">{{ agent.summary }}</p>
      <p v-if="agent.comparison" class="lede" style="margin-top: 10px">
        <b>{{ agent.review ? 'Perfil, rutinas y control' : 'Frente a Grok Bot' }}</b> · {{ agent.comparison }}
      </p>
    </div>

    <div v-if="agent.last_release || agent.release_note || agent.review" class="block">
      <h3>Última publicación y cambios</h3>
      <div class="datagrid">
        <div>
          <span>Versión</span>
          <b>
            <a v-if="agent.last_release_tag && agent.last_release_url" :href="agent.last_release_url" target="_blank" rel="noopener">
              {{ agent.last_release_tag }}
            </a>
            <template v-else>{{ agent.last_release_tag || 'Sin publicación en GitHub' }}</template>
          </b>
        </div>
        <div>
          <span>Fecha</span>
          <b>{{ agent.last_release || '—' }}</b>
        </div>
        <div>
          <span>Estado</span>
          <b><span class="tag" :class="statusClass(agent.release_status)">{{ agent.release_status || '—' }}</span></b>
        </div>
        <div><span>Releases 90 d</span><b>{{ agent.releases_90 ?? '—' }}</b></div>
      </div>
      <p v-if="agent.review?.version === agent.last_release_tag && agent.review?.pre" class="lede">
        <span class="tag tag--warn">Preliminar</span>
        <a v-if="agent.review.stable" :href="agent.review.stable.url" target="_blank" rel="noopener">
          Última estable localizada · {{ agent.review.stable.tag }} ↗
        </a>
        <span v-else>Sin versión estable identificada en el historial consultado.</span>
      </p>
      <div v-if="agent.release_highlight" class="callout" style="margin-top: 10px">
        <b>Qué trae:</b> {{ agent.release_highlight }}
      </div>
      <p v-if="agent.release_impact" class="lede" style="margin-top: 8px"><b>Impacto en la ficha:</b> {{ agent.release_impact }}</p>
      <p v-else-if="agent.release_note" class="lede" style="margin-top: 8px">{{ agent.release_note.slice(0, 360) }}{{ agent.release_note.length > 360 ? '…' : '' }}</p>
      <p class="tiny" style="margin-top: 8px">
        Revisado {{ agent.release_checked_at || agent.judged_day }} ·
        {{ agent.release_source || 'Repositorio' }}
      </p>
    </div>

    <section v-if="agent.review" class="block">
      <h3>Por qué recibe estas notas</h3>
      <p class="lede">
        Código de <a :href="agent.review.commit" target="_blank" rel="noopener">{{ agent.review.ref }} · {{ agent.review.sha.slice(0, 8) }} ↗</a>
        del {{ agent.review.commitDate }}. La primera nota corresponde al {{ agent.review.previous.day }}.
      </p>
      <div class="review-grid">
        <div v-for="d in meta.rubric" :key="d.key" class="review-axis">
          <div class="kvrow">
            <b>{{ d.label }}</b>
            <span>{{ agent.review.previous.dimensions[d.key] }} → <b>{{ value(d.key) }}</b></span>
          </div>
          <p>{{ agent.review.findings[d.key].text }}</p>
          <a :href="agent.review.findings[d.key].url" target="_blank" rel="noopener">
            {{ agent.review.findings[d.key].file.split('/').pop() }} · L{{ agent.review.findings[d.key].line }} ↗
          </a>
        </div>
      </div>
      <h3 style="margin-top: 20px">Experiencias y reportes públicos</h3>
      <div v-for="r in agent.review.reports" :key="r.url" class="review-report">
        <a :href="r.url" target="_blank" rel="noopener">{{ r.label }} ↗</a>
        <span v-if="r.date" class="tiny"> · {{ r.date }} · {{ r.state }} al corte</span>
        <p>{{ r.note }}</p>
      </div>
      <p v-if="!hasReview" class="lede">No encontramos una reseña externa con suficiente detalle de uso. La confianza editorial refleja esa limitación.</p>
      <p class="tiny">Revisión estática de una muestra del código. Los reportes individuales pueden corresponder a otras versiones.</p>
    </section>

    <div class="block">
      <h3>Cómo sale la puntuación</h3>
      <p class="lede">Nota × peso de cada dimensión. La suma es exactamente el Grok Score guardado; nada se estima en el navegador.</p>
      <table class="calc">
        <thead>
          <tr><th>Dimensión</th><th class="num">Nota</th><th class="num">Peso</th><th class="num">Aporte</th><th /></tr>
        </thead>
        <tbody>
          <tr v-for="d in dimensions" :key="d.key">
            <td class="dim-name">{{ d.label }}<small>{{ d.hint }}</small></td>
            <td class="num"><b>{{ value(d.key) }}</b></td>
            <td class="num muted">{{ Math.round(d.weight * 100) }}%</td>
            <td class="num"><b>{{ (value(d.key) * d.weight).toFixed(2) }}</b></td>
            <td><div class="micro"><b :style="{ width: value(d.key) + '%', background: dimColor(value(d.key)) }" /></div></td>
          </tr>
          <tr class="total">
            <td>Grok Score</td><td /><td />
            <td class="num">{{ agent.total.toFixed(2) }}</td>
            <td class="tiny">{{ agent.next_tier ? `faltan ${agent.delta_next?.toFixed(2)} para ${agent.next_tier}` : 'el listón' }}</td>
          </tr>
        </tbody>
      </table>
      <div class="ladder">
        <div v-for="t in meta.tiers" :key="t.name" class="rung" :class="{ here: t.name === agent.tier }">
          <b>{{ t.name }}</b>≥ {{ t.floor }}
        </div>
      </div>
    </div>

    <div class="block">
      <h3>ADN Grok Bot · {{ Math.round(agent.agency) }}/{{ agent.agency_max }}</h3>
      <p class="lede">Cada pieza requiere respaldo en el código o en la documentación. Las casillas sin marcar indican evidencia insuficiente.</p>
      <div class="pillars">
        <div v-for="p in agent.pillars_detail" :key="p.key" class="pillar" :class="p.on ? 'on' : 'off'">
          <span class="pillar__mark">{{ p.on ? '✓' : '✕' }}</span>
          <div>
            <div class="pillar__t">{{ p.label }}</div>
            <div class="pillar__h">{{ p.hint }}</div>
          </div>
          <span class="pillar__w">{{ p.weight }}</span>
        </div>
      </div>
      <div class="callout" style="margin-top: 10px">
        {{ agent.pillars_detail.filter(p => p.on).length }} de {{ agent.pillars_detail.length }} piezas ·
        <b>ADN {{ Math.round(agent.agency) }}</b>
        {{ agent.agency >= 85 ? '· bot persistente muy completo' : agent.agency >= 65 ? '· bot persistente con piezas claras' : '· más asistente que bot autónomo' }}
      </div>
    </div>

    <div class="block">
      <h3>Balance de la revisión</h3>
      <div v-if="agent.strengths?.length">
        <div class="lede" style="color: var(--good); font-weight: 800">Fortalezas</div>
        <ul class="verdict-list up">
          <li v-for="(s, i) in agent.strengths" :key="i">{{ s }}</li>
        </ul>
      </div>
      <div v-if="agent.weaknesses?.length" style="margin-top: 12px">
        <div class="lede" style="color: var(--bad); font-weight: 800">Carencias</div>
        <ul class="verdict-list down">
          <li v-for="(s, i) in agent.weaknesses" :key="i">{{ s }}</li>
        </ul>
      </div>
      <p class="tiny" style="margin-top: 10px">Confianza del veredicto: <b>{{ agent.confidence }}</b>/100 · revisado {{ agent.judged_day }}.</p>
    </div>

    <div class="block">
      <h3>Ficha del repositorio</h3>
      <div class="datagrid">
        <div><span>Maker</span><b>{{ agent.maker }}</b></div>
        <div><span>Uso / Precio</span><b>{{ agent.priceLabel }}</b></div>
        <div><span>Personal / Business</span><b>{{ agent.priceNote }}</b></div>
        <div><span>Setup</span><b>{{ agent.setupLabel }}</b></div>
        <div><span>Licencia</span><b>{{ agent.license || 'Propietaria' }}</b></div>
        <div>
          <span>Tipo de licencia</span>
          <b>
            <span class="tag" :class="agent.licenseType && agent.licenseType !== 'Open source' ? 'tag--warn' : 'tag--open'">
              {{ agent.licenseType || 'Open source' }}
            </span>
          </b>
        </div>
        <div><span>Madurez</span><b>{{ agent.maturityLabel }}</b></div>
        <div><span>Modelos</span><b>{{ agent.models }}</b></div>
        <div><span>Canales</span><b>{{ agent.channels.join(' · ') || '—' }}</b></div>
        <div><span>Plataformas</span><b>{{ agent.platforms.join(' · ') || '—' }}</b></div>
      </div>
    </div>

    <div class="block">
      <h3>Fuentes</h3>
      <p class="lede">Versiones, archivos de código y referencias públicas utilizados en la evaluación.</p>
      <div class="sources">
        <a v-for="s in agent.sources" :key="s.url" :href="s.url" target="_blank" rel="noopener" class="source">
          <span>{{ s.label }}</span>
          <span class="tiny">{{ host(s.url) }} ↗</span>
        </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{ agent: any; meta: any }>()

const dims = computed(() => props.meta.dimensions as any[])
const dimensions = computed(() => dims.value)
const hasReview = computed(() => props.agent.review?.reports.some((r: { kind: string }) => r.kind === 'review'))

function value(key: string) { return Number(props.agent.dimensions?.[key] || 0) }
function dimColor(v: number) { return v >= 80 ? 'var(--good)' : v >= 65 ? 'var(--accent)' : v >= 45 ? 'var(--t-D)' : 'var(--bad)' }
function statusClass(status: string) {
  if (status === 'activo') return 'tag--open'
  if (status === 'reciente') return 'tag--gold'
  if (status === 'parado' || status === 'app cerrada') return 'tag--warn'
  return ''
}
function host(url: string) {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url }
}
</script>

<style scoped>
.review-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 255px), 1fr)); gap: 12px; }
.review-axis, .review-report { font-size: 13px; line-height: 1.55; overflow-wrap: anywhere; }
.review-axis { background: var(--panel-2); border: 1px solid var(--line-2); border-radius: 12px; padding: 14px; }
.review-axis .kvrow { padding: 0; font-variant-numeric: tabular-nums; }
.review-axis p, .review-report p { margin: 6px 0; color: var(--ink-2); }
.review-axis a { font-size: 12px; }
.review-report { border-left: 2px solid var(--line); padding-left: 12px; margin-bottom: 12px; }
.datagrid b, .source { overflow-wrap: anywhere; }
</style>
