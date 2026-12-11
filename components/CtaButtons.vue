<template>
  <div class="flex flex-col gap-3 sm:flex-row">
    <a :href="telHref()" class="btn btn-primary">
      <AppIcon name="phone" />
      {{ t('cta.call') }}
    </a>
    <a :href="business.telegram.url" target="_blank" rel="noopener" class="btn btn-secondary">
      <AppIcon name="telegram" class="text-[#3db2f0]" />
      {{ t('cta.telegram') }}
      <span class="sr-only">({{ t('cta.newTab') }})</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { business, telHref } from '~/content/business'

const { t } = useI18n()
</script>
