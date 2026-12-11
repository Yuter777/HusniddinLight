<template>
  <!-- SVG (vaqtincha namuna) — oddiy img; rasm — AVIF/WebP, srcset bilan -->
  <img
    v-if="isSvg"
    :src="image.src"
    :width="image.width"
    :height="image.height"
    :alt="image.alt"
    loading="lazy"
    decoding="async"
    draggable="false"
    class="h-full w-full object-cover"
  >
  <NuxtPicture
    v-else
    :src="image.src"
    :width="image.width"
    :height="image.height"
    :alt="image.alt"
    format="avif,webp"
    legacy-format="webp"
    :sizes="sizes"
    loading="lazy"
    decoding="async"
    class="block h-full w-full"
    :img-attrs="{ class: 'h-full w-full object-cover', draggable: 'false' }"
  />
</template>

<script setup lang="ts">
import type { ImageView } from '~/data/views'

const props = defineProps<{ image: ImageView; sizes: string }>()
const isSvg = computed(() => props.image.src.endsWith('.svg'))
</script>
