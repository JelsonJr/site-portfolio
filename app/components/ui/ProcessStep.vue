<script setup lang="ts">
import type { ProcessStep } from '~/types'

const { step, number } = defineProps<{
  step: ProcessStep
  number: number
}>()
</script>

<template>
  <li class="process-step">
    <span class="process-step__number">{{ number }}</span>
    <div>
      <p class="process-step__title">{{ step.title }}</p>
      <p class="process-step__description">{{ step.description }}</p>
    </div>
  </li>
</template>

<style>
.process-step {
  display: flex;
  gap: var(--space-4);
}

.process-step__number {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--step-size);
  height: var(--step-size);
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-family: var(--font-display);
  font-weight: var(--weight-bold);
}

.process-step__title {
  font-weight: var(--weight-semibold);
}

.process-step__description {
  margin-top: var(--space-1);
  color: var(--color-text-soft);
  font-size: var(--text-md);
  line-height: var(--leading-snug);
}

@media (width < 640px) {
  .process-step {
    gap: var(--space-3);
  }

  .process-step__description {
    font-size: var(--text-sm);
  }
}
</style>
