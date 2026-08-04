export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },
  css: ['~/assets/main.css'],
  runtimeConfig: {
    jwtSecret: process.env.JWT_SECRET || 'super-secret-key-change-in-production',
  },
})
