import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  const body = await readBody(event)

  if (!body.name || !body.capacity || !body.schedule) {
    throw createError({ statusCode: 400, message: 'Nombre, capacidad y horario son requeridos' })
  }

  if (body.capacity < 1) {
    throw createError({ statusCode: 400, message: 'La capacidad debe ser mayor a cero' })
  }

  const space = await prisma.space.create({
    data: {
      name: body.name,
      description: body.description || '',
      capacity: body.capacity,
      schedule: body.schedule,
    },
  })

  return space
})
