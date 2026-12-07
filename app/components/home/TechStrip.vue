<script setup lang="ts">
import { techStack } from '~~/data/content'
</script>

<template>
  <section class="tech-strip" :aria-label="techStack.title">
    <div class="container tech-strip__inner">
      <TechGroup :category="techStack.primary" variant="outline" />
      <TechGroup :category="techStack.secondary" variant="filled" />
    </div>
  </section>
</template>

<style>
.tech-strip {
  background: var(--color-bg-alt);
}

.tech-strip__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4) var(--space-10);
  padding-block: var(--space-7);
}

@media (width < 640px) {
  .tech-strip__inner {
    flex-direction: column;
    align-items: stretch;
    padding-block: var(--space-6);
  }
}
</style>
