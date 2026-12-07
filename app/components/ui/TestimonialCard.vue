<script setup lang="ts">
import type { Testimonial } from '~/types'

const { testimonial } = defineProps<{ testimonial: Testimonial }>()
</script>

<template>
  <figure class="testimonial-card">
    <blockquote class="testimonial-card__quote">
      <p>“{{ testimonial.quote }}”</p>
    </blockquote>
    <figcaption class="testimonial-card__caption">
      <strong class="testimonial-card__author">{{ testimonial.author }}</strong>
      · {{ testimonial.role }}
    </figcaption>
  </figure>
</template>

<style>
.testimonial-card {
  height: 100%;
  padding: var(--space-7);
  border-top: var(--border-accent-width) solid var(--color-accent);
  border-radius: var(--radius-lg);
  background: var(--color-band-surface);
}

.testimonial-card__quote {
  font-size: var(--text-xl);
}

.testimonial-card__caption {
  margin-top: var(--space-4);
  color: var(--color-band-text-muted);
  font-size: var(--text-sm);
}

.testimonial-card__author {
  color: var(--color-band-text);
  font-weight: var(--weight-semibold);
}

@media (width < 640px) {
  .testimonial-card {
    padding: var(--space-5);
  }

  .testimonial-card__quote {
    font-size: var(--text-base);
  }

  .testimonial-card__caption {
    margin-top: var(--space-3);
    font-size: var(--text-xs);
  }
}
</style>
