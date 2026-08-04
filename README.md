# Plataforma de Reservas de Espacios — FdI

Sistema web para gestionar la reservación de espacios e instalaciones de la Facultad de Informática. Permite a los docentes reservar salas, laboratorios y otros espacios, mientras que los administradores gestionan la oferta de espacios y supervisan todas las reservas.

> **Estado del proyecto**: implementación parcial. La base del sistema está funcional, pero varios requerimientos aún no están implementados. Ver la sección [Estado de implementación](#estado-de-implementación) para el detalle.

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Fullstack framework | Nuxt 3 (Vue.js) |
| Base de datos | SQLite via Prisma ORM |
| Autenticación | JWT en cookie httpOnly |
| Calendario | FullCalendar |
| Estilos | Tailwind CSS |

## Estructura del proyecto

```
reservas-fdi/        ← aplicación Nuxt 3
├── pages/           ← rutas de la app (file-based routing)
├── components/      ← componentes Vue reutilizables
├── composables/     ← lógica compartida (useAuth)
├── middleware/      ← protección de rutas por rol
├── server/
│   ├── api/         ← endpoints REST (auth, spaces, reservations)
│   └── utils/       ← Prisma client y utilidades de auth
└── prisma/
    ├── schema.prisma ← modelos: User, Space, Reservation
    └── seed.ts      ← datos de prueba

requerimientos/      ← documentación de requerimientos
├── requerimientos.md        ← documento completo de RF + HU
├── rf-01-autenticacion/
├── rf-02-gestion-espacios/
├── rf-03-calendario/
└── rf-04-emails/
```

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Configurar la base de datos y cargar datos de prueba
npm run db:reset

# Iniciar el servidor de desarrollo
npm run dev
```

La aplicación quedará disponible en `http://localhost:3000`.

```bash
npx prisma studio   # Interfaz visual para explorar la base de datos
```

## Cuentas de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | admin@fdi.com | admin123 |
| Docente | user1@fdi.com | user123 |
| Docente | user2@fdi.com | user123 |

---

## Estado de implementación

### RF-01 — Autenticación de usuarios con roles ✅ Completo

| HU | Descripción | Estado |
|---|---|---|
| HU-01 | Registro de usuario | ✅ Implementado |
| HU-02 | Inicio de sesión | ✅ Implementado |
| HU-03 | Acceso diferenciado por rol | ✅ Implementado |

Incluye validación de email duplicado, hash de contraseñas con bcrypt, JWT en cookie httpOnly y middleware de protección de rutas por rol (`middleware/admin.ts`, `middleware/auth.global.ts`).

---

### RF-02 — Gestión de espacios ✅ Completo

| HU | Descripción | Estado |
|---|---|---|
| HU-04 | Crear espacio | ✅ Implementado |
| HU-05 | Editar espacio | ✅ Implementado |
| HU-06 | Eliminar/desactivar espacio | ✅ Implementado |
| HU-07 | Listar espacios disponibles | ✅ Implementado |

El borrado es un soft-delete (`active: false`) que preserva el historial de reservas. Solo accesible por administradores.

---

### RF-03 — Calendario interactivo con validación de conflictos ⚠️ Parcial

| HU | Descripción | Estado |
|---|---|---|
| HU-08 | Ver calendario de reservas | ✅ Implementado |
| HU-09 | Crear una reserva | ✅ Implementado |
| HU-10 | Editar una reserva | ❌ No implementado |
| HU-11 | Cancelar una reserva | ❌ No implementado |
| HU-12 | Ver todas las reservas (admin) | ❌ No implementado |

La creación de reservas usa transacciones de Prisma para evitar race conditions y valida conflictos de horario. Faltan los endpoints `PUT /reservations/[id]` y `DELETE /reservations/[id]`, sus respectivas validaciones de negocio (límite de 1 día) y la vista de administración de reservas.

---

### RF-04 — Envío de correos electrónicos ❌ No implementado

| HU | Descripción | Estado |
|---|---|---|
| HU-13 | Correo de confirmación de reserva | ❌ No implementado |
| HU-14 | Recordatorio automático 24 h antes | ❌ No implementado |

No hay servicio de correo ni sistema de colas configurado.

---

### RF-05 — Documentación técnica e integración ⚠️ Parcial

| HU | Descripción | Estado |
|---|---|---|
| HU-15 | Documentación técnica | ⚠️ Parcial |
| HU-16 | Integración frontend-backend | ⚠️ Parcial |

Existe `CLAUDE.md` con información básica del proyecto. Faltan documentación de la API, diagrama de base de datos e instrucciones de despliegue. La integración frontend-backend funciona para las HUs implementadas.

---

## Requerimientos

La documentación completa de requerimientos funcionales e historias de usuario se encuentra en [`requerimientos/requerimientos.md`](requerimientos/requerimientos.md).
