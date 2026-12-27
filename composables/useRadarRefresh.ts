/** Comprueba la versión ligera. Solo descarga de nuevo los datos si cambiaron. */
export function useRadarRefresh(
  version: () => string | undefined,
  refresh: () => Promise<unknown>,
  enabled: () => boolean = () => true
) {
  let timer: ReturnType<typeof setInterval>
  let checking = false
  let active = false

  async function check() {
    if (!active || checking || document.hidden || !enabled()) return
    checking = true
    try {
      const latest = await $fetch('/api/agents-version', { retry: 0, timeout: 9000 })
      if (active && latest.version && latest.version !== version() && enabled()) await refresh()
    } catch {
      // La vista actual sigue disponible. Se vuelve a consultar en el próximo intervalo.
    } finally {
      checking = false
    }
  }

  onMounted(() => {
    active = true
    timer = setInterval(check, 10000)
    document.addEventListener('visibilitychange', check)
  })
  onBeforeUnmount(() => {
    active = false
    clearInterval(timer)
    document.removeEventListener('visibilitychange', check)
  })
}
