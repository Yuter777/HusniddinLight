import type { L10n } from './site'

// Biznes haqidagi barcha ma’lumot shu yerda. Sayt (sahifalar, JSON-LD, footer, tugmalar) faqat shu fayldan oladi.
export const business = {
  name: 'DALNIY.UZ',

  phone: '+998943201161', // tel: havolalar va JSON-LD uchun
  phoneDisplay: '+998 94 320 11 61',

  telegram: {
    // Eski koddagi havola: tg://resolve?phone=998943201161 — u faqat Telegram ilovasi o‘rnatilgan bo‘lsa ochiladi.
    // Quyidagisi o‘sha raqamga brauzerda ham ishlaydigan ekvivalent havola.
    // TODO: egasi tasdiqlasin — Telegram’da @username bo‘lsa, shu yerga https://t.me/<username> ni qo‘ying.
    url: 'https://t.me/+998943201161',
  },

  instagram: {
    url: 'https://www.instagram.com/hussn1dd1n__/',
    handle: 'hussn1dd1n__',
  },

  map: {
    url: 'https://yandex.uz/maps/-/CPg5JV4~',
    // Yandex Xaritalardagi tashkilot kartochkasi (qisqa havola shu kartochkaga olib boradi).
    yandexOrgId: '221477491727',
    // Koordinatalar Yandex xaritadagi nuqtadan olingan (yuqoridagi havola).
    lat: 41.232038,
    lng: 69.211522,
    zoom: 16,
  },

  address: {
    uz: {
      place: 'Sergeli avtobozori',
      district: 'Sergeli tumani',
      city: 'Toshkent',
      country: 'O‘zbekiston',
    },
    ru: {
      place: 'Сергелийский авторынок',
      district: 'Сергелийский район',
      city: 'Ташкент',
      country: 'Узбекистан',
    },
  } satisfies L10n<{ place: string; district: string; city: string; country: string }>,

  hours: {
    // schema.org formatida
    days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:00',
    closes: '18:00',
    label: {
      uz: 'Seshanba–yakshanba, 09:00–18:00',
      ru: 'Вторник–воскресенье, 09:00–18:00',
    } satisfies L10n,
    short: {
      uz: 'Sesh–Yak, 09:00–18:00',
      ru: 'Вт–Вс, 09:00–18:00',
    } satisfies L10n,
    dayOff: {
      uz: 'Dushanba — dam olish kuni',
      ru: 'Понедельник — выходной',
    } satisfies L10n,
  },
} as const

export function telHref(): string {
  return `tel:${business.phone}`
}

/** "Sergeli avtobozori, Sergeli tumani, Toshkent" */
export function addressLine(locale: keyof typeof business.address): string {
  const a = business.address[locale]
  return `${a.place}, ${a.district}, ${a.city}`
}
