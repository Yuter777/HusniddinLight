import type { Locale } from '~/content/site'

type Views = typeof import('~/data/views')

/** Joriy til (uz | ru). */
export function useLocale() {
  const { locale } = useI18n()
  return computed(() => locale.value as Locale)
}

/**
 * Sahifa ma’lumotini data/views.ts dan oladi.
 * Prerender paytida serverda ishlaydi va natija sahifa payload’iga yoziladi;
 * brauzerda data fayllar faqat kerak bo‘lsa (payload topilmasa) yuklanadi.
 */
export function useView<T>(name: string, pick: (views: Views, locale: Locale) => T) {
  const locale = useLocale()
  return useAsyncData(
    () => `${name}:${locale.value}`,
    async () => pick(await import('~/data/views'), locale.value),
    { deep: false },
  )
}
