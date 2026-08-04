<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <div v-if="loading" class="loading">Cargando...</div>
    <div v-else-if="!user">
      <p>Por favor <NuxtLink to="/login">inicia sesion</NuxtLink></p>
    </div>
    <div v-else>
      <p>Bienvenido, <strong>{{ user.name }}</strong></p>

      <div class="dashboard-cards">
        <NuxtLink to="/spaces" class="card">
          <h3>Espacios Disponibles</h3>
          <p>Ver espacios y crear reservas</p>
        </NuxtLink>

        <NuxtLink v-if="isAdmin" to="/admin/spaces" class="card card-admin">
          <h3>Gestionar Espacios</h3>
          <p>Crear, editar y desactivar espacios</p>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user, loading, isAdmin, fetchUser } = useAuth()
onMounted(fetchUser)
</script>

<style scoped>
.dashboard {
  padding: 2rem 0;
}

.dashboard-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.card {
  display: block;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card h3 {
  margin-top: 0;
  color: #1a1a2e;
}

.card-admin {
  border-left: 4px solid #e94560;
}
</style>
