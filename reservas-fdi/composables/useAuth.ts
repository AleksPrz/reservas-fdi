interface User {
  id: number
  email: string
  name: string
  role: string
}

const user = ref<User | null>(null)
const loading = ref(true)

export function useAuth() {
  async function fetchUser() {
    try {
      const data = await $fetch<{ user: User }>('/api/auth/me')
      user.value = data.user
    } catch {
      user.value = null
    } finally {
      loading.value = false
    }
  }

  async function login(email: string, password: string) {
    const data = await $fetch<{ user: User }>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
    user.value = data.user
    return data.user
  }

  async function register(email: string, password: string, name: string) {
    const data = await $fetch<{ user: User }>('/api/auth/register', {
      method: 'POST',
      body: { email, password, name },
    })
    user.value = data.user
    return data.user
  }

  async function logout() {
    await $fetch('/api/auth/logout', { method: 'POST' })
    user.value = null
    navigateTo('/login')
  }

  const isAdmin = computed(() => user.value?.role === 'admin')
  const isLoggedIn = computed(() => !!user.value)

  return { user, loading, isAdmin, isLoggedIn, fetchUser, login, register, logout }
}
