<script setup lang="ts">
import { projectsSection } from '~~/data/content'
import type { PrivateProject } from '~/types'

const { project } = defineProps<{ project: PrivateProject }>()

const stack = computed(() => project.stack.join(' · '))
</script>

<template>
  <article class="card private-project">
    <div class="private-project__header">
      <h3 class="private-project__title">{{ project.title }}</h3>
      <span class="tag tag--muted">{{ projectsSection.privateLabel }}</span>
    </div>
    <p class="private-project__summary">{{ project.summary }}</p>
    <p v-if="stack" class="private-project__stack">{{ stack }}</p>
  </article>
</template>

<style>
.private-project {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-6) var(--space-7);
}

.private-project__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.private-project__title {
  font-size: var(--text-card-title);
}

.private-project__summary {
  color: var(--color-text-soft);
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
}

.private-project__stack {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

@media (width < 640px) {
  .private-project {
    padding: var(--space-5);
  }

  .private-project__header {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
}
</style>
