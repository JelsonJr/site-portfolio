<script setup lang="ts">
import { ui } from '~~/data/content'

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')
const label = computed(() => (isDark.value ? ui.enableLightMode : ui.enableDarkMode))

function toggleTheme() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <ClientOnly>
    <button type="button" class="icon-button" :aria-label="label" @click="toggleTheme">
      <AppIcon :name="isDark ? 'sun' : 'moon'" size="sm" />
    </button>
    <template #fallback>
      <span class="icon-button" aria-hidden="true" />
    </template>
  </ClientOnly>
</template>
