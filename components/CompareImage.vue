<template>
  <!-- AVIF/WebP, srcset bilan -->
  <NuxtPicture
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

defineProps<{ image: ImageView; sizes: string }>()
</script>
