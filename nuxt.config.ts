export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxtjs/color-mode', '@nuxtjs/sitemap'],
  components: [{ path: '~/components', pathPrefix: false }],
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'theme-color', content: '#FAF8F3', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0F1115', media: '(prefers-color-scheme: dark)' },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  site: {
    name: 'Jelson Rodrigues',
    defaultLocale: 'pt-BR',
  },
  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'jr-theme',
  },
  nitro: {
    prerender: { routes: ['/robots.txt'] },
  },
  experimental: {
    prerenderErrorPages: [404],
  },
  compatibilityDate: '2025-07-15',
  typescript: {
    strict: true,
    nodeTsConfig: {
      include: ['../scripts/**/*'],
      compilerOptions: { types: ['node'] },
    },
  },
  fonts: {
    defaults: {
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
    },
    families: [
      { name: 'Inter', provider: 'google', weights: [400, 500, 600] },
      { name: 'Space Grotesk', provider: 'google', weights: [700] },
      { name: 'Space Mono', provider: 'google', weights: [400] },
    ],
  },
})
