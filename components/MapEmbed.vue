<template>
  <div class="relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink-600 bg-ink-800 sm:aspect-[16/10]">
    <iframe
      v-if="loaded"
      :src="src"
      :title="t('location.mapTitle')"
      class="absolute inset-0 h-full w-full border-0"
      loading="lazy"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"
    />
    <!-- Xarita o‘rniga yengil joy egasi: Yandex skriptlari faqat bosilganda yuklanadi -->
    <div v-else class="map-placeholder absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
      <span class="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-ink">
        <AppIcon name="pin" :size="28" />
      </span>
      <p class="max-w-xs font-semibold text-fg">{{ addressLine(locale) }}</p>
      <div class="flex flex-col gap-2 sm:flex-row">
        <button type="button" class="btn btn-secondary" @click="loaded = true">
          <AppIcon name="map" />
          {{ t('location.showMap') }}
        </button>
        <a :href="business.map.url" target="_blank" rel="noopener" class="btn btn-secondary">
          <AppIcon name="external" />
          {{ t('location.openMap') }}
          <span class="sr-only">({{ t('cta.newTab') }})</span>
        </a>
      </div>
      <p class="max-w-sm text-sm text-muted">{{ t('location.mapHint') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { addressLine, business } from '~/content/business'

const { t } = useI18n()
const locale = useLocale()
const loaded = ref(false)

const src = computed(() => {
  const { lat, lng, zoom } = business.map
  const lang = locale.value === 'ru' ? 'ru_RU' : 'uz_UZ'
  return `https://yandex.uz/map-widget/v1/?ll=${lng}%2C${lat}&z=${zoom}&pt=${lng}%2C${lat}%2Cpm2rdm&lang=${lang}`
})
</script>

