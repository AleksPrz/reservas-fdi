import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  getAuthUser(event)
  const id = Number(getRouterParam(event, 'id'))

  const space = await prisma.space.findUnique({ where: { id } })
  if (!space) {
    throw createError({ statusCode: 404, message: 'Espacio no encontrado' })
  }

  return space
})
