<template>
  <div v-if="agent" class="container">
    <div class="agent-hero">
      <div class="crumbs">
        <NuxtLink to="/">Ranking</NuxtLink> <span>/</span> <span>{{ agent.catLabel }}</span>
      </div>
      <div class="agent-hero__grid">
        <div>
          <h1 class="agent-title">{{ agent.full_name }}</h1>
          <p class="muted" style="font-size: 16px; max-width: 720px">{{ agent.summary }}</p>
          <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-top: 14px">
            <span class="tag">{{ agent.catLabel }}</span>
            <span v-if="agent.licenseType && agent.licenseType !== 'Open source'" class="tag tag--warn">⚠️ {{ agent.licenseType }} · {{ agent.license }}</span>
            <span class="tag" :class="{ 'tag--warn': agent.licenseType && agent.licenseType !== 'Open source' }">{{ agent.priceLabel }}</span>
            <span class="tag">Setup {{ agent.setupLabel }}</span>
            <span class="tag">#{{ agent.rank }} del ranking</span>
            <a v-if="agent.website" class="tag" :href="agent.website" target="_blank" rel="noopener">Web ↗</a>
            <a v-if="agent.repo" class="tag" :href="agent.repo" target="_blank" rel="noopener">Repo ↗</a>
            <a v-if="agent.researchUrl" class="tag" :href="agent.researchUrl" target="_blank" rel="noopener">Dossier ↓</a>
            <NuxtLink class="tag" :to="`/versus?retador=${agent.slug}`">⚔️ Versus</NuxtLink>
          </div>
        </div>

        <aside class="panel score-card">
          <div class="gauge">
            <svg width="150" height="150" viewBox="0 0 150 150">
              <circle cx="75" cy="75" r="62" fill="none" stroke="var(--line)" stroke-width="12" />
              <circle
                cx="75" cy="75" r="62" fill="none" :stroke="ringColor" stroke-width="12"
                stroke-linecap="round" :stroke-dasharray="`${Math.PI * 2 * 62}`"
                :stroke-dashoffset="Math.PI * 2 * 62 * (1 - agent.total / 100)"
              />
            </svg>
            <div class="gauge__val">
              <b>{{ agent.total.toFixed(2) }}</b>
              <span>Grok Score</span>
            </div>
          </div>
          <span class="tier tier--lg" :class="`tier--${agent.tier}`">{{ agent.tier }}</span>
          <div class="kvrow"><span>ADN</span><b>{{ Math.round(agent.agency) }}/{{ agent.agency_max }}</b></div>
          <div class="kvrow"><span>Gap vs Grok</span><b>{{ gap.toFixed(1) }} pts</b></div>
          <div class="kvrow"><span>Confianza editorial</span><b>{{ agent.confidence }}/100</b></div>
          <div class="kvrow"><span>Siguiente tier</span><b>{{ agent.next_tier ? `${agent.next_tier} (−${agent.delta_next?.toFixed(1)})` : '—' }}</b></div>
        </aside>
      </div>
    </div>

    <div class="panel" style="padding: 22px 24px; margin-top: 18px">
      <AgentDetail :agent="agent" :meta="meta" />
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data, error, refresh } = await useFetch(`/api/agent/${route.params.slug}`)

if (error.value || !data.value) {
  throw createError({ statusCode: 404, statusMessage: 'Repo no encontrado', fatal: true })
}

useRadarRefresh(() => data.value?.version, async () => {
  await refresh()
  if (!data.value) await navigateTo('/')
})
const agent = computed(() => data.value?.agent)
const meta = computed(() => data.value?.meta)
const ringColor = computed(() => agent.value!.total >= 85 ? 'var(--good)' : agent.value!.total >= 65 ? 'var(--accent)' : 'var(--t-D)')
const gap = computed(() => Math.max(0, Number(meta.value.reference?.score || 0) - agent.value!.total))

const siteUrl = useRuntimeConfig().public.siteUrl
useHead(() => agent.value ? {
  title: `${agent.value!.full_name} — Tier ${agent.value!.tier} · ${agent.value!.total.toFixed(2)} Grok Score`,
  meta: [
    { name: 'description', content: `${agent.value!.full_name}: ${String(agent.value!.summary || agent.value!.tagline).slice(0, 155)}` },
    { property: 'og:title', content: `${agent.value!.full_name} — Tier ${agent.value!.tier}` },
    { property: 'og:description', content: `ADN ${Math.round(agent.value!.agency)}/100 · ${agent.value!.total.toFixed(2)} Grok Score en el Radar de Agentes IA.` },
    { property: 'og:url', content: `${siteUrl}/agente/${agent.value!.slug}` }
  ],
  link: [{ rel: 'canonical', href: `${siteUrl}/agente/${agent.value!.slug}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: agent.value!.full_name,
        description: agent.value!.summary || agent.value!.tagline,
        applicationCategory: 'BusinessApplication',
        operatingSystem: agent.value!.platforms?.join(', ') || 'Web',
        url: agent.value!.website,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: agent.value!.total,
          bestRating: 100,
          worstRating: 0,
          ratingCount: 1
        }
      })
    }
  ]
} : {})
</script>
