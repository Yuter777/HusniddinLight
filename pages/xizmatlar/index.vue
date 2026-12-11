<template>
  <div v-if="data">
    <AppBreadcrumbs :items="crumbs" />

    <section class="container-page pb-6 pt-6">
      <h1 class="text-[1.875rem] font-extrabold leading-[1.15] tracking-tight text-fg sm:text-[2.5rem]">{{ t('servicesHub.h1') }}</h1>
      <p class="lead">{{ t('servicesHub.lead') }}</p>
    </section>

    <section class="container-page pb-12">
      <ul class="grid gap-4 md:grid-cols-2">
        <li v-for="s in data.services" :key="s.id" class="card flex flex-col p-5 sm:p-6">
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <AppIcon :name="s.icon" :size="22" />
            </span>
            <h2 class="text-xl font-bold leading-snug text-fg">
              <NuxtLink :to="s.path" class="hover:text-accent">{{ s.name }}</NuxtLink>
            </h2>
          </div>
          <p class="mt-3 text-muted">{{ s.lead }}</p>
          <ul class="check-list mt-4 flex-1 space-y-2">
            <li v-for="(p, i) in s.problems" :key="i">
              <AppIcon name="check" :size="18" class="mt-1 shrink-0 text-accent" />
              <span>{{ p }}</span>
            </li>
          </ul>
          <NuxtLink :to="s.path" class="btn btn-secondary mt-5 self-start">
            {{ t('cta.more') }}<span class="sr-only">: {{ s.name }}</span>
            <AppIcon name="arrowRight" :size="18" />
          </NuxtLink>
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

const { data } = await useView('services-hub', (v, l) => v.servicesHubView(l))

const crumbs = computed(() => [
  { name: t('nav.home'), path: homePath(locale.value) },
  { name: t('nav.services'), path: hubPath('services', locale.value) },
])

usePageSeo({
  title: () => t('servicesHub.title'),
  description: () => t('servicesHub.description'),
  breadcrumbs: crumbs,
})
</script>
