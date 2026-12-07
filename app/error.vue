<script setup lang="ts">
import type { NuxtError } from '#app'
import { errorPage } from '~~/data/content'

const { error } = defineProps<{ error: NuxtError }>()

const status = computed(() => error.status ?? 500)
const message = computed(() => (status.value === 404 ? errorPage.notFound : errorPage.unexpected))
const label = computed(() => `${errorPage.label} · ${status.value}`)

useHead({ title: label })

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout>
    <section class="section error-page">
      <div class="container error-page__inner">
        <p class="error-page__label">{{ label }}</p>
        <h1 class="error-page__title">{{ message.title }}</h1>
        <p class="error-page__text">{{ message.text }}</p>
        <a class="button button--primary button--large" href="/" @click.prevent="goHome">
          {{ errorPage.backHome }}
        </a>
      </div>
    </section>
  </NuxtLayout>
</template>

<style>
.error-page__inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-6);
}

.error-page__label {
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wide);
}

.error-page__title {
  font-size: var(--text-hero);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
}

.error-page__text {
  max-width: var(--measure-lead);
  color: var(--color-text-soft);
  font-size: var(--text-lead);
}
</style>
