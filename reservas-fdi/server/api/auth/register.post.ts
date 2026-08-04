import bcrypt from 'bcryptjs'
import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.email || !body.password || !body.name) {
    throw createError({ statusCode: 400, message: 'Email, contraseña y nombre son requeridos' })
  }

  if (body.password.length < 6) {
    throw createError({ statusCode: 400, message: 'La contraseña debe tener al menos 6 caracteres' })
  }

  const existing = await prisma.user.findUnique({ where: { email: body.email } })
  if (existing) {
    throw createError({ statusCode: 409, message: 'Ya existe una cuenta con este correo' })
  }

  const hashedPassword = await bcrypt.hash(body.password, 10)
  const user = await prisma.user.create({
    data: {
      email: body.email,
      password: hashedPassword,
      name: body.name,
      role: 'usuario',
    },
  })

  const token = createToken({ userId: user.id, email: user.email, role: user.role })
  setCookie(event, 'auth_token', token, { httpOnly: true, maxAge: 86400, path: '/' })

  return { user: { id: user.id, email: user.email, name: user.name, role: user.role } }
})
