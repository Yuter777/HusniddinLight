import type { L10n } from '../content/site'
import { cars } from './cars'
import { carPath, homePath, hubPath, servicePath } from './routes'
import { services } from './services'

/** Saytdagi barcha sahifalar, ikkala tilda (sitemap.xml va prerender ro‘yxati uchun). */
export function allPages(): L10n[] {
  return [
    { uz: homePath('uz'), ru: homePath('ru') },
    { uz: hubPath('services', 'uz'), ru: hubPath('services', 'ru') },
    ...services.map((s) => servicePath(s.slug)),
    { uz: hubPath('cars', 'uz'), ru: hubPath('cars', 'ru') },
    ...cars.map((c) => carPath(c.slug)),
  ]
}
