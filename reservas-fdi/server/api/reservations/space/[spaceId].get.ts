import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  getAuthUser(event)
  const spaceId = Number(getRouterParam(event, 'spaceId'))

  const reservations = await prisma.reservation.findMany({
    where: { spaceId, status: 'confirmada' },
    include: { user: { select: { name: true } } },
    orderBy: { date: 'asc' },
  })

  return reservations.map((r) => ({
    id: r.id,
    title: `Reservado por ${r.user.name}`,
    start: `${r.date}T${r.startTime}`,
    end: `${r.date}T${r.endTime}`,
    attendees: r.attendees,
    userId: r.userId,
  }))
})
