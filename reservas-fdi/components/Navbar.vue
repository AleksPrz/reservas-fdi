<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <NuxtLink to="/">Reservas FdI</NuxtLink>
    </div>
    <div class="navbar-links" v-if="isLoggedIn">
      <NuxtLink to="/spaces">Espacios</NuxtLink>
      <NuxtLink v-if="isAdmin" to="/admin/spaces">Gestionar Espacios</NuxtLink>
      <span class="navbar-user">{{ user?.name }}</span>
      <button class="btn btn-sm" @click="logout">Cerrar sesion</button>
    </div>
  </nav>
</template>

<script setup lang="ts">
const { user, isLoggedIn, isAdmin, logout } = useAuth()
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #1a1a2e;
  color: white;
}

.navbar-brand a {
  color: white;
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: bold;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.navbar-links a {
  color: #ccc;
  text-decoration: none;
}

.navbar-links a.router-link-active {
  color: white;
  font-weight: bold;
}

.navbar-user {
  color: #aaa;
  font-size: 0.9rem;
}
</style>
