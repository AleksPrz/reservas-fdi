<template>
  <div class="admin-spaces">
    <h1>Gestionar Espacios</h1>

    <div class="form-section">
      <h2>{{ editing ? 'Editar Espacio' : 'Crear Espacio' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-row">
          <div class="form-group">
            <label>Nombre</label>
            <input v-model="form.name" type="text" required />
          </div>
          <div class="form-group">
            <label>Capacidad</label>
            <input v-model.number="form.capacity" type="number" min="1" required />
          </div>
        </div>
        <div class="form-group">
          <label>Descripcion</label>
          <textarea v-model="form.description" rows="2"></textarea>
        </div>
        <div class="form-group">
          <label>Horario</label>
          <input v-model="form.schedule" type="text" required placeholder="Ej: Lunes a Viernes, 08:00 - 20:00" />
        </div>
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">
            {{ editing ? 'Guardar Cambios' : 'Crear Espacio' }}
          </button>
          <button v-if="editing" class="btn btn-secondary" type="button" @click="cancelEdit">
            Cancelar
          </button>
        </div>
      </form>
      <p v-if="message" :class="messageClass">{{ message }}</p>
    </div>

    <div class="spaces-table">
      <h2>Espacios Existentes</h2>
      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Capacidad</th>
            <th>Horario</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="space in spaces" :key="space.id">
            <td>{{ space.name }}</td>
            <td>{{ space.capacity }}</td>
            <td>{{ space.schedule }}</td>
            <td>
              <span :class="space.active ? 'badge-active' : 'badge-inactive'">
                {{ space.active ? 'Activo' : 'Inactivo' }}
              </span>
            </td>
            <td>
              <button class="btn btn-sm" @click="startEdit(space)">Editar</button>
              <button v-if="space.active" class="btn btn-sm btn-danger" @click="deactivate(space.id)">
                Desactivar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'admin' })

const spaces = ref<any[]>([])
const editing = ref<number | null>(null)
const message = ref('')
const messageClass = ref('success')

const form = reactive({
  name: '',
  description: '',
  capacity: 1,
  schedule: '',
})

async function fetchSpaces() {
  spaces.value = await $fetch('/api/spaces')
}

function startEdit(space: any) {
  editing.value = space.id
  form.name = space.name
  form.description = space.description
  form.capacity = space.capacity
  form.schedule = space.schedule
}

function cancelEdit() {
  editing.value = null
  resetForm()
}

function resetForm() {
  form.name = ''
  form.description = ''
  form.capacity = 1
  form.schedule = ''
}

async function handleSubmit() {
  try {
    if (editing.value) {
      await $fetch(`/api/spaces/${editing.value}`, { method: 'PUT', body: form })
      message.value = 'Espacio actualizado'
      editing.value = null
    } else {
      await $fetch('/api/spaces', { method: 'POST', body: form })
      message.value = 'Espacio creado'
    }
    messageClass.value = 'success'
    resetForm()
    await fetchSpaces()
  } catch (e: any) {
    message.value = e.data?.message || 'Error al guardar'
    messageClass.value = 'error'
  }
}

async function deactivate(id: number) {
  if (!confirm('¿Desactivar este espacio?')) return
  await $fetch(`/api/spaces/${id}`, { method: 'DELETE' })
  await fetchSpaces()
}

onMounted(fetchSpaces)
</script>

<style scoped>
.admin-spaces {
  padding: 2rem 0;
}

.form-section {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.form-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.spaces-table {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  text-align: left;
  padding: 0.75rem;
  border-bottom: 1px solid #eee;
}

th {
  font-weight: 600;
  color: #333;
}

.badge-active {
  background: #d4edda;
  color: #155724;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
}

.badge-inactive {
  background: #f8d7da;
  color: #721c24;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
}
</style>
