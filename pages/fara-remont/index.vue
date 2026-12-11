<template>
  <div v-if="data">
    <AppBreadcrumbs :items="crumbs" />

    <section class="container-page pb-6 pt-6">
      <h1 class="text-[1.875rem] font-extrabold leading-[1.15] tracking-tight text-fg sm:text-[2.5rem]">{{ t('carsHub.h1') }}</h1>
      <p class="lead">{{ t('carsHub.lead') }}</p>
    </section>

    <section class="container-page pb-12">
      <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        <li v-for="c in data.cars" :key="c.slug">
          <LazyCarCard hydrate-never :car="c" heading-tag="h2" />
        </li>
      </ul>
    </section>

    <LazyContactBlock hydrate-never />
  </div>
</template>

<script setup lang="ts">
import { homePath, hubPath } from '~/data/routes'

const { t } = useI18n()
const locale = useLocale()

const { data } = await useView('cars-hub', (v, l) => v.carsHubView(l))

const crumbs = computed(() => [
  { name: t('nav.home'), path: homePath(locale.value) },
  { name: t('nav.cars'), path: hubPath('cars', locale.value) },
])

usePageSeo({
  title: () => t('carsHub.title'),
  description: () => t('carsHub.description'),
  breadcrumbs: crumbs,
})
</script>
