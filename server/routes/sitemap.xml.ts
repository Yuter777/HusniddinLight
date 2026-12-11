import { DEFAULT_LOCALE, LOCALES, absoluteUrl } from '../../content/site'
import { allPages } from '../../data/pages'

// sitemap.xml: har bir sahifa ikkala tilda, hreflang (uz, ru, x-default) bilan.
// Prerender paytida statik fayl bo‘lib chiqadi: .output/public/sitemap.xml
export default defineEventHandler((event) => {
  const pages = allPages()

  const urls = pages.flatMap((page) =>
    LOCALES.map((l) => {
      const links = [
        ...LOCALES.map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${absoluteUrl(page[alt])}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(page[DEFAULT_LOCALE])}"/>`,
      ].join('\n')
      return `  <url>\n    <loc>${absoluteUrl(page[l])}</loc>\n${links}\n  </url>`
    }),
  )

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
})
