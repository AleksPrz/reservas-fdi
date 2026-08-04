<template>
  <div class="space-detail">
    <div v-if="pending" class="loading">Cargando...</div>
    <div v-else-if="error" class="error">Espacio no encontrado</div>
    <template v-else-if="space">
      <div class="space-header">
        <div>
          <h1>{{ space.name }}</h1>
          <p>{{ space.description }}</p>
          <div class="space-meta">
            <span>Capacidad: {{ space.capacity }} personas</span>
            <span>{{ space.schedule }}</span>
          </div>
        </div>
        <NuxtLink to="/spaces" class="btn btn-secondary">Volver</NuxtLink>
      </div>

      <div class="calendar-section">
        <h2>Calendario de Reservas</h2>
        <p class="calendar-hint">Haz clic y arrastra en el calendario para seleccionar un horario y crear una reserva.</p>
        <SpaceCalendar :space-id="space.id" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: space, pending, error } = await useFetch(`/api/spaces/${route.params.id}`)
</script>

<style scoped>
.space-detail {
  padding: 2rem 0;
}

.space-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.space-header h1 {
  margin-top: 0;
}

.space-meta {
  display: flex;
  gap: 2rem;
  color: #666;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}

.calendar-section {
  margin-top: 2rem;
}

.calendar-hint {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
</style>
