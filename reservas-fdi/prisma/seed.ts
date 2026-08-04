import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10)
  const userPassword = await bcrypt.hash('user123', 10)

  await prisma.user.createMany({
    data: [
      { email: 'admin@fdi.com', password: adminPassword, name: 'Administrador', role: 'admin' },
      { email: 'user1@fdi.com', password: userPassword, name: 'Carlos Garcia', role: 'usuario' },
      { email: 'user2@fdi.com', password: userPassword, name: 'Maria Lopez', role: 'usuario' },
    ],
  })

  await prisma.space.createMany({
    data: [
      {
        name: 'Sala de Juntas A',
        description: 'Sala equipada con proyector y pizarra para reuniones formales.',
        capacity: 20,
        schedule: 'Lunes a Viernes, 08:00 - 20:00',
      },
      {
        name: 'Aula Informatica 101',
        description: 'Aula con 30 computadoras para practicas y talleres.',
        capacity: 30,
        schedule: 'Lunes a Viernes, 07:00 - 21:00',
      },
      {
        name: 'Sala de Estudio B',
        description: 'Espacio silencioso para estudio individual o en grupo.',
        capacity: 10,
        schedule: 'Lunes a Sabado, 08:00 - 22:00',
      },
      {
        name: 'Auditorio Principal',
        description: 'Auditorio con capacidad para conferencias y presentaciones.',
        capacity: 100,
        schedule: 'Lunes a Viernes, 09:00 - 18:00',
      },
      {
        name: 'Laboratorio de Redes',
        description: 'Laboratorio especializado en redes y telecomunicaciones.',
        capacity: 15,
        schedule: 'Lunes a Viernes, 08:00 - 20:00',
      },
    ],
  })

  console.log('Seed completado: 3 usuarios y 5 espacios creados.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
