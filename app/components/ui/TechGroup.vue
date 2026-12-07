<script setup lang="ts">
import type { TechCategory } from '~/types'

const { category, variant } = defineProps<{
  category: TechCategory
  variant: 'outline' | 'filled'
}>()

const labelId = useId()
</script>

<template>
  <div class="tech-group">
    <p :id="labelId" class="tech-group__label">{{ category.label }}</p>
    <ul class="tech-group__list" :aria-labelledby="labelId">
      <li v-for="item in category.items" :key="item" :class="['chip', `chip--${variant}`]">{{ item }}</li>
    </ul>
  </div>
</template>

<style>
.tech-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-4);
}

.tech-group__label {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
}

.tech-group__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@media (width < 640px) {
  .tech-group {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
