<template>
  <footer class="border-t border-ink-700 bg-ink-900 pb-24 pt-12 md:pb-12">
    <div class="container-page grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
      <div>
        <NuxtLink :to="homePath(locale)" class="inline-block rounded-lg" :aria-label="t('header.home')">
          <BrandLogo />
        </NuxtLink>
        <p class="mt-4 max-w-xs text-muted">{{ t('footer.about') }}</p>
      </div>

      <nav v-if="nav" :aria-labelledby="'footer-services'">
        <h2 id="footer-services" class="text-base font-bold text-fg">{{ t('footer.services') }}</h2>
        <ul class="mt-3 space-y-1">
          <li v-for="s in nav.services" :key="s.path">
            <NuxtLink :to="s.path" class="inline-flex min-h-[40px] items-center text-muted hover:text-fg">{{ s.name }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <nav v-if="nav" :aria-labelledby="'footer-cars'">
        <h2 id="footer-cars" class="text-base font-bold text-fg">{{ t('footer.cars') }}</h2>
        <ul class="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
          <li v-for="c in nav.cars" :key="c.path">
            <NuxtLink :to="c.path" class="inline-flex min-h-[40px] items-center text-muted hover:text-fg">{{ c.name }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="text-base font-bold text-fg">{{ t('footer.contacts') }}</h2>
        <ul class="mt-3 space-y-3 text-muted">
          <li>
            <a :href="telHref()" class="inline-flex min-h-[40px] items-center gap-2 font-semibold text-fg hover:text-accent">
              <AppIcon name="phone" :size="18" />{{ business.phoneDisplay }}
            </a>
          </li>
          <li>
            <a :href="business.telegram.url" target="_blank" rel="noopener" class="inline-flex min-h-[40px] items-center gap-2 hover:text-fg">
              <AppIcon name="telegram" :size="18" />Telegram<span class="sr-only"> ({{ t('cta.newTab') }})</span>
            </a>
          </li>
          <li>
            <a :href="business.instagram.url" target="_blank" rel="noopener" class="inline-flex min-h-[40px] items-center gap-2 hover:text-fg">
              <AppIcon name="instagram" :size="18" />Instagram<span class="sr-only"> ({{ t('cta.newTab') }})</span>
            </a>
          </li>
          <li class="flex gap-2"><AppIcon name="pin" :size="18" class="mt-1 shrink-0" />{{ addressLine(locale) }}</li>
          <li class="flex gap-2"><AppIcon name="clock" :size="18" class="mt-1 shrink-0" />{{ business.hours.label[locale] }}</li>
        </ul>
      </div>
    </div>

    <div class="container-page mt-10 flex flex-col gap-2 border-t border-ink-700 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {{ year }} {{ business.name }}. {{ t('footer.rights') }}</p>
      <p>{{ addressLine(locale) }}</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { addressLine, business, telHref } from '~/content/business'
import { homePath } from '~/data/routes'

const { t } = useI18n()
const locale = useLocale()
// Yil prerender paytida aniqlanadi va payload orqali beriladi (gidratsiyada farq chiqmasin)
const year = useState('build-year', () => new Date().getFullYear())

const { data: nav } = await useView('nav', (v, l) => v.navView(l))
</script>
