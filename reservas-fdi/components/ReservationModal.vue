<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <h3>Crear Reserva</h3>
      <p class="modal-info">{{ selectedDate }} — {{ selectedStart }} a {{ selectedEnd }}</p>

      <form @submit.prevent="submit">
        <div class="form-group">
          <label for="attendees">Número de asistentes</label>
          <input
            id="attendees"
            v-model.number="attendees"
            type="number"
            min="1"
            required
            :disabled="loading"
          />
        </div>

        <p v-if="error" class="error-message">{{ error }}</p>

        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" :disabled="loading" @click="$emit('close')">
            Cancelar
          </button>
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Reservando...' : 'Confirmar reserva' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  spaceId: number
  selectedDate: string
  selectedStart: string
  selectedEnd: string
}>()

const emit = defineEmits<{
  close: []
  created: []
}>()

const attendees = ref(1)
const loading = ref(false)
const error = ref('')

async function submit() {
  loading.value = true
  error.value = ''
  try {
    await $fetch('/api/reservations', {
      method: 'POST',
      body: {
        spaceId: props.spaceId,
        date: props.selectedDate,
        startTime: props.selectedStart,
        endTime: props.selectedEnd,
        attendees: attendees.value,
      },
    })
    emit('created')
  } catch (err: any) {
    error.value = err?.data?.message || 'Ocurrió un error al crear la reserva'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  min-width: 400px;
  max-width: 500px;
}

.modal h3 {
  margin-top: 0;
}

.modal-info {
  color: #666;
  margin-bottom: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.form-group label {
  font-weight: 500;
  font-size: 0.9rem;
}

.form-group input {
  padding: 0.5rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.error-message {
  background: #fde8e8;
  color: #c0392b;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 1.5rem;
}
</style>
