import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))

  const space = await prisma.space.findUnique({ where: { id } })
  if (!space) {
    throw createError({ statusCode: 404, message: 'Espacio no encontrado' })
  }

  await prisma.space.update({
    where: { id },
    data: { active: false },
  })

  return { message: 'Espacio desactivado' }
})
