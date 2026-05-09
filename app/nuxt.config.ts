export default defineNuxtConfig({
  devtools: { enabled: false },
  srcDir: 'app/',
  css: ['~/assets/css/main.css'],
  nitro: {
    preset: 'vercel',
    routeRules: {
      '/api/**': { cors: true }
    }
  },
  serverDir: './server',
  modules: [
    '@nuxtjs/tailwindcss',
    '@vite-pwa/nuxt'
  ],
  pwa: {
    strategies: 'generateSW',
    registerType: 'autoUpdate',
    manifest: {
      name: 'DietAI — El teu assistent de dietes',
      short_name: 'DietAI',
      description: 'PWA de dietes amb chatbot d\'intel·ligència artificial',
      theme_color: '#16a34a',
      background_color: '#ffffff',
      display: 'standalone',
      start_url: '/',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
      runtimeCaching: [
        {
          urlPattern: /^\/api\/.*/,
          handler: 'NetworkOnly'
        }
      ]
    },
    devOptions: {
      enabled: true,
      type: 'module'
    }
  },
  runtimeConfig: {
    openrouterApiKey: process.env.OPENROUTER_API_KEY
  }
})
