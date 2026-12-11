<template>
  <NuxtLayout>
    <section class="container-page py-16 sm:py-24">
      <p class="text-6xl font-extrabold text-accent">{{ is404 ? 404 : error?.statusCode }}</p>
      <h1 class="mt-4 text-3xl font-extrabold text-fg">{{ is404 ? t('error.title404') : t('error.title') }}</h1>
      <p class="lead">{{ is404 ? t('error.text404') : t('error.text') }}</p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a :href="homePath(locale)" class="btn btn-primary">{{ t('error.back') }}</a>
        <a :href="telHref()" class="btn btn-secondary">
          <AppIcon name="phone" />
          {{ business.phoneDisplay }}
        </a>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'
import { business, telHref } from '~/content/business'
import { SITE_NAME } from '~/content/site'
import { homePath } from '~/data/routes'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const locale = useLocale()
const is404 = computed(() => props.error?.statusCode === 404)

useHead({
  htmlAttrs: { lang: () => locale.value },
  title: () => `${is404.value ? t('error.title404') : t('error.title')} | ${SITE_NAME}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>
