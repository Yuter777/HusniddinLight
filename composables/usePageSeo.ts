import type { MaybeRefOrGetter } from 'vue'
import { ogImage } from '~/content/media'
import { DEFAULT_LOCALE, LOCALES, SITE_NAME, absoluteUrl, type Locale } from '~/content/site'
import { alternatesFor } from '~/data/routes'

export interface Crumb {
  name: string
  path: string
}

interface PageSeoOptions {
  /** Sahifa sarlavhasi, " | DALNIY.UZ" avtomatik qo‘shiladi */
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  breadcrumbs: MaybeRefOrGetter<Crumb[]>
  /** Qo‘shimcha JSON-LD obyektlari (BreadcrumbList avtomatik qo‘shiladi) */
  schema?: MaybeRefOrGetter<Record<string, unknown>[]>
}

const OG_LOCALE: Record<Locale, string> = { uz: 'uz_UZ', ru: 'ru_RU' }

/**
 * Har bir sahifa uchun: title, description, canonical, hreflang (uz, ru, x-default),
 * Open Graph, Twitter va JSON-LD.
 */
export function usePageSeo(opts: PageSeoOptions) {
  const route = useRoute()
  const locale = useLocale()

  const title = computed(() => `${toValue(opts.title)} | ${SITE_NAME}`)
  const description = computed(() => toValue(opts.description))
  const canonical = computed(() => absoluteUrl(route.path))
  const alternates = computed(() => alternatesFor(route.path))
  const image = absoluteUrl(ogImage.src)
  const imageAlt = computed(() => ogImage.alt[locale.value])

  useHead({
    link: () => [
      { rel: 'canonical', href: canonical.value },
      ...LOCALES.map((l) => ({ rel: 'alternate', hreflang: l, href: absoluteUrl(alternates.value[l]) })),
      { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(alternates.value[DEFAULT_LOCALE]) },
    ],
    script: () => [
      {
        type: 'application/ld+json',
        key: 'jsonld',
        innerHTML: jsonLdString([...(toValue(opts.schema) ?? []), breadcrumbSchema(toValue(opts.breadcrumbs))]),
      },
    ],
  })

  useSeoMeta({
    title,
    description,
    ogType: 'website',
    ogSiteName: SITE_NAME,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonical,
    ogLocale: () => OG_LOCALE[locale.value],
    ogLocaleAlternate: () => LOCALES.filter((l) => l !== locale.value).map((l) => OG_LOCALE[l]),
    ogImage: image,
    ogImageWidth: ogImage.width,
    ogImageHeight: ogImage.height,
    ogImageAlt: imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    twitterImageAlt: imageAlt,
  })
}
