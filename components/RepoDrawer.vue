<template>
  <Teleport to="body">
    <div class="scrim" :class="{ 'is-open': !!slug }" @click="$emit('close')" />
    <aside class="drawer" :class="{ 'is-open': !!slug }" :aria-hidden="!slug">
      <template v-if="data">
        <div class="drawer__head">
          <button class="close-x" @click="$emit('close')" aria-label="Cerrar">✕</button>
          <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 8px">
            <span class="tier tier--lg" :class="`tier--${data.agent.tier}`">{{ data.agent.tier }}</span>
            <div>
              <h2 style="font-size: 21px; margin: 0">{{ data.agent.full_name }}</h2>
              <div class="tiny">{{ data.agent.maker }} · {{ data.agent.catLabel }} · confianza editorial {{ data.agent.confidence }}</div>
            </div>
            <div style="margin-left: auto; text-align: right">
              <div style="font-size: 24px; font-weight: 900">{{ data.agent.total.toFixed(2) }}</div>
              <div class="tiny">Grok Score</div>
            </div>
          </div>
          <div style="display: flex; gap: 6px; flex-wrap: wrap">
            <span v-if="data.agent.licenseType && data.agent.licenseType !== 'Open source'" class="tag tag--warn">⚠️ {{ data.agent.licenseType }} · {{ data.agent.priceLabel }}</span>
            <a v-if="data.agent.website" class="tag" :href="data.agent.website" target="_blank" rel="noopener">Web ↗</a>
            <a v-if="data.agent.repo" class="tag" :href="data.agent.repo" target="_blank" rel="noopener">Repo ↗</a>
            <a v-if="data.agent.researchUrl" class="tag" :href="data.agent.researchUrl" target="_blank" rel="noopener">Dossier ↓</a>
            <NuxtLink class="tag" :to="`/agente/${data.agent.slug}`" @click="$emit('close')">Ficha completa →</NuxtLink>
            <NuxtLink class="tag" :to="`/versus?retador=${data.agent.slug}`" @click="$emit('close')">⚔️ Versus</NuxtLink>
          </div>
        </div>
        <div class="drawer__body">
          <AgentDetail :agent="data.agent" :meta="data.meta" />
        </div>
      </template>
      <div v-else-if="slug" class="drawer__body" style="padding-top: 40px">
        <p class="muted">Cargando ficha…</p>
      </div>
    </aside>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{ slug: string }>()
defineEmits<{ close: [] }>()

const data = ref<any>(null)

watch(() => props.slug, async (slug, _, onCleanup) => {
  if (!slug) return
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  document.body.style.overflow = 'hidden'
  data.value = null
  try {
    data.value = await $fetch('/api/agent/' + slug, { signal: controller.signal })
  } catch (error) {
    if (!controller.signal.aborted) {
      document.body.style.overflow = ''
      throw error
    }
  }
}, { immediate: true })

watch(() => props.slug, (slug) => {
  if (!slug) document.body.style.overflow = ''
})

onUnmounted(() => { document.body.style.overflow = '' })
</script>
