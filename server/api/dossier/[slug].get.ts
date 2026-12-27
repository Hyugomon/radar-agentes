import { dossierFor } from '../../../scripts/agent-dossier.mjs'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug') || ''
  if (!/^[a-z0-9-]+$/.test(slug)) throw createError({ statusCode: 404 })
  const { groups, meta } = await getRadar()
  const agent = groups.ready.find(a => a.slug === slug)
  if (!agent) throw createError({ statusCode: 404, statusMessage: 'Dossier no encontrado' })
  setResponseHeader(event, 'Cache-Control', 'no-store')
  setResponseHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  setResponseHeader(event, 'Content-Disposition', 'attachment; filename="' + slug + '.md"')
  return dossierFor(agent, meta)
})
