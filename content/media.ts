import type { L10n } from './site'

export interface MediaImage {
  src: string
  width: number
  height: number
  alt: L10n
}

export interface ComparePair {
  before: MediaImage
  after: MediaImage
  beforeLabel: L10n
  afterLabel: L10n
  title: L10n
  caption: L10n
  /**
   * true — rasm namuna (haqiqiy ish rasmi emas). Saytda «Namuna rasm» belgisi chiqadi.
   * Haqiqiy rasmlar qo‘yilgach, false qiling.
   */
  sample: boolean
}

// TODO: egasi tasdiqlasin — bu juftlik haqiqiy ish rasmi emas (AI bilan yaratilganga o‘xshaydi).
// Haqiqiy "oldin/keyin" rasmlari bilan almashtiring va sample: false qiling.
export const polishCompare: ComparePair = {
  before: {
    src: '/images/oldin-keyin/fara-polirovka-oldin.webp',
    width: 1536,
    height: 1024,
    alt: {
      uz: 'Polirovkadan oldin: sarg‘aygan va xira fara',
      ru: 'До полировки: пожелтевшая мутная фара',
    },
  },
  after: {
    src: '/images/oldin-keyin/fara-polirovka-keyin.webp',
    width: 1536,
    height: 1024,
    alt: {
      uz: 'Polirovkadan keyin: tiniq fara',
      ru: 'После полировки: прозрачная фара',
    },
  },
  beforeLabel: { uz: 'Oldin', ru: 'До' },
  afterLabel: { uz: 'Keyin', ru: 'После' },
  title: { uz: 'Fara tozalash va polirovka', ru: 'Полировка фар' },
  caption: {
    uz: 'Sarg‘aygan, xira fara va o‘sha fara polirovkadan keyin. Slayderni suring.',
    ru: 'Пожелтевшая мутная фара и она же после полировки. Двигайте ползунок.',
  },
  sample: true,
}

// TODO: haqiqiy rasmlar kerak (SEO_CHECKLIST.md → «Kerakli rasmlar»).
// Bir xil joy, bir xil burchak, kechasi: chapda galogen, o‘ngda LED linza bilan. Gorizontal, kamida 1600px.
export const ledCompare: ComparePair = {
  before: {
    src: '/images/placeholders/yol-galogen.svg',
    width: 1600,
    height: 900,
    alt: {
      uz: 'Kechki yo‘l: galogen fara bilan (namuna rasm)',
      ru: 'Ночная дорога с галогеновыми фарами (пример)',
    },
  },
  after: {
    src: '/images/placeholders/yol-led-linza.svg',
    width: 1600,
    height: 900,
    alt: {
      uz: 'Kechki yo‘l: LED linza bilan (namuna rasm)',
      ru: 'Ночная дорога с LED линзами (пример)',
    },
  },
  beforeLabel: { uz: 'Galogen', ru: 'Галоген' },
  afterLabel: { uz: 'LED linza', ru: 'LED линза' },
  title: {
    uz: 'LED linza qo‘yilgandan keyin yo‘l qanday yoritiladi',
    ru: 'Как светит на дорогу после установки LED линз',
  },
  caption: {
    uz: 'Chapda — oddiy galogen fara, o‘ngda — o‘sha mashina LED linza bilan. Haqiqiy rasmlar tez orada qo‘shiladi.',
    ru: 'Слева — обычная галогеновая фара, справа — та же машина с LED линзами. Реальные фото скоро добавим.',
  },
  sample: true,
}

/** Bosh sahifadagi asosiy rasm */
export const heroImage: MediaImage = {
  src: '/images/oldin-keyin/fara-polirovka-keyin.webp',
  width: 1536,
  height: 1024,
  alt: {
    uz: 'Tozalangan va polirovka qilingan tiniq fara',
    ru: 'Чистая отполированная фара',
  },
}

/** Ijtimoiy tarmoqlarda ulashilganda chiqadigan rasm (1200×630) */
export const ogImage = {
  src: '/og/dalniy-uz.jpg',
  width: 1200,
  height: 630,
  alt: {
    uz: 'DALNIY.UZ — fara remonti va LED linza qo‘yish, Toshkent',
    ru: 'DALNIY.UZ — ремонт фар и установка LED линз, Ташкент',
  } satisfies L10n,
}
