<template>
  <div class="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
    <div class="flex justify-center mb-4"><img src="/kjk-logo.jpg" class="h-10" alt="KJK Logo" /></div>
    <h2 class="text-center text-2xl font-bold mb-6">Sign in</h2>
    <form @submit.prevent="login" class="space-y-4">
      <div><label class="block text-sm font-medium">Email</label><input v-model="email" type="email" class="input mt-1" /></div>
      <div><label class="block text-sm font-medium">Password</label><input v-model="password" type="password" class="input mt-1" /></div>
      <button class="w-full btn btn-primary">Sign in</button>
    </form>
    <p v-if="error" class="text-center text-red-600 mt-4">{{ error }}</p>
  </div>
</template>
<script setup lang="ts">
definePageMeta({ layout:'auth', middleware:[] })
const { $axios } = useNuxtApp(); const router = useRouter()
const email = ref(''); const password = ref(''); const error = ref('')
onMounted(()=>{ const t=localStorage.getItem('token'); if(t) router.push('/dashboard') })
async function login(){ error.value=''; try{ const { data } = await $axios.post('/auth/login',{ email:email.value, password:password.value }); localStorage.setItem('token', data.token); router.push('/dashboard') }catch(e:any){ error.value = e?.response?.data?.error || 'Login failed' } }
</script>
