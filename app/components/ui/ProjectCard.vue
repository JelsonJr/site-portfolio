<script setup lang="ts">
import { projectsSection } from '~~/data/content'
import type { Project, ProjectTone } from '~/types'

const { project, tone } = defineProps<{
  project: Project
  tone: ProjectTone
}>()

const episode = computed(() => `${projectsSection.episodePrefix} ${String(project.episode).padStart(2, '0')}`)
const stack = computed(() => project.stack.join(' · '))
</script>

<template>
  <article :class="['card', 'project-card', `project-card--${tone}`]">
    <div class="project-card__thumb">
      <span class="project-card__episode">{{ episode }}</span>
      <span v-if="project.label" class="tag tag--light">{{ project.label }}</span>
    </div>
    <div class="project-card__body">
      <h3 class="project-card__title">{{ project.title }}</h3>
      <p v-if="project.summary" class="project-card__summary">{{ project.summary }}</p>
      <p v-if="stack" class="project-card__stack">{{ stack }}</p>
      <div class="project-card__links">
        <ArrowLink :href="project.repoUrl" :label="projectsSection.viewCode" :context="project.title" />
        <ArrowLink
          v-if="project.homepage"
          :href="project.homepage"
          :label="projectsSection.openApp"
          :context="project.title"
        />
      </div>
    </div>
  </article>
</template>

<style>
.project-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.project-card__thumb {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-2);
  height: var(--thumb-height);
  padding: var(--space-4);
  background-color: var(--color-accent);
  background-image: var(--pattern-halftone);
  background-size: var(--pattern-halftone-size);
}

.project-card--alt .project-card__thumb {
  background-color: var(--color-thumb-alt);
}

.project-card--dark .project-card__thumb {
  background: var(--color-ink);
}

.project-card__episode {
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  background: var(--color-ink);
  color: var(--color-on-ink);
  font-family: var(--font-mono);
  font-size: var(--text-3xs);
  letter-spacing: var(--tracking-mono);
  line-height: var(--leading-heading);
}

.project-card--dark .project-card__episode {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.project-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-6) var(--space-6) var(--space-3);
}

.project-card__title {
  font-size: var(--text-card-title);
}

.project-card__summary {
  color: var(--color-text-soft);
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
}

.project-card__stack {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

.project-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-5);
  margin-top: auto;
}

@media (width < 640px) {
  .project-card__thumb {
    padding: var(--space-3);
  }

  .project-card__body {
    padding: var(--space-5) var(--space-5) var(--space-2);
  }
}
</style>
