<template>
  <div class="space-y-6">
    <h2 class="text-xl font-semibold">Overview</h2>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div class="card p-5"><p class="text-sm text-gray-500">Jobs Today</p><h3 class="text-3xl font-bold">{{ metrics.today }}</h3></div>
      <div class="card p-5"><p class="text-sm text-gray-500">Pending</p><h3 class="text-3xl font-bold">{{ metrics.pending }}</h3></div>
      <div class="card p-5"><p class="text-sm text-gray-500">Completed (7d)</p><h3 class="text-3xl font-bold">{{ metrics.completed }}</h3></div>
    </div>
  </div>
</template>
<script setup lang="ts">
const { $axios } = useNuxtApp()
const metrics = reactive({ today:0, pending:0, completed:0 })
onMounted(async ()=>{
  const { data } = await $axios.get('/jobs')
  const now = new Date(), wago = new Date(now.getTime()-7*86400000)
  metrics.today = data.filter((j:any)=> new Date(j.startTime).toDateString()===now.toDateString()).length
  metrics.pending = data.filter((j:any)=> j.status!=='COMPLETED' && j.status!=='CANCELED').length
  metrics.completed = data.filter((j:any)=> j.status==='COMPLETED' && new Date(j.updatedAt)>=wago).length
})
</script>
