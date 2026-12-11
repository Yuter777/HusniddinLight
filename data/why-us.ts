import { business } from '../content/business'
import { confirmedFacts } from '../content/facts'
import type { L10n } from '../content/site'
import { cars } from './cars'
import { services } from './services'

export type WhyIcon = 'tools' | 'car' | 'pin' | 'clock' | 'check'

export interface WhyItem {
  icon: WhyIcon
  title: L10n
  text: L10n
}

/**
 * «Nega biz» — faqat tasdiqlangan ma’lumotlardan:
 * xizmatlar ro‘yxati, modellar ro‘yxati, manzil va ish vaqti.
 * content/facts.ts da confirmed: true qilingan faktlar avtomatik qo‘shiladi.
 */
export function whyUs(): WhyItem[] {
  const base: WhyItem[] = [
    {
      icon: 'tools',
      title: { uz: 'Fara ishlari bir joyda', ru: 'Все работы с фарами в одном месте' },
      text: {
        uz: `${services.length} xil xizmat: remont, linza, polirovka, steklo, sozlash, sotish va sotib olish.`,
        ru: `${services.length} видов услуг: ремонт, линзы, полировка, стекло, регулировка, продажа и скупка.`,
      },
    },
    {
      icon: 'car',
      title: { uz: 'Ommabop va xorijiy mashinalar', ru: 'Популярные и иномарки' },
      text: {
        uz: `Spark, Cobalt, Gentra’dan tortib BMW va Mercedes’gacha — ro‘yxatda ${cars.length} ta model.`,
        ru: `От Spark, Cobalt и Gentra до BMW и Mercedes — в списке ${cars.length} моделей.`,
      },
    },
    {
      icon: 'pin',
      title: { uz: business.address.uz.place, ru: business.address.ru.place },
      text: {
        uz: 'Topish oson: Toshkent, Sergeli tumani. Kelishdan oldin qo‘ng‘iroq qiling.',
        ru: 'Легко найти: Ташкент, Сергелийский район. Позвоните перед приездом.',
      },
    },
    {
      icon: 'clock',
      title: { uz: 'Haftada 6 kun', ru: '6 дней в неделю' },
      text: {
        uz: `${business.hours.label.uz}. ${business.hours.dayOff.uz}.`,
        ru: `${business.hours.label.ru}. ${business.hours.dayOff.ru}.`,
      },
    },
  ]

  const extra: WhyItem[] = confirmedFacts().map((f) => ({
    icon: 'check' as const,
    title: f.text,
    text: { uz: '', ru: '' },
  }))

  return [...base, ...extra]
}
