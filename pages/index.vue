<template>
  <div>
    <section class="hero container">
      <div class="hero__grid">
        <div>
          <span class="eyebrow">◎ Radar 2026 · código público</span>
          <h1>Los agentes que <em>de verdad</em> trabajan por ti</h1>
          <p class="lead">
            Compara agentes y bots que puedes instalar o autoalojar. El listón es
            <b>Grok Bot</b>, un producto cerrado: identidad propia, computadora, memoria, rutinas y
            aprobaciones. Aquí ves qué tan cerca está cada repo y qué le falta.
          </p>
          <div class="hero__cta">
            <a href="#ranking" class="btn btn--primary">Ver el ranking</a>
            <NuxtLink to="/versus" class="btn btn--violet">⚔️ Iniciar un versus</NuxtLink>
            <NuxtLink to="/metodologia" class="btn btn--ghost">Cómo se califica</NuxtLink>
          </div>
          <div class="hero__proof">
            <span><b>{{ counts.ready || 0 }}</b> repos</span>
            <span><b>{{ counts.personal || 0 }}</b> bots personales</span>
            <span><b>{{ counts.teams || 0 }}</b> equipos</span>
            <span><b>{{ topTiers }}</b> en S</span>
          </div>
        </div>

        <aside v-if="reference" class="benchmark">
          <div class="benchmark__eyebrow">EL LISTÓN · {{ reference.score }}/100</div>
          <div class="benchmark__top">
            <span class="benchmark__avatar">GB</span>
            <div style="min-width: 0">
              <b>{{ reference.name }}</b>
              <small>{{ reference.maker }} · producto cerrado</small>
            </div>
            <span class="tier tier--SS">SS</span>
          </div>
          <p class="benchmark__text">
            No compite: es el estándar. Varios bots con nombre que comparten una computadora,
            memoria, skills, rutinas y aprobaciones. Todo lo demás se mide contra esto.
          </p>
          <ul class="benchmark__list">
            <li v-for="p in meta.pillars" :key="p.key">
              <span>✓</span>{{ p.label }}
            </li>
          </ul>
          <a :href="reference.url" target="_blank" rel="noopener" class="btn btn--ghost btn--sm" style="width: 100%; justify-content: center">
            Ver la documentación oficial ↗
          </a>
        </aside>
      </div>
    </section>

    <section class="container" style="padding-top: 8px">
      <div class="manifesto">
        <div>
          <span class="eyebrow">EVIDENCIA</span>
          <h2>Qué respalda cada nota</h2>
          <p>
            Contrastamos versiones con el código y buscamos experiencias de uso. Cada ficha distingue
            las reseñas de los reportes técnicos e indica qué falta por comprobar. Señalamos las licencias con condiciones especiales.
          </p>
        </div>
        <div class="manifesto__badges">
          <span class="tag tag--warn">Grok Bot: referencia cerrada</span>
          <span class="tag">Fuera del ranking</span>
          <span v-for="x in meta.excluded.slice(0, 8)" :key="x" class="tag">{{ x }}</span>
        </div>
      </div>
    </section>

    <section class="container" style="padding-top: 26px">
      <div class="shortlist">
        <div class="shortlist__head">
          <div>
            <span class="eyebrow">POR DIMENSIÓN</span>
            <h2>Quién destaca en cada tarea</h2>
          </div>
          <p class="muted">Cada tarjeta muestra la mejor nota en esa dimensión. En caso de empate se usa el orden general.</p>
        </div>
        <div class="shortlist__grid">
          <NuxtLink
            v-for="pick in shortlist"
            :key="pick.key"
            :to="`/agente/${pick.agent.slug}`"
            class="shortlist__card"
          >
            <div class="shortlist__top">
              <span class="tiny">{{ pick.label }}</span>
              <span class="tier" :class="`tier--${pick.agent.tier}`">{{ pick.agent.tier }}</span>
            </div>
            <b>{{ pick.agent.full_name }}</b>
            <p>{{ pick.agent.tagline }}</p>
            <div class="shortlist__bottom">
              <span class="shortlist__score">{{ pick.agent.dimensions[pick.key] }}<small>/100</small></span>
              <span class="tiny">{{ pick.agent.license }} · {{ pick.agent.setupLabel }}</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section id="ranking" class="container" style="padding-top: 30px">
      <div class="panel">
        <div class="panel__head">
          <div>
            <span class="eyebrow">Ranking · {{ reviewDates }}</span>
            <h2 style="font-size: 20px; margin-top: 8px">Agentes y bots con código público</h2>
          </div>
          <div class="spacer" />
          <div class="chips">
            <button
              v-for="f in filters"
              :key="f.key"
              class="chip"
              :class="{ 'is-active': filter === f.key }"
              @click="filter = f.key"
            >
              {{ f.label }}
            </button>
          </div>
        </div>

        <div class="filters">
          <label class="search">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
            <input v-model="q" type="search" placeholder="Buscar repo, maker, licencia…" />
          </label>
          <div class="chips" aria-label="Orden por dimensión">
            <button class="chip" :class="{ 'is-active': sort === 'rank' }" @click="sort = 'rank'; dir = 1">General</button>
            <button v-for="d in meta.rubric" :key="d.key" class="chip" :class="{ 'is-active': sort === d.key }"
              :aria-pressed="sort === d.key" @click="setSort(d.key)">
              {{ d.label }}{{ sort === d.key ? (dir > 0 ? ' ↑' : ' ↓') : '' }}
            </button>
          </div>
          <div class="chips">
            <button
              v-for="t in ['ALL', 'SS', 'S', 'A', 'B', 'C']"
              :key="t"
              class="chip"
              :class="{ 'is-active': tier === t }"
              @click="tier = t"
            >
              {{ t === 'ALL' ? 'Todos' : t }}
            </button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="ranking">
            <thead>
              <tr>
                <th v-for="col in columns" :key="col.key" :class="{ sorted: sort === col.key }" @click="setSort(col.key)">
                  {{ col.label }}<span v-if="sort === col.key">{{ dir > 0 ? ' ▲' : ' ▼' }}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="a in visible" :key="a.slug" @click="open(a.slug)">
                <td class="rank-num">{{ a.rank }}</td>
                <td><span class="tier" :class="`tier--${a.tier}`">{{ a.tier }}</span></td>
                <td>
                  <div class="repo-name">
                    {{ a.full_name }}
                    <span class="tag">{{ a.catLabel }}</span>
                    <span v-if="a.licenseType && a.licenseType !== 'Open source'" class="tag tag--warn">⚠️ {{ a.licenseType }}</span>
                  </div>
                  <div class="repo-desc">{{ a.tagline }} — {{ a.summary }}</div>
                  <div class="axis-values">
                    <span v-for="d in meta.rubric" :key="d.key" :class="{ selected: sort === d.key }">
                      {{ d.label }} <b>{{ a.dimensions[d.key] }}</b>
                    </span>
                  </div>
                  <div class="dims" :title="dimTitle(a)">
                    <i v-for="d in dims" :key="d.key"><b :style="{ width: Math.max(0, Math.min(100, a.dimensions?.[d.key] || 0)) + '%', background: dimColor(a.dimensions?.[d.key] || 0) }" /></i>
                  </div>
                </td>
                <td class="num score-cell"><b>{{ a.total.toFixed(2) }}</b><div class="tiny">Grok Score</div>
                  <div v-if="a.previous_total != null" class="tiny">Antes {{ a.previous_total.toFixed(2) }}</div>
                </td>
                <td class="num">{{ Math.round(a.agency) }}</td>
                <td>
                  <span class="tag" :class="{ 'tag--warn': a.licenseType && a.licenseType !== 'Open source' }">{{ a.license || '—' }}</span>
                  <div class="tiny" :style="a.licenseType && a.licenseType !== 'Open source' ? 'color: var(--warn)' : ''">
                    {{ a.licenseType && a.licenseType !== 'Open source' ? a.priceLabel : (a.licenseType || 'Open source') }}
                  </div>
                </td>
                <td>{{ a.setupLabel }}</td>
                <td class="num deltatier">{{ a.next_tier ? `+${a.delta_next.toFixed(1)} → ${a.next_tier}` : '—' }}</td>
              </tr>
              <tr v-if="!visible.length">
                <td colspan="8" class="empty">Ningún repo coincide con el filtro.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p class="tiny" style="margin: 12px 2px 0">
        {{ visible.length }} de {{ counts.ready || 0 }} repos ({{ counts.open ?? counts.ready }} abiertos{{ counts.sourceAvailable ? ` · ${counts.sourceAvailable} con aviso de licencia` : '' }}). La columna # indica la posición general.
        Haz clic en una fila para ver la ficha completa, las fuentes y el dossier.
      </p>
    </section>

    <section class="container" style="padding-top: 28px">
      <div class="panel explainer">
        <div>
          <span class="eyebrow">CÓMO LEERLO</span>
          <h3>Grok Score no es “me gusta más”</h3>
          <p>
            Es una nota de 0 a 100 contra el estándar de Grok Bot: 15 % capacidad, 15 % autonomía,
            15 % uso de PC, 10 % memoria, 10 % rutinas, 10 % bots y equipo, 10 % control y permisos y 15 % interfaz.
            El <b>ADN</b> marca las 8 piezas que separan un bot de un chat con herramientas.
          </p>
        </div>
        <NuxtLink to="/metodologia" class="btn">Ver la rúbrica completa →</NuxtLink>
      </div>
    </section>

    <RepoDrawer :key="data?.version" :slug="selected" @close="selected = ''" />
  </div>
</template>

<script setup lang="ts">
const { data, refresh } = await useFetch('/api/agents')
useRadarRefresh(() => data.value?.version, refresh)
if (!data.value) throw createError({ statusCode: 502, statusMessage: 'Sin datos' })

const counts = computed(() => data.value?.counts || {})
const meta = computed(() => data.value!.meta)
const dims = computed(() => meta.value.dimensions)
const ready = computed(() => (data.value?.groups.ready || []) as any[])
const reference = computed(() => meta.value.reference)
const topTiers = computed(() => ready.value.filter(a => ['SS', 'S'].includes(a.tier)).length)

const reviewDates = computed(() => {
  const days = ready.value.map(a => a.judged_day).filter(Boolean).sort()
  if (!days.length) return String(data.value?.generated_at).slice(0, 10)
  return days[0] === days.at(-1) ? days[0] : days[0] + ' – ' + days.at(-1)
})

const filters = [
  { key: 'ALL', label: 'Todos' },
  { key: 'PERSONAL', label: 'Bots personales' },
  { key: 'TEAMS', label: 'Equipos' },
  { key: 'GENERAL', label: 'Agentes generales' }
]
const filter = ref('ALL')
const q = ref('')
const tier = ref('ALL')
const sort = ref('rank')
const dir = ref(1)
const selected = ref('')
watch(ready, rows => { if (selected.value && !rows.some(a => a.slug === selected.value)) selected.value = '' })

const shortlist = computed(() => (meta.value.rubric || []).map(({ key, label }: { key: string; label: string }) => ({
  key, label,
  agent: ready.value.reduce((best, row) => !best || row.dimensions[key] > best.dimensions[key] ? row : best, null)
})).filter((pick: any) => pick.agent))

const columns = [
  { key: 'rank', label: '#' },
  { key: 'tier', label: 'Tier' },
  { key: 'full_name', label: 'Repo' },
  { key: 'total', label: 'Grok Score' },
  { key: 'agency', label: 'ADN' },
  { key: 'license', label: 'Licencia' },
  { key: 'setupLabel', label: 'Setup' },
  { key: 'delta_next', label: 'Le falta' }
]

function setSort(key: string) {
  if (sort.value === key) dir.value *= -1
  else { sort.value = key; dir.value = key === 'rank' || key === 'full_name' ? 1 : -1 }
}

function matchesFilter(a: any) {
  if (filter.value === 'PERSONAL') return a.category === 'personal'
  if (filter.value === 'TEAMS') return a.category === 'teams'
  if (filter.value === 'GENERAL') return a.category === 'general'
  return true
}

const visible = computed(() => {
  const list = [...ready.value]
  const needle = q.value.trim().toLowerCase()
  const filtered = list.filter(a => {
    if (!matchesFilter(a)) return false
    if (tier.value !== 'ALL' && a.tier !== tier.value) return false
    if (!needle) return true
    return [a.full_name, a.repo, a.summary, a.tagline, a.maker, a.catLabel, a.license, a.licenseType, a.priceLabel, a.priceNote, a.models, a.platforms?.join(' ')]
      .join(' ').toLowerCase().includes(needle)
  })
  return filtered.sort((a, b) => {
    const x = a[sort.value] ?? a.dimensions[sort.value]
    const y = b[sort.value] ?? b.dimensions[sort.value]
    if (typeof x === 'string' || typeof y === 'string') return String(x).localeCompare(String(y)) * dir.value
    return ((x ?? -1e9) - (y ?? -1e9)) * dir.value
  })
})

function dimColor(v: number) { return v >= 80 ? 'var(--good)' : v >= 65 ? 'var(--accent)' : v >= 45 ? 'var(--t-D)' : 'var(--bad)' }
function dimTitle(a: any) {
  return dims.value.map((d: any) => `${d.label}: ${a.dimensions?.[d.key] || 0}`).join(' · ')
}
function open(slug: string) { selected.value = slug }

useHead({
  title: 'Ranking de agentes que trabajan por ti',
  meta: [
    { name: 'description', content: `Ranking de ${counts.value.ready} repositorios con código público medidos contra Grok Bot: identidad, computadora, memoria, rutinas y aprobaciones. Sin frameworks ni productos cerrados.` }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Ranking de Agentes IA',
        numberOfItems: ready.value.length,
        itemListElement: ready.value.slice(0, 20).map((a: any, i: number) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: a.full_name,
          url: `${useRuntimeConfig().public.siteUrl}/agente/${a.slug}`
        }))
      })
    }
  ]
})
</script>

<style scoped>
.axis-values { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 7px; font-size: 11.5px; color: var(--ink-2); }
.axis-values b { font-variant-numeric: tabular-nums; }
.axis-values .selected { color: var(--accent); font-weight: 750; }
.shortlist__card { min-width: 0; overflow-wrap: anywhere; }
</style>
