<script setup lang="ts">
import { hero, ui } from '~~/data/content'

const { site } = useAppConfig()
</script>

<template>
  <section id="inicio" class="hero" aria-labelledby="hero-title">
    <div class="container hero__inner">
      <div class="hero__content">
        <div class="hero__intro">
          <ProfilePhoto class="show-on-mobile" variant="avatar" />
          <div class="hero__intro-text">
            <p class="hero__greeting">{{ hero.greeting }}</p>
            <AvailabilityBadge v-if="site.available" class="show-on-mobile" compact />
          </div>
        </div>
        <h1 id="hero-title" class="hero__title">
          {{ hero.title }}
          <span class="hero__highlight">{{ hero.highlight }}</span>
        </h1>
        <p class="hero__lead">{{ hero.intro }}</p>
        <div class="hero__actions">
          <NuxtLink to="/#projetos" class="button button--primary button--large">
            {{ hero.viewProjects }}
            <AppIcon name="arrowRight" size="sm" />
          </NuxtLink>
          <NuxtLink to="/#contato" class="button button--accent button--large">{{
            ui.requestQuote
          }}</NuxtLink>
          <a
            v-if="site.resume"
            :href="site.resume"
            class="button button--ghost button--large hero__resume"
            download
          >
            <AppIcon name="download" size="sm" />
            {{ hero.resume }}
          </a>
        </div>
        <ul class="hero__proofs">
          <li v-for="proof in hero.proofs" :key="proof" class="hero__proof">{{ proof }}</li>
        </ul>
      </div>
      <div class="hero__media hide-on-mobile">
        <ProfilePhoto variant="large" />
        <AvailabilityBadge v-if="site.available" class="hero__badge" />
      </div>
    </div>
  </section>
</template>

<style>
.hero {
  background: var(--color-bg);
}

.hero__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-14);
  padding-block: var(--space-22);
}

.hero__content {
  flex: 1 1 var(--column-min-hero);
  min-width: 0;
}

.hero__intro {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.hero__greeting {
  color: var(--color-text-muted);
  font-size: var(--text-md);
  font-weight: var(--weight-medium);
}

.hero__title {
  margin-top: var(--space-4);
  font-size: var(--text-hero);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
}

.hero__highlight {
  background: var(--highlight-background);
  color: var(--highlight-text);
}

.hero__lead {
  max-width: var(--measure-lead);
  margin-top: var(--space-6);
  color: var(--color-text-soft);
  font-size: var(--text-lead);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-8);
}

.hero__proofs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-7);
  margin-top: var(--space-9);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  line-height: var(--leading-heading);
}

.hero__proof {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.hero__proof::before {
  content: '';
  flex: none;
  width: var(--dot-size);
  height: var(--dot-size);
  border-radius: var(--radius-xs);
  background: var(--color-accent);
}

.hero__media {
  position: relative;
  flex: 0 1 var(--photo-width);
  min-width: 0;
}

.hero__badge {
  position: absolute;
  bottom: var(--space-7);
  left: calc(-1 * var(--space-4));
}

@media (width < 640px) {
  .hero__inner {
    padding-block: var(--space-8) var(--space-10);
  }

  .hero__intro-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
  }

  .hero__title {
    margin-top: var(--space-6);
  }

  .hero__lead {
    margin-top: var(--space-4);
  }

  .hero__actions {
    flex-direction: column;
    margin-top: var(--space-6);
  }

  .hero__resume {
    min-height: var(--control-height);
    font-size: var(--text-md);
  }

  .hero__proofs {
    flex-direction: column;
    margin-top: var(--space-5);
  }
}
</style>
