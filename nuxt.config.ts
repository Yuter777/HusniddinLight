import { SITE_URL } from './content/site'
import { allPages } from './data/pages'
import { SECTION_PATHS } from './data/routes'
import { encodeIpxUrlsInHtml } from './utils/ipx-url'

// Barcha sahifalar (uz + ru) + sitemap va robots — hammasi tayyor HTML/fayl bo‘lib chiqadi.
const prerenderRoutes = [...allPages().flatMap((p) => [p.uz, p.ru]), '/sitemap.xml', '/robots.txt']

// Statik sayt: `nuxi generate` har bir sahifani tayyor HTML qilib chiqaradi (.output/public).
export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },

  modules: ['@nuxtjs/i18n', '@nuxt/image'],

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: { tailwindcss: {}, autoprefixer: {} },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [{ name: 'theme-color', content: '#0b0c0e' }],
    },
  },

  i18n: {
    baseUrl: SITE_URL,
    defaultLocale: 'uz',
    strategy: 'prefix_except_default',
    // Til faqat URL orqali tanlanadi: hech qanday redirect, cookie yoki localStorage yo‘q.
    detectBrowserLanguage: false,
    locales: [
      { code: 'uz', language: 'uz', name: 'O‘zbekcha', file: 'uz.json' },
      { code: 'ru', language: 'ru', name: 'Русский', file: 'ru.json' },
    ],
    // Ruscha sahifalar o‘z URL’ida: /ru/uslugi/..., /ru/remont-far/...
    customRoutes: 'config',
    pages: {
      'xizmatlar/index': { uz: SECTION_PATHS.services.uz, ru: SECTION_PATHS.services.ru },
      'xizmatlar/[slug]': { uz: `${SECTION_PATHS.services.uz}/[slug]`, ru: `${SECTION_PATHS.services.ru}/[slug]` },
      'fara-remont/index': { uz: SECTION_PATHS.cars.uz, ru: SECTION_PATHS.cars.ru },
      'fara-remont/[model]': { uz: `${SECTION_PATHS.cars.uz}/[model]`, ru: `${SECTION_PATHS.cars.ru}/[model]` },
    },
    experimental: {
      // Tarjimalar HTML ichida keladi — gidratsiyada qo‘shimcha so‘rov yo‘q
      preload: true,
      stripMessagesPayload: false,
    },
    // <i18n-t>, v-t kabi ishlatilmaydigan qismlar bundle’ga kirmasin
    bundle: { fullInstall: false },
  },

  image: {
    // 'auto' bo‘lsa, Vercel/Cloudflare’da ularning provayderi tanlanib, statik generatsiya 404 beradi.
    // 'ipx': build’da (static preset) modul o‘zi ipxStatic’ga o‘tadi — rasmlar .output/public/_ipx ga
    // tayyor fayl bo‘lib yoziladi; dev’da esa /_ipx server handler ulanadi. ('ipxStatic' dev’da rasmlarni buzadi.)
    provider: 'ipx',
    quality: 70,
    format: ['avif', 'webp'],
    screens: { xs: 360, sm: 640, md: 768, lg: 1024, xl: 1280 },
    densities: [1, 2],
    // Build’da ishlatiladigan ipxStatic: brauzerga rasm manzili `&` o‘rniga `%26` bilan beriladi
    // (Cloudflare `&` li yo‘lni redirect qiladi). Dev’ga ta’sir qilmaydi — u yerda oddiy ipx.
    providers: {
      ipxStatic: { provider: '~/providers/ipx-static.ts' },
    },
  },

  experimental: {
    // Havolalar ko‘rinishi bilan emas, faqat foydalanuvchi tegsa oldindan yuklanadi (mobil trafik tejaladi)
    defaults: {
      nuxtLink: { prefetchOn: { visibility: false, interaction: true } },
    },
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: prerenderRoutes,
      failOnError: true,
    },
    hooks: {
      // Hamma sahifa oldindan generatsiya qilingan, SPA fallback (200.html) kerak emas.
      // U bo‘lsa, Vercel mavjud bo‘lmagan manzillarga 404 o‘rniga 200 qaytaradi (soft 404).
      'prerender:generate'(route) {
        if (route.route === '/200.html') route.skip = true
        // Rasm manzillari: `&` → `%26` (sababi: utils/ipx-url.ts). Fayllar diskda `&` bilan qoladi.
        if (route.fileName?.endsWith('.html') && route.contents?.includes('/_ipx/')) {
          route.contents = encodeIpxUrlsInHtml(route.contents)
        }
      },
    },
  },
})
