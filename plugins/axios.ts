import axios from 'axios'
export default defineNuxtPlugin(()=>{
  const api = axios.create({ baseURL: useRuntimeConfig().public.apiUrl })
  if(process.client){
    api.interceptors.request.use(cfg=>{ const t=localStorage.getItem('token'); if(t) cfg.headers.Authorization=`Bearer ${t}`; return cfg })
  }
  return { provide: { axios: api } }
})
