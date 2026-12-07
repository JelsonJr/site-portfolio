<script setup lang="ts">
import { testimonialsSection } from '~~/data/content'
</script>

<template>
  <section class="section section--band testimonials" aria-labelledby="depoimentos-title">
    <div class="container">
      <SectionHeader heading-id="depoimentos-title" :title="testimonialsSection.title" />
      <ul class="testimonials__grid">
        <li v-for="testimonial in testimonialsSection.items" :key="testimonial.author">
          <TestimonialCard :testimonial="testimonial" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style>
.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--column-min-wide)), 1fr));
  gap: var(--space-6);
  margin-top: var(--space-9);
}

@media (width < 640px) {
  .testimonials__grid {
    gap: var(--space-4);
    margin-top: var(--space-5);
  }
}
</style>
