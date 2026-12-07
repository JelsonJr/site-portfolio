<script setup lang="ts">
const {
  title,
  subtitle,
  headingId,
  hideSubtitleOnMobile = false,
} = defineProps<{
  title: string
  subtitle?: string
  headingId?: string
  hideSubtitleOnMobile?: boolean
}>()
</script>

<template>
  <div class="section-header">
    <div class="section-header__text">
      <h2 :id="headingId" class="section-header__title">{{ title }}</h2>
      <p v-if="subtitle" :class="['section-header__subtitle', { 'hide-on-mobile': hideSubtitleOnMobile }]">
        {{ subtitle }}
      </p>
    </div>
    <slot name="action" />
  </div>
</template>

<style>
.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
}

.section-header__title {
  font-size: var(--text-section);
  letter-spacing: var(--tracking-tight);
}

.section-header__subtitle {
  max-width: var(--measure-subtitle);
  margin-top: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--text-subtitle);
  line-height: var(--leading-snug);
}
</style>
