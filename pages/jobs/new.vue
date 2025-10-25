<template>
  <div class="space-y-4 max-w-2xl">
    <h1 class="text-2xl">Create Job</h1>
    <form class="card p-4 space-y-3" @submit.prevent="save">
      <select v-model="f.jobType" class="input">
        <option value="ESTIMATE">Estimate</option><option value="INSTALL">Install</option><option value="REPAIR">Repair</option><option value="SERVICE">Service</option>
      </select>
      <textarea v-model="f.description" class="input" placeholder="Description"></textarea>
      <input v-model="f.location" class="input" placeholder="Location / Address" />
      <div class="grid sm:grid-cols-2 gap-3">
        <input v-model="f.startTime" type="datetime-local" class="input" />
        <input v-model="f.endTime" type="datetime-local" class="input" />
      </div>
      <h3 class="font-semibold">Customer</h3>
      <input v-model="f.customer.name" class="input" placeholder="Name" />
      <input v-model="f.customer.email" class="input" placeholder="Email" />
      <input v-model="f.customer.phone" class="input" placeholder="Phone" />
      <div class="grid grid-cols-3 gap-2">
        <input v-model="f.customer.address.line1" class="input" placeholder="Address line 1" />
        <input v-model="f.customer.address.city" class="input" placeholder="City" />
        <input v-model="f.customer.address.state" class="input" placeholder="State" />
      </div>
      <div class="grid grid-cols-3 gap-2">
        <input v-model="f.customer.address.zip" class="input" placeholder="ZIP" />
        <input v-model.number="f.estimatedCost" class="input" placeholder="Estimated cost" />
        <input v-model="assignedEmails" class="input" placeholder="Assign techs by email (comma-separated)" />
      </div>
      <div class="flex justify-end gap-2">
        <NuxtLink to="/jobs" class="btn">Cancel</NuxtLink>
        <button class="btn btn-primary">Save</button>
      </div>
    </form>
  </div>
</template>
<script setup lang="ts">
const { $axios } = useNuxtApp()
const f = reactive<any>({ jobType:'REPAIR', description:'', location:'', startTime:'', endTime:'',
  customer:{ name:'', email:'', phone:'', address:{ line1:'', city:'', state:'', zip:'' } }, estimatedCost:null })
const assignedEmails = ref('')
async function save(){
  let assigned:any[]=[]
  if(assignedEmails.value){
    const { data: users } = await $axios.get('/users')
    const emails = assignedEmails.value.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)
    assigned = users.filter((u:any)=> emails.includes((u.email||'').toLowerCase())).map((u:any)=>u._id)
  }
  await $axios.post('/jobs', { jobType:f.jobType, description:f.description, location:f.location,
    startTime: f.startTime? new Date(f.startTime): null, endTime: f.endTime? new Date(f.endTime): null,
    customer: f.customer, estimatedCost: f.estimatedCost, assigned })
  navigateTo('/jobs')
}
</script>
