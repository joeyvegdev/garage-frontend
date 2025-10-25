<template>
  <div class="space-y-4">
    <h1 class="text-2xl">Reports</h1>
    <div class="card p-4 flex gap-3">
      <a :href="api + '/export/json'" target="_blank" class="btn btn-primary">Export JSON</a>
      <a :href="api + '/export/csv'" target="_blank" class="btn btn-primary">Export CSV</a>
    </div>
  </div>
</template>
<script setup lang="ts">
const api = useRuntimeConfig().public.apiUrl
</script>
