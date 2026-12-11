import type { L10n } from './site'

/**
 * TEKSHIRILMAGAN DA’VOLAR
 *
 * Eski saytda yozilgan, lekin hech qayerda tasdiqlanmagan raqamlar va va’dalar.
 * Saytda faqat `confirmed: true` bo‘lganlari ko‘rinadi («Nega biz» bo‘limiga qo‘shiladi).
 * Egasi har birini tekshirib: to‘g‘ri bo‘lsa — `confirmed: true` qiladi (kerak bo‘lsa matnini tuzatadi),
 * noto‘g‘ri bo‘lsa — qatorni o‘chiradi.
 */
export interface Fact {
  id: string
  text: L10n
  confirmed: boolean
  /** Bu da’vo qayerdan kelgan */
  source: string
}

export const facts: Fact[] = [
  // TODO: egasi tasdiqlasin
  {
    id: 'experience-years',
    text: { uz: '8 yillik tajriba', ru: '8 лет опыта' },
    confirmed: false,
    source: 'eski sayt, statistika: "8yil — Yillik tajriba"',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'headlights-restored',
    text: { uz: '2000 dan ortiq tiklangan fara', ru: 'Более 2000 восстановленных фар' },
    confirmed: false,
    source: 'eski sayt, statistika: "2000+ Tuzatilgan faralar"',
  },
  // TODO: egasi tasdiqlasin (bunday da’voni isbotlab bo‘lmaydi — olib tashlash tavsiya etiladi)
  {
    id: 'satisfaction-100',
    text: { uz: '100% mijoz mamnuniyati', ru: '100% довольных клиентов' },
    confirmed: false,
    source: 'eski sayt, statistika: "100% Mijoz mamnuniyati"',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'models-50',
    text: { uz: '50 dan ortiq avtomobil modeli', ru: 'Более 50 моделей автомобилей' },
    confirmed: false,
    source: 'eski sayt, statistika: "50+ Avtomobil modellari"',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'optics-bosch-valeo',
    text: { uz: 'Bosch va Valeo optikasi', ru: 'Оптика Bosch и Valeo' },
    confirmed: false,
    source: 'eski sayt, "Linza almashtirish" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'warranty-12m',
    text: { uz: '12 oylik kafolat', ru: 'Гарантия 12 месяцев' },
    confirmed: false,
    source: 'eski sayt, "Linza almashtirish" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'result-guaranteed',
    text: { uz: 'Natija kafolatlangan', ru: 'Результат гарантирован' },
    confirmed: false,
    source: 'eski sayt, "Fara tiklash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'led-6000k',
    text: { uz: 'LED: 6000K oq rang', ru: 'LED: белый свет 6000K' },
    confirmed: false,
    source: 'eski sayt, "LED o‘rnatish" kartochkasi va oldin/keyin bloki',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'led-canbus',
    text: { uz: 'LED CANbus bilan mos', ru: 'LED совместимы с CANbus' },
    confirmed: false,
    source: 'eski sayt, "LED o‘rnatish" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'led-5x',
    text: { uz: 'LED galogendan 5 baravar yorqin', ru: 'LED в 5 раз ярче галогена' },
    confirmed: false,
    source: 'eski sayt, "LED o‘rnatish" kartochkasi',
  },
  // TODO: egasi tasdiqlasin (DRL sozlash xizmati umuman bormi?)
  {
    id: 'drl-custom',
    text: {
      uz: 'Kunduzgi chiroqlarni (DRL) sozlash: ketma-ket, statik, «nafas oluvchi»',
      ru: 'Настройка ходовых огней (DRL): бегущие, статичные, «дышащие»',
    },
    confirmed: false,
    source: 'eski sayt, "DRL sozlash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'drl-rgb',
    text: { uz: 'RGB kunduzgi chiroqlar', ru: 'RGB ходовые огни' },
    confirmed: false,
    source: 'eski sayt, "DRL sozlash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'adaptive-lighting',
    text: { uz: 'Adaptiv yoritish o‘rnatish', ru: 'Установка адаптивного освещения' },
    confirmed: false,
    source: 'eski sayt, "To‘liq yangilash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'bixenon-wiring',
    text: { uz: 'Bi-ksenon o‘rnatish va elektr simlarini yangilash', ru: 'Установка би-ксенона и замена проводки' },
    confirmed: false,
    source: 'eski sayt, "To‘liq yangilash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'uv-coating',
    text: {
      uz: 'Polirovkadan keyin UV himoya qoplamasi',
      ru: 'УФ-защитное покрытие после полировки',
    },
    confirmed: false,
    source: 'eski sayt, "Fara tiklash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'ceramic-coating',
    text: { uz: 'Keramik qoplama', ru: 'Керамическое покрытие' },
    confirmed: false,
    source: 'eski sayt, "Premium sayqallash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'polish-3-stage',
    text: { uz: '3 bosqichli polirovka', ru: '3-этапная полировка' },
    confirmed: false,
    source: 'eski sayt, "Premium sayqallash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'same-day',
    text: { uz: 'Bir kunda tayyor', ru: 'Готово за один день' },
    confirmed: false,
    source: 'eski sayt, "Premium sayqallash" kartochkasi',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'original-headlights',
    text: { uz: 'Original faralar sotuvi', ru: 'Продажа оригинальных фар' },
    confirmed: false,
    source: 'eski sayt, hero: "Fara sotish — Yangi · Original · Sifatli"',
  },
  // TODO: egasi tasdiqlasin
  {
    id: 'fair-price-buyback',
    text: { uz: 'Faralarni tez va adolatli narxda sotib olamiz', ru: 'Быстро выкупаем фары по честной цене' },
    confirmed: false,
    source: 'eski sayt, hero: "Fara sotib olish — Tez · Adolatli narx"',
  },
]

export const confirmedFacts = (): Fact[] => facts.filter((f) => f.confirmed)

/**
 * OCHIQ SAVOLLAR — saytda hozircha umumiy javob turibdi, egasi aniq ma’lumot bersa, matnlar yangilanadi.
 * (FAQ javoblari: data/faq.ts)
 */
export const openQuestions: string[] = [
  // TODO: egasi tasdiqlasin
  'Narxlar: polirovka, linza qo‘yish, steklo almashtirish, remont — taxminiy narx yoki "…dan boshlab" narxlar.',
  // TODO: egasi tasdiqlasin
  'Ish muddati: har bir xizmat odatda qancha vaqt oladi (soat/kun).',
  // TODO: egasi tasdiqlasin
  'Kafolat: bormi, qaysi xizmatlarga va qancha muddatga.',
  // TODO: egasi tasdiqlasin
  'Oldindan yozilish shartmi yoki to‘g‘ridan-to‘g‘ri kelaversa bo‘ladimi.',
  // TODO: egasi tasdiqlasin
  'LED/linza qonuniyligi: mijozlarga rasmiy talablar haqida nima deb tushuntirasiz.',
  // TODO: egasi tasdiqlasin
  'Polirovkadan keyin qanday himoya qoplamasi ishlatiladi.',
  // TODO: egasi tasdiqlasin
  'Telegram @username (hozir telefon raqami orqali havola ishlatilyapti).',
  // TODO: egasi tasdiqlasin
  '"Qotgan fara" deganda nima nazarda tutilgan — matnda hozircha "ishlamay qolgan" deb yozildi.',
  // TODO: egasi tasdiqlasin
  'Xizmat sahifalaridagi "Ish qanday bajariladi" bo‘limi umumiy yozilgan — ustaning o‘z usuliga mosligini tekshirish.',
]
