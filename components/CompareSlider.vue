<template>
  <figure class="compare">
    <div
      ref="frameRef"
      class="relative select-none overflow-hidden rounded-2xl border border-ink-600 bg-ink-800"
      :style="{ aspectRatio: `${after.width} / ${after.height}`, touchAction: 'pan-y' }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
    >
      <!-- «Keyin» — to‘liq; «Oldin» — ustida, clip-path bilan kesiladi. Ikkalasi bir xil o‘lchamda. -->
      <CompareImage :image="after" :sizes="sizes" class="absolute inset-0" />
      <div class="absolute inset-0" :style="{ clipPath: `inset(0 ${100 - pos}% 0 0)` }">
        <CompareImage :image="before" :sizes="sizes" class="absolute inset-0" />
      </div>

      <span class="compare-label left-3">{{ beforeLabel }}</span>
      <span class="compare-label right-3">{{ afterLabel }}</span>
      <span v-if="sample" class="absolute bottom-3 left-3 rounded-md bg-ink-950/85 px-2 py-1 text-xs font-medium text-fg">
        {{ t('compare.sample') }}
      </span>

      <!-- Ajratuvchi chiziq -->
      <div class="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90 shadow" :style="{ left: `${pos}%` }" />

      <!-- Tutqich: klaviatura bilan boshqariladi (← → Home End PageUp PageDown) -->
      <div
        role="slider"
        tabindex="0"
        :aria-label="label || t('compare.slider')"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="Math.round(pos)"
        :aria-valuetext="t('compare.value', { before: beforeLabel, after: afterLabel, left: Math.round(pos), right: 100 - Math.round(pos) })"
        aria-orientation="horizontal"
        class="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-ink-950/80 text-white shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-accent"
        :style="{ left: `${pos}%` }"
        @keydown="onKeyDown"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </div>
    </div>
    <figcaption v-if="caption || $slots.caption" class="mt-3 text-muted">
      <slot name="caption">{{ caption }}</slot>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import type { ImageView } from '~/data/views'

const props = withDefaults(
  defineProps<{
    before: ImageView
    after: ImageView
    beforeLabel: string
    afterLabel: string
    label?: string
    caption?: string
    sample?: boolean
    sizes?: string
    initial?: number
  }>(),
  { label: '', caption: '', sample: false, sizes: 'xs:100vw sm:100vw md:50vw lg:600px', initial: 50 },
)

const { t } = useI18n()
const frameRef = ref<HTMLElement | null>(null)
const pos = ref(props.initial)

const clamp = (v: number) => Math.min(100, Math.max(0, v))

function setFromClientX(clientX: number) {
  const el = frameRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  pos.value = clamp(((clientX - rect.left) / rect.width) * 100)
}

// Sichqoncha: bosilgan zahoti suriladi. Sensor ekran: faqat gorizontal harakatda —
// shunda rasm ustidan sahifani yuqoriga-pastga aylantirish buzilmaydi.
let active = false
let dragging = false
let startX = 0
let startY = 0

function onPointerDown(e: PointerEvent) {
  if (e.button !== 0) return
  active = true
  startX = e.clientX
  startY = e.clientY
  dragging = e.pointerType === 'mouse'
  if (dragging) {
    frameRef.value?.setPointerCapture(e.pointerId)
    setFromClientX(e.clientX)
  }
}

function onPointerMove(e: PointerEvent) {
  if (!active) return
  if (!dragging) {
    const dx = Math.abs(e.clientX - startX)
    const dy = Math.abs(e.clientY - startY)
    if (dx > 6 && dx > dy) {
      dragging = true
      frameRef.value?.setPointerCapture(e.pointerId)
    } else return
  }
  setFromClientX(e.clientX)
}

function onPointerUp(e: PointerEvent) {
  // Sensor ekranda oddiy bosish (surmasdan) — chiziqni o‘sha joyga ko‘chiradi
  if (active && !dragging && Math.abs(e.clientX - startX) < 6 && Math.abs(e.clientY - startY) < 6) {
    setFromClientX(e.clientX)
  }
  onPointerCancel()
}

function onPointerCancel() {
  active = false
  dragging = false
}

function onKeyDown(e: KeyboardEvent) {
  const steps: Record<string, number> = {
    ArrowLeft: -5,
    ArrowDown: -5,
    ArrowRight: 5,
    ArrowUp: 5,
    PageDown: -20,
    PageUp: 20,
  }
  if (e.key in steps) pos.value = clamp(pos.value + steps[e.key]!)
  else if (e.key === 'Home') pos.value = 0
  else if (e.key === 'End') pos.value = 100
  else return
  e.preventDefault()
}
</script>

