<script setup lang="ts">
const { href, label, context } = defineProps<{
  href: string
  label: string
  context?: string
}>()

const accessibleName = computed(() => (context ? `${label}: ${context}` : undefined))
</script>

<template>
  <a class="arrow-link" :href="href" :aria-label="accessibleName">
    {{ label }}
    <span aria-hidden="true">→</span>
  </a>
</template>

<style>
.arrow-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--touch-target);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
}
</style>
