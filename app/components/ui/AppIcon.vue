<script setup lang="ts">
import { icons, type IconName } from '~/utils/icons'

const { name, size = 'md' } = defineProps<{
  name: IconName
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <svg
    :class="['app-icon', `app-icon--${size}`]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="path in icons[name]" :key="path" :d="path" />
  </svg>
</template>

<style>
.app-icon {
  flex: none;
}

.app-icon--sm {
  width: var(--icon-sm);
  height: var(--icon-sm);
}

.app-icon--md {
  width: var(--icon-md);
  height: var(--icon-md);
}

.app-icon--lg {
  width: var(--icon-lg);
  height: var(--icon-lg);
}
</style>
