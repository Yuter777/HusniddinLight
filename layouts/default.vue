<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-accent-ink"
    >
      {{ t('a11y.skip') }}
    </a>
    <AppHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <!-- Footer va pastki panel faqat havolalardan iborat: JS kerak emas, gidratsiya qilinmaydi -->
    <LazyAppFooter hydrate-never />
    <LazyMobileCallBar hydrate-never />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>
