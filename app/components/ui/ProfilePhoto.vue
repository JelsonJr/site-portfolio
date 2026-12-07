<script setup lang="ts">
import { hero } from '~~/data/content'

const { variant } = defineProps<{ variant: 'large' | 'avatar' }>()

const { site } = useAppConfig()
const isLarge = computed(() => variant === 'large')
const placeholder = computed(() => (isLarge.value ? hero.photoPlaceholder : hero.avatarPlaceholder))
const dimensions = computed(() => (isLarge.value ? { width: 380, height: 475 } : { width: 64, height: 64 }))
</script>

<template>
  <div :class="['profile-photo', `profile-photo--${variant}`]">
    <div class="profile-photo__backdrop halftone" aria-hidden="true" />
    <img
      v-if="site.photo"
      class="profile-photo__frame"
      :src="site.photo"
      :alt="hero.photoAlt"
      v-bind="dimensions"
      decoding="async"
    />
    <div v-else class="profile-photo__frame profile-photo__placeholder" aria-hidden="true">
      {{ placeholder }}
    </div>
  </div>
</template>

<style>
.profile-photo {
  --profile-offset: var(--photo-offset);
  --profile-radius: var(--radius-xl);

  position: relative;
}

.profile-photo--avatar {
  --profile-offset: var(--avatar-offset);
  --profile-radius: var(--radius-lg);

  flex: none;
  width: var(--avatar-size);
}

.profile-photo__backdrop {
  position: absolute;
  inset: var(--profile-offset) calc(-1 * var(--profile-offset)) calc(-1 * var(--profile-offset))
    var(--profile-offset);
  border-radius: var(--profile-radius);
  background-color: var(--color-accent);
}

.profile-photo__frame {
  position: relative;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--profile-radius);
  background: var(--color-placeholder);
  object-fit: cover;
  object-position: var(--photo-position);
}

.profile-photo--avatar .profile-photo__frame {
  aspect-ratio: 1;
}

.profile-photo__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.profile-photo--avatar .profile-photo__placeholder {
  font-size: var(--text-3xs);
}
</style>
