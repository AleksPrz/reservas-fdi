import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  getAuthUser(event)

  const spaces = await prisma.space.findMany({
    where: { active: true },
    orderBy: { name: 'asc' },
  })

  return spaces
})
