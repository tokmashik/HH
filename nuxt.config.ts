// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/eslint-module', '@pinia/nuxt', 'nuxt-svgo'],
  // vite: {
  //   css: {
  //     preprocessorOptions: {
  //       scss: {
  //         additionalData: '@use "@/assets/styles/_variables.scss" as *;',
  //       },
  //     },
  //   },
  // },
  svgo: {
    autoImportPath: './assets/img/icons/'
  },
  css: [
    'primevue/resources/themes/saga-green/theme.css',
    'primevue/resources/primevue.min.css',
    'primevue/resources/primevue.css',
    'primeicons/primeicons.css',
    'primeflex/primeflex.css',
    '~/assets/styles/main.scss',
  ],
  build: {
    transpile: ['primevue']
  },
  ssr: false,
  pinia: {
    storesDirs: ['./store/**'],
  },
})
