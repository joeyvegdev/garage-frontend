export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  css: ['~/assets/tailwind.css'],
  runtimeConfig: { public: { apiUrl: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:4000/api' } },
  postcss: { plugins: { '@tailwindcss/postcss': {}, autoprefixer: {} } },
  compatibilityDate: '2025-10-24'
})
