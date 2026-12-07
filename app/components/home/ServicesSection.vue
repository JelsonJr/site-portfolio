<script setup lang="ts">
import { servicesSection } from '~~/data/content'
</script>

<template>
  <section id="servicos" class="section services" aria-labelledby="servicos-title">
    <div class="container">
      <SectionHeader
        heading-id="servicos-title"
        :title="servicesSection.title"
        :subtitle="servicesSection.subtitle"
      />
      <ul class="services__grid">
        <li v-for="service in servicesSection.items" :key="service.title">
          <ServiceCard :service="service" />
        </li>
      </ul>
      <div class="services__process">
        <h3 class="services__process-title">{{ servicesSection.processTitle }}</h3>
        <ol class="services__steps">
          <ProcessStep
            v-for="(step, index) in servicesSection.process"
            :key="step.title"
            :step="step"
            :number="index + 1"
          />
        </ol>
      </div>
    </div>
  </section>
</template>

<style>
.services__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--grid-min-service)), 1fr));
  gap: var(--space-5);
  margin-top: var(--space-10);
}

.services__process {
  margin-top: var(--space-14);
  padding-top: var(--space-10);
  border-top: var(--border-width) solid var(--color-border);
}

.services__process-title {
  font-size: var(--text-5xl);
}

.services__steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--grid-min-step)), 1fr));
  gap: var(--space-5);
  margin-top: var(--space-5);
}

@media (width < 640px) {
  .services__grid {
    gap: var(--space-3);
    margin-top: var(--space-5);
  }

  .services__process {
    margin-top: var(--space-9);
    padding-top: var(--space-7);
  }

  .services__process-title {
    font-size: var(--text-3xl);
  }

  .services__steps {
    gap: var(--space-4);
    margin-top: var(--space-4);
  }
}
</style>
