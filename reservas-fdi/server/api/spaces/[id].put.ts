import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody(event)

  const space = await prisma.space.findUnique({ where: { id } })
  if (!space) {
    throw createError({ statusCode: 404, message: 'Espacio no encontrado' })
  }

  if (body.capacity !== undefined && body.capacity < 1) {
    throw createError({ statusCode: 400, message: 'La capacidad debe ser mayor a cero' })
  }

  const updated = await prisma.space.update({
    where: { id },
    data: {
      name: body.name ?? space.name,
      description: body.description ?? space.description,
      capacity: body.capacity ?? space.capacity,
      schedule: body.schedule ?? space.schedule,
      active: body.active ?? space.active,
    },
  })

  return updated
})
