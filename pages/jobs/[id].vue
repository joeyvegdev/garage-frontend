<template>
  <div v-if="job" class="space-y-4">
    <h1 class="text-2xl">{{ job.jobType }} — {{ job.customer?.name }}</h1>
    <div class="card p-4">
      <p class="text-sm text-gray-600">Status: <span class="font-medium">{{ job.status }}</span></p>
      <p>{{ job.description }}</p>
      <p class="text-sm text-gray-600">When: {{ dt(job.startTime) }} - {{ dt(job.endTime) }}</p>
      <p class="text-sm text-gray-600">Location: {{ job.location }}</p>
      <p class="text-sm text-gray-600">Assigned: {{ job.assigned?.map((t:any)=>t.firstName).join(', ') }}</p>
    </div>
    <div class="card p-4 space-y-3">
      <h3 class="font-semibold">Update Status / Notes (Tech)</h3>
      <select v-model="status" class="input">
        <option>SCHEDULED</option><option>IN_PROGRESS</option><option>COMPLETED</option><option>CANCELED</option>
      </select>
      <textarea v-model="notes" class="input" placeholder="Notes"></textarea>
      <div class="flex justify-end"><button class="btn btn-primary" @click="saveTech">Save</button></div>
    </div>
  </div>
</template>
<script setup lang="ts">
const { $axios } = useNuxtApp()
const route = useRoute()
const job = ref<any>(null); const status = ref('SCHEDULED'); const notes = ref('')
onMounted(async ()=>{ const { data } = await $axios.get(`/jobs/${route.params.id}`); job.value=data; status.value=data.status; notes.value=data.notes||'' })
function dt(x:any){ return new Date(x).toLocaleString() }
async function saveTech(){ const { data } = await $axios.patch(`/jobs/${job.value._id}/tech`, { status: status.value, notes: notes.value }); job.value=data }
</script>
