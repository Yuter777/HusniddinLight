/**
 * Sahifalar uchun tayyor ma’lumot (bitta tilda).
 * Komponentlar data fayllarni to‘g‘ridan-to‘g‘ri import qilmaydi: useAsyncData orqali shu funksiyalarni chaqiradi.
 * Shunda ikkala tildagi barcha matnlar JS bundle’ga tushmaydi — har sahifaga faqat o‘ziga keragi
 * (prerender paytida payload’ga yoziladi).
 */
import type { Locale } from '../content/site'
import { cars, findCar, type Car } from './cars'
import { homeFaq } from './faq'
import { carPath, servicePath } from './routes'
import { findServiceBySlug, getService, services, type Service, type ServiceIcon } from './services'
import { whyUs } from './why-us'

export interface ImageView {
  src: string
  width: number
  height: number
  alt: string
}

export interface ServiceCardView {
  id: string
  slug: string
  path: string
  name: string
  short: string
  icon: ServiceIcon
}

export interface CarCardView {
  slug: string
  path: string
  model: string
  brand: string
  fullName: string
  image: ImageView
}

export interface FaqView {
  q: string
  a: string
}

const serviceCard = (s: Service, l: Locale): ServiceCardView => ({
  id: s.id,
  slug: s.slug[l],
  path: servicePath(s.slug)[l],
  name: s.name[l],
  short: s.short[l],
  icon: s.icon,
})

const carCard = (c: Car, l: Locale): CarCardView => ({
  slug: c.slug,
  path: carPath(c.slug)[l],
  model: c.model,
  brand: c.brand,
  fullName: c.fullName,
  image: { src: c.image.src, width: c.image.width, height: c.image.height, alt: c.image.alt[l] },
})

const faqView = (items: { q: Record<Locale, string>; a: Record<Locale, string> }[], l: Locale): FaqView[] =>
  items.map((f) => ({ q: f.q[l], a: f.a[l] }))

/** Header/footer: barcha xizmat va modellar ro‘yxati (faqat nom va havola). */
export function navView(l: Locale) {
  return {
    services: services.map((s) => ({ name: s.name[l], path: servicePath(s.slug)[l] })),
    cars: cars.map((c) => ({ name: c.model, path: carPath(c.slug)[l] })),
  }
}

export function homeView(l: Locale) {
  return {
    services: services.map((s) => serviceCard(s, l)),
    cars: cars.map((c) => carCard(c, l)),
    faq: faqView(homeFaq, l),
    why: whyUs().map((w) => ({ icon: w.icon, title: w.title[l], text: w.text[l] })),
  }
}

export function servicesHubView(l: Locale) {
  return {
    services: services.map((s) => ({
      ...serviceCard(s, l),
      lead: s.lead[l][0],
      problems: s.problems[l].slice(0, 3),
    })),
  }
}

export function carsHubView(l: Locale) {
  return {
    cars: cars.map((c) => ({ ...carCard(c, l), services: c.services.map((id) => getService(id).name[l]) })),
  }
}

export function serviceView(slug: string, l: Locale) {
  const s = findServiceBySlug(slug, l)
  if (!s) return null
  return {
    id: s.id,
    icon: s.icon,
    name: s.name[l],
    seoTitle: s.seoTitle[l],
    seoDescription: s.seoDescription[l],
    h1: s.h1[l],
    lead: s.lead[l],
    problems: s.problems[l],
    steps: s.steps[l],
    compare: s.compare ?? null,
    faq: faqView(s.faq, l),
    related: s.related.map((id) => serviceCard(getService(id), l)),
    cars: cars.filter((c) => c.services.includes(s.id)).map((c) => carCard(c, l)),
  }
}

export function carView(slug: string, l: Locale) {
  const c = findCar(slug)
  if (!c) return null
  return {
    slug: c.slug,
    model: c.model,
    fullName: c.fullName,
    seoTitle: c.seoTitle[l],
    seoDescription: c.seoDescription[l],
    h1: c.h1[l],
    text: c.text[l],
    image: carCard(c, l).image,
    services: c.services.map((id) => serviceCard(getService(id), l)),
    otherCars: cars.filter((x) => x.slug !== c.slug).map((x) => ({ name: x.model, path: carPath(x.slug)[l] })),
  }
}

export type HomeView = ReturnType<typeof homeView>
export type ServiceView = NonNullable<ReturnType<typeof serviceView>>
export type CarView = NonNullable<ReturnType<typeof carView>>
