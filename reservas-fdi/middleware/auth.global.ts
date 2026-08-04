export default defineNuxtRouteMiddleware((to) => {
  const publicPages = ['/login', '/register']
  if (publicPages.includes(to.path)) return

  // useCookie funciona server-side (puede leer httpOnly).
  // Client-side las cookies httpOnly son invisibles para JS, por eso
  // tambien verificamos el estado en memoria del composable.
  const token = useCookie('auth_token')
  const { user } = useAuth()

  if (!token.value && !user.value) {
    return navigateTo('/login')
  }
})
