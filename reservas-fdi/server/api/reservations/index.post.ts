import prisma from '~/server/utils/prisma'
import { getAuthUser } from '~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const user = getAuthUser(event)
  const body = await readBody(event)
  const { spaceId, date, startTime, endTime, attendees } = body

  if (!spaceId || !date || !startTime || !endTime || !attendees) {
    throw createError({ statusCode: 400, message: 'Faltan campos requeridos' })
  }
  if (attendees < 1) {
    throw createError({ statusCode: 400, message: 'El número de asistentes debe ser mayor a cero' })
  }

  const reservation = await prisma.$transaction(async (tx) => {
    const space = await tx.space.findUnique({ where: { id: spaceId } })
    if (!space || !space.active) {
      throw createError({ statusCode: 404, message: 'Espacio no encontrado' })
    }
    if (attendees > space.capacity) {
      throw createError({
        statusCode: 400,
        message: `El espacio tiene capacidad máxima de ${space.capacity} personas`,
      })
    }

    const conflict = await tx.reservation.findFirst({
      where: {
        spaceId,
        date,
        status: 'confirmada',
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    })
    if (conflict) {
      throw createError({ statusCode: 409, message: 'El horario seleccionado ya está reservado' })
    }

    return tx.reservation.create({
      data: {
        userId: user.userId,
        spaceId,
        date,
        startTime,
        endTime,
        attendees,
        status: 'confirmada',
      },
    })
  })

  setResponseStatus(event, 201)
  return reservation
})
