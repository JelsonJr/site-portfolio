<script setup lang="ts">
import { ui } from '~~/data/content'

const menuId = 'menu-principal'
const quoteLink = '/#contato'

const { navigation } = useAppConfig()
const route = useRoute()
const isMenuOpen = ref(false)
const menuButton = useTemplateRef('menuButton')

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function closeMenuAndFocusButton() {
  if (!isMenuOpen.value) return
  closeMenu()
  menuButton.value?.focus()
}

watch(() => route.fullPath, closeMenu)
</script>

<template>
  <header class="site-header" @keydown.esc="closeMenuAndFocusButton">
    <div class="container site-header__bar">
      <SiteBrand />
      <nav class="site-header__nav" :aria-label="ui.mainNavigation">
        <ul class="site-header__links">
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink class="site-header__link" :to="item.to">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="site-header__actions">
        <ThemeToggle />
        <NuxtLink class="button button--primary button--small site-header__cta" :to="quoteLink">
          {{ ui.requestQuote }}
        </NuxtLink>
        <button
          ref="menuButton"
          type="button"
          class="icon-button site-header__menu-button"
          :aria-expanded="isMenuOpen"
          :aria-controls="menuId"
          :aria-label="isMenuOpen ? ui.closeMenu : ui.openMenu"
          @click="toggleMenu"
        >
          <AppIcon :name="isMenuOpen ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
    <div v-show="isMenuOpen" :id="menuId" class="site-header__panel">
      <nav class="container site-header__panel-nav" :aria-label="ui.mainNavigation">
        <ul class="site-header__panel-links">
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink class="site-header__panel-link" :to="item.to" @click="closeMenu">
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink
          class="button button--primary button--large button--block"
          :to="quoteLink"
          @click="closeMenu"
        >
          {{ ui.requestQuote }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style>
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  border-bottom: var(--border-width) solid var(--color-border);
  background: var(--color-bg);
}

.site-header__bar {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  padding-block: var(--space-3);
}

.site-header__nav {
  margin-left: auto;
}

.site-header__links {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}

.site-header__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--touch-target);
  color: var(--color-text-soft);
  font-size: var(--text-md);
  font-weight: var(--weight-medium);
  text-decoration: none;
}

.site-header__link:hover {
  color: var(--color-text);
  text-decoration: underline;
}

.site-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}

.site-header__menu-button {
  display: none;
}

.site-header__panel {
  border-top: var(--border-width) solid var(--color-border);
}

.site-header__panel-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding-block: var(--space-2) var(--space-6);
}

.site-header__panel-link {
  display: flex;
  align-items: center;
  min-height: var(--control-height-lg);
  border-bottom: var(--border-width) solid var(--color-border);
  font-size: var(--text-lg);
  font-weight: var(--weight-medium);
  text-decoration: none;
}

@media (width < 860px) {
  .site-header__nav,
  .site-header__cta {
    display: none;
  }

  .site-header__actions {
    gap: var(--space-2);
    margin-left: auto;
  }

  .site-header__menu-button {
    display: inline-flex;
  }
}

@media (width >= 860px) {
  .site-header__panel {
    display: none;
  }
}
</style>
