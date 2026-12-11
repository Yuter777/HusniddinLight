<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="section scroll-mt-20">
    <div class="container-page">
      <div class="card overflow-hidden p-6 sm:p-10">
        <h2 :id="`${id}-title`" class="h2">{{ t('contact.title') }}</h2>
        <p class="lead">{{ t('contact.lead') }}</p>

        <div class="mt-6">
          <CtaButtons />
        </div>

        <dl class="mt-8 grid gap-5 border-t border-ink-600 pt-6 sm:grid-cols-3">
          <div>
            <dt class="text-sm font-medium text-muted">{{ t('contact.phone') }}</dt>
            <dd class="mt-1">
              <a :href="telHref()" class="text-lg font-semibold text-fg hover:text-accent">{{ business.phoneDisplay }}</a>
            </dd>
          </div>
          <div>
            <dt class="text-sm font-medium text-muted">{{ t('contact.address') }}</dt>
            <dd class="mt-1 text-fg">{{ addressLine(locale) }}</dd>
          </div>
          <div>
            <dt class="text-sm font-medium text-muted">{{ t('contact.hours') }}</dt>
            <dd class="mt-1 text-fg">{{ business.hours.label[locale] }}</dd>
          </div>
        </dl>

        <p class="mt-6">
          <a :href="business.instagram.url" target="_blank" rel="noopener" class="inline-flex min-h-[48px] items-center gap-2 font-medium text-fg hover:text-accent">
            <AppIcon name="instagram" />
            Instagram: {{ business.instagram.handle }}
            <span class="sr-only">({{ t('cta.newTab') }})</span>
          </a>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { addressLine, business, telHref } from '~/content/business'

withDefaults(defineProps<{ id?: string }>(), { id: 'contact' })

const { t } = useI18n()
const locale = useLocale()
</script>
