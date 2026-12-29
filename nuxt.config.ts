// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: [
    '~/assets/css/main.css',
    '~/assets/css/fonts.css'
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'pt-AO' },
      title: 'AF Academia',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' }
      ],
      meta: [
        { name: 'description', content: 'Formação profissional em Luanda com cursos práticos, turmas reduzidas e acompanhamento.' }
      ]
    }
  }
})
