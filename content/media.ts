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

// Egasi tayyorlagan rasmlar: bir xil kadr (salondan, tungi trassa), avval galogen, keyin LED linza bilan.
// TODO: egasi tasdiqlasin — bu ustaxonaning haqiqiy ishi bo‘lsa, sample: false qiling («Namuna rasm» belgisi yo‘qoladi).
export const ledCompare: ComparePair = {
  before: {
    src: '/images/led-taqqoslash/yol-galogen.webp',
    width: 1376,
    height: 768,
    alt: {
      uz: 'Kechasi trassa salondan: galogen faraning sarg‘ish, xira nuri yo‘lni yaqingacha yoritadi',
      ru: 'Ночная трасса из салона: желтоватый тусклый свет галогеновых фар освещает дорогу недалеко',
    },
  },
  after: {
    src: '/images/led-taqqoslash/yol-led-linza.webp',
    width: 1376,
    height: 768,
    alt: {
      uz: 'O‘sha trassa LED linza bilan: oq va yorqin nur yo‘lni, chetlarini va belgilarni uzoqqacha yoritadi',
      ru: 'Та же трасса с LED линзами: белый яркий свет освещает дорогу, обочины и знаки далеко вперёд',
    },
  },
  beforeLabel: { uz: 'Galogen', ru: 'Галоген' },
  afterLabel: { uz: 'LED linza', ru: 'LED линза' },
  title: {
    uz: 'LED linza qo‘yilgandan keyin yo‘l qanday yoritiladi',
    ru: 'Как светит на дорогу после установки LED линз',
  },
  caption: {
    uz: 'Chapda — galogen fara, o‘ngda — o‘sha yo‘l LED linza bilan. Slayderni suring.',
    ru: 'Слева — галогеновые фары, справа — та же дорога с LED линзами. Двигайте ползунок.',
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
