<template>
  <div v-if="data">
    <!-- 1. Hero: nima, qayerda, qanday bog‘lanish -->
    <section class="hero-bg relative overflow-hidden border-b border-ink-700">
      <div class="container-page grid items-center gap-8 pb-10 pt-8 sm:pt-12 md:grid-cols-[1.15fr_1fr] md:gap-10 lg:pb-16 lg:pt-16">
        <div>
          <p class="inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-800 px-3 py-1.5 text-sm font-medium text-muted">
            <AppIcon name="pin" :size="16" class="text-accent" />
            {{ t('home.eyebrow') }}
          </p>
          <h1 class="mt-4 text-[1.875rem] font-extrabold leading-[1.15] tracking-tight text-fg sm:text-[2.5rem] lg:text-[3rem]">
            {{ t('home.h1') }}
          </h1>
          <p class="mt-4 max-w-prose text-[1.125rem] text-muted">{{ t('home.lead') }}</p>
          <div class="mt-6">
            <CtaButtons />
          </div>
          <ul class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-muted">
            <li class="flex items-center gap-2">
              <AppIcon name="clock" :size="18" class="text-accent" />
              {{ business.hours.short[locale] }}
            </li>
            <li>
              <a :href="telHref()" class="flex min-h-[32px] items-center gap-2 hover:text-fg">
                <AppIcon name="phone" :size="18" class="text-accent" />
                {{ business.phoneDisplay }}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <NuxtImg
            :src="heroImage.src"
            :width="heroImage.width"
            :height="heroImage.height"
            :alt="heroImage.alt[locale]"
            format="webp"
            sizes="xs:100vw sm:100vw md:50vw lg:540px"
            :preload="{ fetchPriority: 'high' }"
            fetchpriority="high"
            loading="eager"
            class="h-auto w-full rounded-2xl border border-ink-700"
          />
        </div>
      </div>
    </section>

    <!-- 2. Xizmatlar -->
    <section id="services" aria-labelledby="services-title" class="section scroll-mt-20">
      <div class="container-page">
        <h2 id="services-title" class="h2">{{ t('home.servicesTitle') }}</h2>
        <p class="lead">{{ t('home.servicesLead') }}</p>
        <ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="s in data.services" :key="s.id">
            <LazyServiceCard hydrate-never :service="s" />
          </li>
        </ul>
      </div>
    </section>

    <!-- 3. Oldin / keyin -->
    <section id="results" aria-labelledby="results-title" class="section scroll-mt-20 border-y border-ink-700 bg-ink-900">
      <div class="container-page">
        <h2 id="results-title" class="h2">{{ t('home.resultsTitle') }}</h2>
        <p class="lead">{{ t('home.resultsLead') }}</p>
        <div class="mt-8 grid gap-10 md:grid-cols-2 md:gap-8">
          <div v-for="c in compares" :key="c.title">
            <h3 class="mb-3 text-xl font-bold text-fg">{{ c.title }}</h3>
            <LazyCompareSideBySide
              v-if="c.layout === 'side'"
              hydrate-never
              :before="c.before"
              :after="c.after"
              :before-label="c.beforeLabel"
              :after-label="c.afterLabel"
              :caption="c.caption"
              :sample="c.sample"
              :credits="c.credits"
            />
            <LazyCompareSlider
              v-else
              hydrate-on-visible
              :before="c.before"
              :after="c.after"
              :before-label="c.beforeLabel"
              :after-label="c.afterLabel"
              :caption="c.caption"
              :sample="c.sample"
              :label="c.title"
            />
            <NuxtLink :to="c.link" class="mt-3 inline-flex min-h-[48px] items-center gap-1 font-semibold text-accent hover:underline">
              {{ c.linkLabel }}
              <AppIcon name="arrowRight" :size="18" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Mashinalar -->
    <section id="cars" aria-labelledby="cars-title" class="section scroll-mt-20">
      <div class="container-page">
        <h2 id="cars-title" class="h2">{{ t('home.carsTitle') }}</h2>
        <p class="lead">{{ t('home.carsLead') }}</p>
        <ul class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          <li v-for="c in data.cars" :key="c.slug">
            <LazyCarCard hydrate-never :car="c" />
          </li>
        </ul>
      </div>
    </section>

    <!-- 5. Nega biz -->
    <section id="why" aria-labelledby="why-title" class="section scroll-mt-20 border-y border-ink-700 bg-ink-900">
      <div class="container-page">
        <h2 id="why-title" class="h2">{{ t('home.whyTitle') }}</h2>
        <ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="w in data.why" :key="w.title" class="card p-5">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <AppIcon :name="w.icon === 'check' ? 'check' : w.icon" :size="22" />
            </span>
            <h3 class="mt-4 text-lg font-bold text-fg">{{ w.title }}</h3>
            <p v-if="w.text" class="mt-2 text-muted">{{ w.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- 6. Manzil va xarita -->
    <section id="location" aria-labelledby="location-title" class="section scroll-mt-20">
      <div class="container-page grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-start">
        <div>
          <h2 id="location-title" class="h2">{{ t('home.locationTitle') }}</h2>
          <dl class="mt-6 space-y-5">
            <div class="relative pl-9">
              <dt class="text-sm font-medium text-muted">
                <AppIcon name="pin" class="absolute left-0 top-1 text-accent" />
                {{ t('contact.address') }}
              </dt>
              <dd class="text-lg font-semibold text-fg">{{ business.address[locale].place }}</dd>
              <dd class="text-muted">{{ business.address[locale].district }}, {{ business.address[locale].city }}</dd>
            </div>
            <div class="relative pl-9">
              <dt class="text-sm font-medium text-muted">
                <AppIcon name="clock" class="absolute left-0 top-1 text-accent" />
                {{ t('contact.hours') }}
              </dt>
              <dd class="text-lg font-semibold text-fg">{{ business.hours.label[locale] }}</dd>
              <dd class="text-muted">{{ business.hours.dayOff[locale] }}</dd>
            </div>
            <div class="relative pl-9">
              <dt class="text-sm font-medium text-muted">
                <AppIcon name="phone" class="absolute left-0 top-1 text-accent" />
                {{ t('contact.phone') }}
              </dt>
              <dd>
                <a :href="telHref()" class="inline-flex min-h-[48px] items-center text-lg font-semibold text-fg hover:text-accent">{{ business.phoneDisplay }}</a>
              </dd>
            </div>
          </dl>
        </div>
        <LazyMapEmbed hydrate-on-visible />
      </div>
    </section>

    <!-- 7. FAQ -->
    <section id="faq" aria-labelledby="faq-title" class="section scroll-mt-20 border-t border-ink-700 bg-ink-900">
      <div class="container-page max-w-3xl">
        <h2 id="faq-title" class="h2">{{ t('home.faqTitle') }}</h2>
        <div class="mt-8">
          <LazyFaqList hydrate-never :items="data.faq" />
        </div>
      </div>
    </section>

    <!-- 8. Aloqa -->
    <LazyContactBlock hydrate-never />
  </div>
</template>

<script setup lang="ts">
import { business, telHref } from '~/content/business'
import { heroImage, ledCompare, polishCompare, type ComparePair } from '~/content/media'
import { homePath, servicePath, SERVICE_SLUGS } from '~/data/routes'

const { t } = useI18n()
const locale = useLocale()

const { data } = await useView('home', (v, l) => v.homeView(l))
if (!data.value) throw createError({ statusCode: 500, statusMessage: 'Home data missing', fatal: true })

const toView = (p: ComparePair, slug: keyof typeof SERVICE_SLUGS, linkName: string) => {
  const l = locale.value
  return {
    title: p.title[l],
    caption: p.caption[l],
    sample: p.sample,
    layout: p.layout,
    credits: p.credits ?? [],
    beforeLabel: p.beforeLabel[l],
    afterLabel: p.afterLabel[l],
    before: { ...p.before, alt: p.before.alt[l] },
    after: { ...p.after, alt: p.after.alt[l] },
    link: servicePath(SERVICE_SLUGS[slug])[l],
    linkLabel: linkName,
  }
}

const compares = computed(() => {
  const svc = Object.fromEntries((data.value?.services ?? []).map((s) => [s.id, s.name]))
  return [toView(polishCompare, 'polish', svc.polish ?? ''), toView(ledCompare, 'led', svc.led ?? '')]
})

usePageSeo({
  title: () => t('home.title'),
  description: () => t('home.description'),
  breadcrumbs: () => [{ name: t('nav.home'), path: homePath(locale.value) }],
  schema: () => [
    businessSchema(locale.value, t('home.description')),
    websiteSchema(locale.value),
    faqSchema(data.value?.faq ?? []),
  ],
})
</script>

