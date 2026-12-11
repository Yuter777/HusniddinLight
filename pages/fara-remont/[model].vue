<template>
  <div v-if="c">
    <AppBreadcrumbs :items="crumbs" />

    <section class="container-page pb-10 pt-6 sm:pb-14">
      <div class="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-start">
        <div>
          <h1 class="text-[1.875rem] font-extrabold leading-[1.15] tracking-tight text-fg sm:text-[2.5rem]">{{ c.h1 }}</h1>
          <div class="prose-text mt-4 max-w-prose text-[1.0625rem] text-muted">
            <p v-for="(p, i) in c.text" :key="i">{{ p }}</p>
          </div>
          <div class="mt-6">
            <CtaButtons />
          </div>
        </div>
        <div class="card overflow-hidden bg-ink-700 md:sticky md:top-24">
          <NuxtPicture
            :src="c.image.src"
            :width="c.image.width"
            :height="c.image.height"
            :alt="c.image.alt"
            format="avif,webp"
            legacy-format="webp"
            sizes="xs:100vw sm:100vw md:45vw lg:440px"
            loading="eager"
            class="block"
            :img-attrs="{ class: 'h-auto w-full' }"
          />
        </div>
      </div>
    </section>

    <section aria-labelledby="services-title" class="section border-t border-ink-700 bg-ink-900">
      <div class="container-page">
        <h2 id="services-title" class="h2">{{ t('car.servicesTitle', { model: c.model }) }}</h2>
        <ul class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="s in c.services" :key="s.id">
            <LazyServiceCard hydrate-never :service="s" />
          </li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="other-title" class="section">
      <div class="container-page">
        <h2 id="other-title" class="h2">{{ t('car.otherTitle') }}</h2>
        <ul class="mt-6 flex flex-wrap gap-2">
          <li v-for="o in c.otherCars" :key="o.path">
            <NuxtLink
              :to="o.path"
              class="inline-flex min-h-[48px] items-center rounded-xl border border-ink-500 bg-ink-800 px-4 font-medium text-fg hover:border-accent/60"
            >
              {{ o.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <LazyContactBlock hydrate-never />
  </div>
</template>

<script setup lang="ts">
import { homePath, hubPath } from '~/data/routes'

const { t } = useI18n()
const locale = useLocale()
const route = useRoute()
const slug = String(route.params.model)

const { data } = await useView(`car-${slug}`, (v, l) => v.carView(slug, l))
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const c = computed(() => data.value)

const crumbs = computed(() => [
  { name: t('nav.home'), path: homePath(locale.value) },
  { name: t('nav.cars'), path: hubPath('cars', locale.value) },
  { name: c.value?.model ?? '', path: route.path },
])

usePageSeo({
  title: () => c.value?.seoTitle ?? '',
  description: () => c.value?.seoDescription ?? '',
  breadcrumbs: crumbs,
  schema: () =>
    c.value
      ? [serviceSchema({ name: c.value.h1, description: c.value.seoDescription, path: route.path, l: locale.value })]
      : [],
})
</script>
