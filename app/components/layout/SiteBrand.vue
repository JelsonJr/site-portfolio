<script setup lang="ts">
import { ui } from '~~/data/content'

const { site } = useAppConfig()
</script>

<template>
  <NuxtLink to="/#inicio" class="site-brand">
    <img
      v-if="site.photo"
      class="site-brand__mark site-brand__photo"
      :src="site.photo"
      alt=""
      width="36"
      height="36"
      decoding="async"
    />
    <span v-else class="site-brand__mark" aria-hidden="true">{{ ui.brandMark }}</span>
    <span class="site-brand__name">{{ site.name }}</span>
  </NuxtLink>
</template>

<style>
.site-brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--touch-target);
  font-family: var(--font-display);
  font-weight: var(--weight-bold);
  text-decoration: none;
}

.site-brand:hover {
  color: var(--color-text);
}

.site-brand__mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--mark-size);
  height: var(--mark-size);
  border-radius: var(--radius-md);
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-size: var(--text-md);
}

.site-brand__photo {
  box-shadow: var(--space-1) var(--space-1) 0 var(--color-accent);
  object-fit: cover;
  object-position: var(--photo-position);
}

.site-brand__name {
  font-size: var(--text-lg);
}
</style>
