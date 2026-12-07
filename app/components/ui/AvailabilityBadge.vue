<script setup lang="ts">
import { hero } from '~~/data/content'

const { compact = false } = defineProps<{ compact?: boolean }>()
</script>

<template>
  <p :class="['availability-badge', { 'availability-badge--compact': compact }]">{{ hero.availability }}</p>
</template>

<style>
.availability-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  background: var(--color-button);
  color: var(--color-button-text);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-heading);
}

.availability-badge::before {
  content: '';
  width: var(--badge-dot-size);
  height: var(--badge-dot-size);
  border-radius: var(--radius-pill);
  background: currentColor;
}

.availability-badge--compact {
  padding: var(--space-1) var(--space-2);
  font-size: var(--text-3xs);
}
</style>
