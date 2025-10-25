export default defineNuxtRouteMiddleware((to)=>{
  if(to.path==='/'||to.path==='/login') return
  if(process.client){ const t=localStorage.getItem('token'); if(!t) return navigateTo('/') }
})
