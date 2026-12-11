<template>
  <header class="relative z-40 border-b border-ink-700 bg-ink-950 md:sticky md:top-0 md:bg-ink-950/95 md:backdrop-blur">
    <div class="container-page flex h-16 items-center justify-between gap-3">
      <NuxtLink :to="homePath(locale)" class="-ml-1 rounded-lg p-1" :aria-label="t('header.home')">
        <BrandLogo />
      </NuxtLink>

      <nav :aria-label="t('header.nav')" class="hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in items" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="rounded-lg px-3 py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-fg"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <LangSwitch />
        <a :href="telHref()" class="btn btn-primary hidden md:inline-flex">
          <AppIcon name="phone" :size="18" />
          {{ business.phoneDisplay }}
        </a>

        <!-- Mobil menyu: JS’siz ham ishlaydi (details/summary) -->
        <details ref="menuRef" class="group lg:hidden">
          <summary
            class="flex min-h-[48px] min-w-[48px] cursor-pointer list-none items-center justify-center rounded-xl border border-ink-500 text-fg hover:bg-ink-700 [&::-webkit-details-marker]:hidden"
            :aria-label="t('header.menu')"
          >
            <AppIcon name="menu" :size="22" class="group-open:hidden" />
            <AppIcon name="close" :size="22" class="hidden group-open:block" />
          </summary>
          <nav
            :aria-label="t('header.nav')"
            class="absolute inset-x-0 top-full border-b border-ink-600 bg-ink-900 shadow-2xl"
          >
            <ul class="container-page flex flex-col py-2">
              <li v-for="item in mobileItems" :key="item.to">
                <NuxtLink
                  :to="item.to"
                  class="flex min-h-[48px] items-center justify-between border-b border-ink-700 py-3 text-lg font-medium text-fg last:border-0"
                  @click="closeMenu"
                >
                  {{ item.label }}
                  <AppIcon name="chevronRight" :size="18" class="text-muted" />
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { business, telHref } from '~/content/business'
import { homePath, hubPath } from '~/data/routes'

const { t } = useI18n()
const locale = useLocale()
const route = useRoute()
const menuRef = ref<HTMLDetailsElement | null>(null)

const items = computed(() => {
  const home = homePath(locale.value)
  return [
    { label: t('nav.services'), to: hubPath('services', locale.value) },
    { label: t('nav.cars'), to: hubPath('cars', locale.value) },
    { label: t('nav.location'), to: `${home}#location` },
    { label: t('nav.faq'), to: `${home}#faq` },
  ]
})

const mobileItems = computed(() => [
  { label: t('nav.home'), to: homePath(locale.value) },
  ...items.value,
  { label: t('nav.contact'), to: `${homePath(locale.value)}#contact` },
])

function closeMenu() {
  if (menuRef.value) menuRef.value.open = false
}

watch(() => route.fullPath, closeMenu)
</script>
