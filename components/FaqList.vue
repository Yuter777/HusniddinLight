<template>
  <!-- details/summary: JS’siz ishlaydi, matn HTML ichida turadi (qidiruv tizimlari uchun) -->
  <div class="divide-y divide-ink-600 overflow-hidden rounded-2xl border border-ink-600 bg-ink-800">
    <details v-for="(item, i) in items" :key="i" class="group" :open="openFirst && i === 0">
      <summary
        class="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[1.0625rem] font-semibold text-fg hover:bg-ink-700 [&::-webkit-details-marker]:hidden"
      >
        {{ item.q }}
        <AppIcon name="chevronDown" :size="20" class="shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <p class="px-5 pb-5 text-muted">{{ item.a }}</p>
    </details>
  </div>
</template>

<script setup lang="ts">
import type { FaqView } from '~/data/views'

withDefaults(defineProps<{ items: FaqView[]; openFirst?: boolean }>(), { openFirst: false })
</script>
