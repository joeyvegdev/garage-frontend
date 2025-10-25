<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl">Jobs</h1>
      <NuxtLink to="/jobs/new" class="btn btn-primary">+ Create Job</NuxtLink>
    </div>
    <div class="grid gap-3">
      <div v-for="j in jobs" :key="j._id" class="card p-4 flex items-center justify-between">
        <div><p class="font-semibold">{{ j.jobType }} — {{ j.customer?.name }}</p><p class="text-sm text-gray-600">{{ new Date(j.startTime).toLocaleString() }} • {{ j.status }}</p></div>
        <NuxtLink class="text-red-600" :to="`/jobs/${j._id}`">Open</NuxtLink>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const { $axios } = useNuxtApp()
const jobs = ref<any[]>([])
onMounted(async ()=>{ const { data } = await $axios.get('/jobs'); jobs.value = data })
</script>
