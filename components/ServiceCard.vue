<template>
  <NuxtLink
    :to="service.path"
    class="card group flex h-full flex-col p-5 transition-colors hover:border-accent/60 hover:bg-ink-700"
  >
    <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
      <AppIcon :name="service.icon" :size="22" />
    </span>
    <component :is="headingTag" class="mt-4 text-lg font-bold leading-snug text-fg">{{ service.name }}</component>
    <p class="mt-2 flex-1 text-muted">{{ service.short }}</p>
    <span class="mt-4 inline-flex items-center gap-1 font-semibold text-accent">
      {{ t('cta.more') }}
      <AppIcon name="arrowRight" :size="18" class="transition-transform group-hover:translate-x-0.5" />
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { ServiceCardView } from '~/data/views'

withDefaults(defineProps<{ service: ServiceCardView; headingTag?: 'h2' | 'h3' }>(), { headingTag: 'h3' })
const { t } = useI18n()
</script>
