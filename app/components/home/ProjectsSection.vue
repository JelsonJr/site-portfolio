<script setup lang="ts">
import { projectsSection } from '~~/data/content'
import type { ProjectTone } from '~/types'

const tones: ProjectTone[] = ['accent', 'alt', 'dark']

const { social } = useAppConfig()
const { projects, privateProjects } = useProjects()

function toneAt(index: number): ProjectTone {
  return tones[index % tones.length] ?? 'accent'
}
</script>

<template>
  <section id="projetos" class="section projects" aria-labelledby="projetos-title">
    <div class="container">
      <SectionHeader
        heading-id="projetos-title"
        :title="projectsSection.title"
        :subtitle="projectsSection.subtitle"
      >
        <template #action>
          <ArrowLink class="hide-on-mobile" :href="social.github" :label="projectsSection.githubLink" />
        </template>
      </SectionHeader>
      <ul v-if="projects.length" class="projects__grid">
        <li v-for="(project, index) in projects" :key="project.slug">
          <ProjectCard :project="project" :tone="toneAt(index)" />
        </li>
      </ul>
      <ul v-if="privateProjects.length" class="projects__private">
        <li v-for="project in privateProjects" :key="project.slug">
          <PrivateProjectCard :project="project" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style>
.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--grid-min-project)), 1fr));
  gap: var(--space-6);
  margin-top: var(--space-10);
}

.projects__private {
  display: grid;
  gap: var(--space-6);
  margin-top: var(--space-6);
}

@media (width < 640px) {
  .projects__grid {
    gap: var(--space-5);
    margin-top: var(--space-6);
  }

  .projects__private {
    margin-top: var(--space-5);
  }
}
</style>
