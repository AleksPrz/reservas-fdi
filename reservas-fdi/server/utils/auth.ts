import jwt from 'jsonwebtoken'
import type { H3Event } from 'h3'

interface JwtPayload {
  userId: number
  email: string
  role: string
}

export function createToken(payload: JwtPayload): string {
  const config = useRuntimeConfig()
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '24h' })
}

export function verifyToken(token: string): JwtPayload {
  const config = useRuntimeConfig()
  return jwt.verify(token, config.jwtSecret) as JwtPayload
}

export function getAuthUser(event: H3Event): JwtPayload {
  const token = getCookie(event, 'auth_token')
  if (!token) {
    throw createError({ statusCode: 401, message: 'No autenticado' })
  }
  try {
    return verifyToken(token)
  } catch {
    throw createError({ statusCode: 401, message: 'Token invalido' })
  }
}

export function requireAdmin(event: H3Event): JwtPayload {
  const user = getAuthUser(event)
  if (user.role !== 'admin') {
    throw createError({ statusCode: 403, message: 'Acceso denegado: se requiere rol de administrador' })
  }
  return user
}
