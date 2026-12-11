/**
 * schema.org (JSON-LD) obyektlari.
 * Hammasi content/business.ts va content/site.ts dan olinadi.
 */
import { business } from '~/content/business'
import { ogImage } from '~/content/media'
import { SITE_NAME, SITE_URL, absoluteUrl, type Locale } from '~/content/site'

export const BUSINESS_ID = `${SITE_URL}/#business`
export const WEBSITE_ID = `${SITE_URL}/#website`

type Json = Record<string, unknown>

function postalAddress(l: Locale): Json {
  const a = business.address[l]
  return {
    '@type': 'PostalAddress',
    streetAddress: `${a.place}, ${a.district}`,
    addressLocality: a.city,
    addressCountry: 'UZ',
  }
}

/** To‘liq AutoRepair (LocalBusiness) — bosh sahifada. */
export function businessSchema(l: Locale, description: string): Json {
  return {
    '@type': 'AutoRepair',
    '@id': BUSINESS_ID,
    name: business.name,
    description,
    url: `${SITE_URL}/`,
    telephone: business.phone,
    image: absoluteUrl(ogImage.src),
    logo: absoluteUrl('/icon-512.png'),
    address: postalAddress(l),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.map.lat,
      longitude: business.map.lng,
    },
    hasMap: business.map.url,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...business.hours.days],
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    areaServed: { '@type': 'City', name: business.address[l].city },
    sameAs: [business.instagram.url, business.telegram.url],
  }
}

/** Boshqa sahifalarda xizmat ko‘rsatuvchiga qisqa havola. */
export function businessRef(l: Locale): Json {
  return {
    '@type': 'AutoRepair',
    '@id': BUSINESS_ID,
    name: business.name,
    url: `${SITE_URL}/`,
    telephone: business.phone,
    address: postalAddress(l),
  }
}

export function websiteSchema(l: Locale): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    inLanguage: l,
    publisher: { '@id': BUSINESS_ID },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function serviceSchema(opts: { name: string; description: string; path: string; l: Locale }): Json {
  return {
    '@type': 'Service',
    '@id': `${absoluteUrl(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: businessRef(opts.l),
    areaServed: { '@type': 'City', name: business.address[opts.l].city },
  }
}

/** <script type="application/ld+json"> ichiga xavfsiz yoziladigan matn. */
export function jsonLdString(graph: Json[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}
