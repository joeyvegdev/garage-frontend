<template>
  <div class="flex h-screen">
    <aside class="w-64 bg-white border-r">
      <div class="flex items-center gap-2 px-4 py-3 border-b">
        <img src="/kjk-logo.jpg" class="h-8" alt="KJK" /><span class="font-semibold">KJK Overhead Doors</span>
      </div>
      <nav class="p-4 space-y-2 text-sm">
        <NuxtLink to="/dashboard" class="block hover:text-red-600">Dashboard</NuxtLink>
        <NuxtLink to="/calendar" class="block hover:text-red-600">Calendar</NuxtLink>
        <NuxtLink to="/jobs" class="block hover:text-red-600">Jobs</NuxtLink>
        <NuxtLink to="/customers" class="block hover:text-red-600">Customers</NuxtLink>
        <NuxtLink to="/users" class="block hover:text-red-600">Users</NuxtLink>
        <NuxtLink to="/reports" class="block hover:text-red-600">Reports</NuxtLink>
      </nav>
    </aside>
    <section class="flex-1 flex flex-col bg-gray-50">
      <header class="bg-white border-b px-6 py-3 flex items-center justify-between">
        <h1 class="font-semibold">Garage Scheduler</h1>
        <button class="text-sm text-gray-600 hover:text-red-600" @click="logout">Logout</button>
      </header>
      <main class="flex-1 overflow-y-auto p-6"><slot /></main>
    </section>
  </div>
</template>
<script setup lang="ts">
function logout(){ localStorage.removeItem('token'); navigateTo('/') }
</script>
