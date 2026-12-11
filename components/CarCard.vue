<template>
  <NuxtLink
    :to="car.path"
    class="card group block overflow-hidden transition-colors hover:border-accent/60"
  >
    <div class="aspect-[4/3] overflow-hidden bg-ink-700">
      <NuxtPicture
        :src="car.image.src"
        :width="car.image.width"
        :height="car.image.height"
        :alt="car.image.alt"
        format="avif,webp"
        legacy-format="webp"
        sizes="xs:50vw sm:33vw lg:280px"
        loading="lazy"
        decoding="async"
        class="block h-full w-full"
        :img-attrs="{ class: 'h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]' }"
      />
    </div>
    <div class="flex items-center justify-between gap-2 p-3 sm:p-4">
      <div>
        <component :is="headingTag" class="font-bold leading-tight text-fg">{{ car.model }}</component>
        <span class="text-sm text-muted">{{ car.brand }}</span>
      </div>
      <AppIcon name="arrowRight" :size="18" class="shrink-0 text-accent" />
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { CarCardView } from '~/data/views'

withDefaults(defineProps<{ car: CarCardView; headingTag?: 'h2' | 'h3' }>(), { headingTag: 'h3' })
</script>
