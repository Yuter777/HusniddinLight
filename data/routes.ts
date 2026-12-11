import type { L10n, Locale } from '../content/site'

/**
 * URL tuzilmasi. Bu fayl kichik va mustaqil (katta data fayllarni import qilmaydi),
 * shuning uchun header/til almashtirgich ham, nuxt.config ham shu yerdan oladi.
 */
export const SECTION_PATHS = {
  services: { uz: '/xizmatlar', ru: '/uslugi' },
  cars: { uz: '/fara-remont', ru: '/remont-far' },
} as const satisfies Record<string, L10n>

/** Xizmat sahifalarining har bir tildagi slug’i (data/services.ts shu yerdan oladi). */
export const SERVICE_SLUGS = {
  repair: { uz: 'fara-remonti', ru: 'remont-far' },
  led: { uz: 'led-linza-qoyish', ru: 'ustanovka-led-linz' },
  polish: { uz: 'fara-polirovka', ru: 'polirovka-far' },
  glass: { uz: 'fara-steklo-almashtirish', ru: 'zamena-stekla-fary' },
  adjust: { uz: 'fara-sozlash', ru: 'regulirovka-far' },
  trade: { uz: 'fara-sotish-sotib-olish', ru: 'prodazha-i-skupka-far' },
} as const satisfies Record<string, L10n>

const withLocale = (l: Locale, p: string) => (l === 'uz' ? p : p === '/' ? '/ru' : `/ru${p}`)

export const homePath = (l: Locale) => withLocale(l, '/')
export const hubPath = (key: keyof typeof SECTION_PATHS, l: Locale) => withLocale(l, SECTION_PATHS[key][l])

export const servicePath = (slug: L10n): L10n => ({
  uz: withLocale('uz', `${SECTION_PATHS.services.uz}/${slug.uz}`),
  ru: withLocale('ru', `${SECTION_PATHS.services.ru}/${slug.ru}`),
})

export const carPath = (slug: string): L10n => ({
  uz: withLocale('uz', `${SECTION_PATHS.cars.uz}/${slug}`),
  ru: withLocale('ru', `${SECTION_PATHS.cars.ru}/${slug}`),
})

/**
 * Joriy sahifaning ikkala tildagi manzili (til almashtirgich, hreflang, canonical uchun).
 * Noma’lum yo‘l bo‘lsa — bosh sahifalar.
 */
export function alternatesFor(path: string): L10n {
  const clean = path.replace(/\/+$/, '') || '/'
  const isRu = clean === '/ru' || clean.startsWith('/ru/')
  const l: Locale = isRu ? 'ru' : 'uz'
  const rest = isRu ? clean.slice(3) || '/' : clean

  if (rest === '/') return { uz: homePath('uz'), ru: homePath('ru') }

  for (const key of Object.keys(SECTION_PATHS) as (keyof typeof SECTION_PATHS)[]) {
    const base = SECTION_PATHS[key][l]
    if (rest === base) return { uz: hubPath(key, 'uz'), ru: hubPath(key, 'ru') }
    if (rest.startsWith(`${base}/`)) {
      const slug = rest.slice(base.length + 1)
      if (key === 'cars') return carPath(slug)
      const svc = Object.values(SERVICE_SLUGS).find((s) => s[l] === slug)
      if (svc) return servicePath(svc)
    }
  }
  return { uz: homePath('uz'), ru: homePath('ru') }
}
