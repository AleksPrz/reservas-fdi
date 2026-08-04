<template>
  <div class="spaces-page">
    <h1>Espacios Disponibles</h1>
    <div v-if="pending" class="loading">Cargando espacios...</div>
    <div v-else-if="error" class="error">Error al cargar espacios</div>
    <div v-else class="spaces-grid">
      <NuxtLink
        v-for="space in spaces"
        :key="space.id"
        :to="`/spaces/${space.id}`"
        class="space-card"
      >
        <h3>{{ space.name }}</h3>
        <p>{{ space.description }}</p>
        <div class="space-meta">
          <span>Capacidad: {{ space.capacity }}</span>
          <span>{{ space.schedule }}</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const { data: spaces, pending, error } = await useFetch('/api/spaces')
</script>

<style scoped>
.spaces-page {
  padding: 2rem 0;
}

.spaces-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.space-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.2s;
}

.space-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.space-card h3 {
  margin-top: 0;
  color: #1a1a2e;
}

.space-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: #666;
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid #eee;
}
</style>
