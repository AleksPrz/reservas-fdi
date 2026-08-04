<template>
  <div class="auth-page">
    <div class="auth-card">
      <h2>Registro</h2>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Nombre completo</label>
          <input v-model="name" type="text" required placeholder="Tu nombre" />
        </div>
        <div class="form-group">
          <label>Correo electronico</label>
          <input v-model="email" type="email" required placeholder="correo@ejemplo.com" />
        </div>
        <div class="form-group">
          <label>Contraseña</label>
          <input v-model="password" type="password" required placeholder="Minimo 6 caracteres" />
        </div>
        <p v-if="error" class="error">{{ error }}</p>
        <button class="btn btn-primary btn-block" type="submit" :disabled="submitting">
          {{ submitting ? 'Registrando...' : 'Registrarse' }}
        </button>
      </form>
      <p class="auth-link">
        ¿Ya tienes cuenta? <NuxtLink to="/login">Inicia sesion</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { register } = useAuth()
const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const submitting = ref(false)

async function handleRegister() {
  error.value = ''
  submitting.value = true
  try {
    const loggedUser = await register(email.value, password.value, name.value)
    navigateTo(loggedUser.role === 'admin' ? '/admin/spaces' : '/spaces')
  } catch (e: any) {
    error.value = e.data?.message || 'Error al registrarse'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f2f5;
}

.auth-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.auth-card h2 {
  text-align: center;
  margin-bottom: 1.5rem;
}

.auth-link {
  text-align: center;
  margin-top: 1rem;
}
</style>
