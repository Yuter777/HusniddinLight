<template>
  <!-- Ikki xil kadr (har xil joy yoki burchak) — slayder o‘rniga yonma-yon. JS kerak emas. -->
  <figure class="compare-side">
    <div class="grid gap-3 sm:grid-cols-2">
      <div
        v-for="item in items"
        :key="item.label"
        class="relative aspect-[16/9] overflow-hidden rounded-2xl border border-ink-600 bg-ink-800"
      >
        <CompareImage :image="item.image" :sizes="sizes" class="absolute inset-0" />
        <span class="compare-label left-3">{{ item.label }}</span>
      </div>
    </div>
    <figcaption class="mt-3 text-muted">
      <span v-if="caption">{{ caption }}</span>
      <span v-if="sample" class="mt-2 block text-sm">{{ t('compare.sample') }}</span>
      <span v-if="credits.length" class="mt-1 block text-sm">
        {{ t('compare.photo') }}:
        <template v-for="(c, i) in credits" :key="c.url">
          <a :href="c.url" target="_blank" rel="noopener nofollow" class="underline hover:text-fg">{{ c.name }}</a><template v-if="i < credits.length - 1">, </template>
        </template>
        / Unsplash
      </span>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import type { ImageView } from '~/data/views'
import type { PhotoCredit } from '~/content/media'

const props = withDefaults(
  defineProps<{
    before: ImageView
    after: ImageView
    beforeLabel: string
    afterLabel: string
    caption?: string
    sample?: boolean
    credits?: PhotoCredit[]
    sizes?: string
  }>(),
  { caption: '', sample: false, credits: () => [], sizes: 'xs:100vw sm:50vw md:25vw lg:300px' },
)

const { t } = useI18n()
const items = computed(() => [
  { label: props.beforeLabel, image: props.before },
  { label: props.afterLabel, image: props.after },
])
</script>
