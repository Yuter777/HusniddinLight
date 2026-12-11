import type { L10n } from './site'

export interface MediaImage {
  src: string
  width: number
  height: number
  alt: L10n
}

export interface PhotoCredit {
  name: string
  url: string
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
  /**
   * 'slider' — bitta kadr (bir xil joy, bir xil burchak), slayder bilan solishtiriladi.
   * 'side' — ikki xil kadr, yonma-yon ko‘rsatiladi (ustma-ust qo‘yib bo‘lmaydi).
   */
  layout: 'slider' | 'side'
  /** Begona fotolar mualliflari (masalan, Unsplash). Saytda rasm ostida ko‘rsatiladi. */
  credits?: PhotoCredit[]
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
  layout: 'slider',
}

// Hozircha Unsplash’dan namuna fotolar (Unsplash License — tijoriy saytda bepul ishlatish mumkin).
// Ular ikki xil joyda olingani uchun yonma-yon ko‘rsatiladi.
// TODO: ustaxonaning o‘z fotolari kelsa (SEO_CHECKLIST.md → «Kerakli rasmlar»: bir xil joy, bir xil burchak,
// kechasi, avval galogen, keyin LED linza bilan) — almashtiring, layout: 'slider', sample: false, credits olib tashlansin.
export const ledCompare: ComparePair = {
  before: {
    src: '/images/led-taqqoslash/yol-galogen.jpg',
    width: 1600,
    height: 934,
    alt: {
      uz: 'Kechasi yo‘l haydovchi ko‘zidan: sarg‘ish, xira fara nuri yo‘lning faqat yaqin qismini yoritadi',
      ru: 'Ночная дорога глазами водителя: тусклый желтоватый свет фар освещает только ближний участок',
    },
  },
  after: {
    src: '/images/led-taqqoslash/yol-led-linza.jpg',
    width: 1600,
    height: 900,
    alt: {
      uz: 'Kechasi qorong‘i yo‘l oq va yorqin fara nuri bilan uzoqqacha yoritilgan',
      ru: 'Тёмная ночная дорога, ярко освещённая белым светом фар далеко вперёд',
    },
  },
  beforeLabel: { uz: 'Galogen', ru: 'Галоген' },
  afterLabel: { uz: 'LED linza', ru: 'LED линза' },
  title: {
    uz: 'LED linza qo‘yilgandan keyin yo‘l qanday yoritiladi',
    ru: 'Как светит на дорогу после установки LED линз',
  },
  caption: {
    uz: 'Galogen faraning nuri sarg‘ish va xira — yo‘lning faqat yaqin qismi ko‘rinadi. LED linzaning nuri oq va yorqin — yo‘l uzoqqacha yoritiladi.',
    ru: 'У галогеновой фары свет желтоватый и тусклый — видно только ближний участок дороги. У LED линзы свет белый и яркий — дорога освещена далеко вперёд.',
  },
  sample: true,
  layout: 'side',
  credits: [
    { name: 'Kelly Sikkema', url: 'https://unsplash.com/photos/4KzwQGsDRvA' },
    { name: 'Enq 1998', url: 'https://unsplash.com/photos/rk5tpUuVNt4' },
  ],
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
