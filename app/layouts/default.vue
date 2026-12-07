<script setup lang="ts">
import { ui } from '~~/data/content'

useSiteHead()
</script>

<template>
  <div class="site">
    <a class="skip-link" href="#conteudo">{{ ui.skipLink }}</a>
    <SiteHeader />
    <main id="conteudo" class="site__main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style>
.site {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.site__main {
  flex: 1;
}
</style>
