<script setup lang="ts">
import type { Service } from '~/types'

const { service } = defineProps<{ service: Service }>()
</script>

<template>
  <article class="card service-card">
    <AppIcon :name="service.icon" size="lg" />
    <div>
      <h3 class="service-card__title">{{ service.title }}</h3>
      <p class="service-card__description">{{ service.description }}</p>
    </div>
  </article>
</template>

<style>
.service-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  height: 100%;
  padding: var(--space-6);
}

.service-card__title {
  font-size: var(--text-2xl);
}

.service-card__description {
  margin-top: var(--space-2);
  color: var(--color-text-soft);
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
}

@media (width < 640px) {
  .service-card {
    flex-direction: row;
    padding: var(--space-4);
  }

  .service-card__title {
    font-size: var(--text-lg);
  }

  .service-card__description {
    margin-top: var(--space-1);
    font-size: var(--text-sm);
    line-height: var(--leading-snug);
  }
}
</style>
