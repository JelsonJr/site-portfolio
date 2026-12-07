<script setup lang="ts">
import type { Experience } from '~/types'

const { item } = defineProps<{ item: Experience }>()
</script>

<template>
  <li class="timeline-item">
    <p class="timeline-item__period">{{ item.period }}</p>
    <div>
      <h3 class="timeline-item__title">{{ item.role }} · {{ item.organization }}</h3>
      <p class="timeline-item__description">{{ item.description }}</p>
    </div>
  </li>
</template>

<style>
.timeline-item {
  display: grid;
  grid-template-columns: var(--timeline-period-width) minmax(0, 1fr);
  gap: var(--space-5);
  padding-block: var(--space-6);
  border-bottom: var(--border-width) solid var(--color-border);
}

.timeline-item:last-child {
  border-bottom: 0;
}

.timeline-item__period {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.timeline-item__title {
  font-size: var(--text-2xl);
}

.timeline-item__description {
  margin-top: var(--space-2);
  color: var(--color-text-soft);
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
}

@media (width < 640px) {
  .timeline-item {
    display: block;
    padding-block: var(--space-5);
  }

  .timeline-item__period {
    font-size: var(--text-xs);
  }

  .timeline-item__title {
    margin-top: var(--space-1);
    font-size: var(--text-xl);
  }

  .timeline-item__description {
    margin-top: var(--space-1);
    line-height: var(--leading-snug);
  }
}
</style>
