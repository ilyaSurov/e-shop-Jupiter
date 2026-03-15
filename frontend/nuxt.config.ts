// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  compatibilityDate: '2024-11-01',
  ssr: true,
  runtimeConfig: {
    public: {
      apiUserUrl: 'http://localhost:3001/api',
      apiCatalogUrl: 'http://localhost:3002/api',
      apiOrderUrl: 'http://localhost:3003/api',
    },
  },
  app: {
    head: {
      title: 'Юпитер — строительные материалы',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Интернет-магазин строительных материалов Юпитер' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
})
