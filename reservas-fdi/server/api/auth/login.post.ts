import bcrypt from 'bcryptjs'
import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.email || !body.password) {
    throw createError({ statusCode: 400, message: 'Email y contraseña son requeridos' })
  }

  const user = await prisma.user.findUnique({ where: { email: body.email } })
  if (!user) {
    throw createError({ statusCode: 401, message: 'Credenciales incorrectas' })
  }

  const valid = await bcrypt.compare(body.password, user.password)
  if (!valid) {
    throw createError({ statusCode: 401, message: 'Credenciales incorrectas' })
  }

  const token = createToken({ userId: user.id, email: user.email, role: user.role })
  setCookie(event, 'auth_token', token, { httpOnly: true, maxAge: 86400, path: '/' })

  return { user: { id: user.id, email: user.email, name: user.name, role: user.role } }
})
