<template>
  <div class="calendar-wrapper">
    <FullCalendar :options="calendarOptions" />
    <ReservationModal
      v-if="showModal"
      :space-id="spaceId"
      :selected-date="selectedDate"
      :selected-start="selectedStart"
      :selected-end="selectedEnd"
      @close="showModal = false"
      @created="onReservationCreated"
    />
  </div>
</template>

<script setup lang="ts">
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

const props = defineProps<{
  spaceId: number
}>()

const showModal = ref(false)
const selectedDate = ref('')
const selectedStart = ref('')
const selectedEnd = ref('')
const events = ref<any[]>([])

async function fetchEvents() {
  try {
    events.value = await $fetch(`/api/reservations/space/${props.spaceId}`)
  } catch {
    events.value = []
  }
}

onMounted(fetchEvents)

function onReservationCreated() {
  showModal.value = false
  fetchEvents()
}

const calendarOptions = computed(() => ({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
  initialView: 'timeGridWeek',
  locale: 'es',
  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay',
  },
  selectable: true,
  selectMirror: true,
  slotMinTime: '07:00:00',
  slotMaxTime: '22:00:00',
  allDaySlot: false,
  events: events.value,
  select(info: any) {
    selectedDate.value = info.startStr.split('T')[0]
    selectedStart.value = info.startStr.split('T')[1]?.substring(0, 5) || '08:00'
    selectedEnd.value = info.endStr.split('T')[1]?.substring(0, 5) || '09:00'
    showModal.value = true
  },
  eventColor: '#16213e',
}))
</script>

<style scoped>
.calendar-wrapper {
  position: relative;
}
</style>
