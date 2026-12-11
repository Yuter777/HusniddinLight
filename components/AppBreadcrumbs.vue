<template>
  <nav :aria-label="locale === 'ru' ? 'Навигационная цепочка' : 'Sahifa yo‘li'" class="container-page pt-5">
    <ol class="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-muted">
      <li v-for="(item, i) in items" :key="item.path" class="flex items-center gap-1">
        <AppIcon v-if="i > 0" name="chevronRight" :size="14" class="text-ink-500" />
        <NuxtLink
          v-if="i < items.length - 1"
          :to="item.path"
          class="inline-flex min-h-[32px] items-center underline-offset-4 hover:text-fg hover:underline"
        >
          {{ item.name }}
        </NuxtLink>
        <span v-else aria-current="page" class="text-fg">{{ item.name }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import type { Crumb } from '~/composables/usePageSeo'

defineProps<{ items: Crumb[] }>()
const locale = useLocale()
</script>
