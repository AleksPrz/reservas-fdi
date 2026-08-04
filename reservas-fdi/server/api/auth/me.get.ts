import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const auth = getAuthUser(event)
  const user = await prisma.user.findUnique({
    where: { id: auth.userId },
    select: { id: true, email: true, name: true, role: true },
  })
  if (!user) {
    throw createError({ statusCode: 404, message: 'Usuario no encontrado' })
  }
  return { user }
})
