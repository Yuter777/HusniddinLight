<template>
  <!-- Oddiy havola: til almashganda sahifa to‘liq yangilanadi (sarlavha, footer va boshqa joylar ham yangi tilda keladi) -->
  <a
    :href="target.path"
    :hreflang="target.code"
    class="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-ink-500 px-3 text-sm font-bold text-fg transition-colors hover:border-muted hover:bg-ink-700"
  >
    <span :lang="target.code">{{ t('lang.short') }}</span>
    <span class="sr-only" :lang="target.code"> — {{ t('lang.label') }}</span>
  </a>
</template>

<script setup lang="ts">
import { alternatesFor } from '~/data/routes'

const { t } = useI18n()
const route = useRoute()
const locale = useLocale()

// Joriy sahifaning boshqa tildagi manzili (masalan /xizmatlar/fara-remonti <-> /ru/uslugi/remont-far)
const target = computed(() => {
  const code = locale.value === 'uz' ? 'ru' : 'uz'
  return { code, path: alternatesFor(route.path)[code] }
})
</script>
