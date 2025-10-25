<template>
  <div>
    <h1 class="text-2xl mb-4">Calendar</h1>
    <FullCalendar :plugins="plugins" initialView="timeGridWeek" :events="events" :editable="true" :droppable="true" @eventDrop="onDrop" @eventResize="onDrop" />
  </div>
</template>
<script setup lang="ts">
import FullCalendar from '@fullcalendar/vue3'
import timeGridPlugin from '@fullcalendar/timegrid'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
const { $axios } = useNuxtApp()
const plugins = [timeGridPlugin, dayGridPlugin, interactionPlugin]
const events = ref<any[]>([])
onMounted(async ()=>{ const { data } = await $axios.get('/jobs'); events.value = data.map((j:any)=>({ id:j._id, title:`${j.jobType} - ${j.customer?.name||''}`, start:j.startTime, end:j.endTime })) })
async function onDrop(e:any){ await $axios.put(`/jobs/${e.event.id}`, { startTime:e.event.start, endTime:e.event.end }) }
</script>
