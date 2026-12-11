<template>
  <div v-if="s">
    <AppBreadcrumbs :items="crumbs" />

    <section class="container-page pb-10 pt-6 sm:pb-14">
      <div class="grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-start">
        <div>
          <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <AppIcon :name="icon" :size="24" />
          </span>
          <h1 class="mt-4 text-[1.875rem] font-extrabold leading-[1.15] tracking-tight text-fg sm:text-[2.5rem]">
            {{ s.h1 }}
          </h1>
          <div class="prose-text mt-4 max-w-prose text-[1.0625rem] text-muted">
            <p v-for="(p, i) in s.lead" :key="i">{{ p }}</p>
          </div>
          <div class="mt-6">
            <CtaButtons />
          </div>
        </div>

        <aside class="card p-5 sm:p-6" aria-labelledby="problems-title">
          <h2 id="problems-title" class="text-xl font-bold text-fg">{{ t('service.problemsTitle') }}</h2>
          <ul class="check-list mt-4 space-y-3">
            <li v-for="(p, i) in s.problems" :key="i">
              <AppIcon name="check" :size="20" class="mt-0.5 shrink-0 text-accent" />
              <span>{{ p }}</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <section v-if="compare" aria-labelledby="compare-title" class="section border-y border-ink-700 bg-ink-900">
      <div class="container-page max-w-4xl">
        <h2 id="compare-title" class="h2">{{ compare.title }}</h2>
        <div class="mt-6">
          <LazyCompareSideBySide
            v-if="compare.layout === 'side'"
            hydrate-never
            :before="compare.before"
            :after="compare.after"
            :before-label="compare.beforeLabel"
            :after-label="compare.afterLabel"
            :caption="compare.caption"
            :sample="compare.sample"
            :credits="compare.credits"
            sizes="xs:100vw sm:50vw md:440px"
          />
          <LazyCompareSlider
            v-else
            hydrate-on-visible
            :before="compare.before"
            :after="compare.after"
            :before-label="compare.beforeLabel"
            :after-label="compare.afterLabel"
            :caption="compare.caption"
            :sample="compare.sample"
            :label="compare.title"
            sizes="xs:100vw sm:100vw md:800px"
          />
        </div>
      </div>
    </section>

    <section aria-labelledby="steps-title" class="section">
      <div class="container-page">
        <h2 id="steps-title" class="h2">{{ t('service.stepsTitle') }}</h2>
        <ol class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(step, i) in s.steps" :key="i" class="card flex gap-4 p-5">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-accent-ink">{{ i + 1 }}</span>
            <span class="text-fg">{{ step }}</span>
          </li>
        </ol>
      </div>
    </section>

    <section v-if="s.cars.length" aria-labelledby="cars-title" class="section border-t border-ink-700">
      <div class="container-page">
        <h2 id="cars-title" class="h2">{{ t('service.carsTitle') }}</h2>
        <ul class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          <li v-for="c in s.cars" :key="c.slug">
            <LazyCarCard hydrate-never :car="c" />
          </li>
        </ul>
      </div>
    </section>

    <section v-if="s.faq.length" aria-labelledby="faq-title" class="section border-t border-ink-700 bg-ink-900">
      <div class="container-page max-w-3xl">
        <h2 id="faq-title" class="h2">{{ t('service.faqTitle') }}</h2>
        <div class="mt-6">
          <LazyFaqList hydrate-never :items="s.faq" open-first />
        </div>
      </div>
    </section>

    <section aria-labelledby="related-title" class="section">
      <div class="container-page">
        <h2 id="related-title" class="h2">{{ t('service.relatedTitle') }}</h2>
        <ul class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="r in s.related" :key="r.id">
            <LazyServiceCard hydrate-never :service="r" />
          </li>
        </ul>
      </div>
    </section>

    <LazyContactBlock hydrate-never />
  </div>
</template>

<script setup lang="ts">
import { ledCompare, polishCompare } from '~/content/media'
import { homePath, hubPath } from '~/data/routes'

const { t } = useI18n()
const locale = useLocale()
const route = useRoute()
const slug = String(route.params.slug)

const { data } = await useView(`service-${slug}`, (v, l) => v.serviceView(slug, l))
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const s = computed(() => data.value)
const icon = computed(() => s.value?.icon ?? 'wrench')

const compare = computed(() => {
  const pair = s.value?.compare === 'polish' ? polishCompare : s.value?.compare === 'led' ? ledCompare : null
  if (!pair) return null
  const l = locale.value
  return {
    title: pair.title[l],
    caption: pair.caption[l],
    sample: pair.sample,
    layout: pair.layout,
    credits: pair.credits ?? [],
    beforeLabel: pair.beforeLabel[l],
    afterLabel: pair.afterLabel[l],
    before: { ...pair.before, alt: pair.before.alt[l] },
    after: { ...pair.after, alt: pair.after.alt[l] },
  }
})

const crumbs = computed(() => [
  { name: t('nav.home'), path: homePath(locale.value) },
  { name: t('nav.services'), path: hubPath('services', locale.value) },
  { name: s.value?.name ?? '', path: route.path },
])

usePageSeo({
  title: () => s.value?.seoTitle ?? '',
  description: () => s.value?.seoDescription ?? '',
  breadcrumbs: crumbs,
  schema: () => {
    if (!s.value) return []
    const list = [serviceSchema({ name: s.value.name, description: s.value.seoDescription, path: route.path, l: locale.value })]
    if (s.value.faq.length) list.push(faqSchema(s.value.faq))
    return list
  },
})
</script>
