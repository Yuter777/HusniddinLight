<template>
  <!-- Faqat mobilda: pastda doimiy ikki tugma -->
  <div
    class="fixed inset-x-0 bottom-0 z-50 border-t border-ink-600 bg-ink-950/95 px-3 pt-2 backdrop-blur md:hidden"
    style="padding-bottom: max(0.5rem, env(safe-area-inset-bottom))"
  >
    <div class="grid grid-cols-2 gap-2">
      <a :href="telHref()" class="btn btn-primary w-full">
        <AppIcon name="phone" :size="20" />
        {{ t('cta.callShort') }}
      </a>
      <a :href="business.telegram.url" target="_blank" rel="noopener" class="btn btn-secondary w-full">
        <AppIcon name="telegram" :size="20" class="text-[#3db2f0]" />
        {{ t('cta.telegramShort') }}
        <span class="sr-only">({{ t('cta.newTab') }})</span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { business, telHref } from '~/content/business'

const { t } = useI18n()
</script>
