<script setup lang="ts">
import { experienceSection } from '~~/data/content'

const { site } = useAppConfig()
</script>

<template>
  <section id="experiencia" class="section section--alt experience" aria-labelledby="experiencia-title">
    <div class="container experience__inner">
      <SectionHeader
        class="experience__header"
        heading-id="experiencia-title"
        :title="experienceSection.title"
        :subtitle="experienceSection.subtitle"
        hide-subtitle-on-mobile
      />
      <ol class="experience__timeline">
        <TimelineItem
          v-for="item in experienceSection.items"
          :key="`${item.period}-${item.organization}`"
          :item="item"
        />
      </ol>
      <a v-if="site.resume" :href="site.resume" class="button button--outline experience__resume" download>
        {{ experienceSection.resume }}
      </a>
    </div>
  </section>
</template>

<style>
.experience__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  grid-template-rows: auto auto 1fr;
  grid-template-areas:
    'header timeline'
    'resume timeline'
    '. timeline';
  column-gap: var(--space-12);
}

.experience__header {
  grid-area: header;
  align-self: start;
}

.experience__timeline {
  grid-area: timeline;
}

.experience__resume {
  grid-area: resume;
  justify-self: start;
  margin-top: var(--space-6);
}

@media (width < 860px) {
  .experience__inner {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
    grid-template-areas:
      'header'
      'timeline'
      'resume';
  }

  .experience__timeline {
    margin-top: var(--space-4);
  }
}

@media (width < 640px) {
  .experience__resume {
    justify-self: stretch;
    margin-top: var(--space-3);
  }
}
</style>
