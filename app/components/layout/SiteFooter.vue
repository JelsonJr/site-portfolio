<script setup lang="ts">
import { footer } from '~~/data/content'

const { site } = useAppConfig()
const { email, profiles } = useContactLinks()
const links = email ? [...profiles, email] : profiles
const year = useState('footer-year', () => new Date().getFullYear())
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p class="site-footer__copyright">© {{ year }} {{ site.name }}</p>
      <ul class="site-footer__links" :aria-label="footer.socialLabel">
        <li v-for="link in links" :key="link.label">
          <a class="site-footer__link" :href="link.href">{{ link.label }}</a>
        </li>
      </ul>
      <p class="site-footer__continues">{{ footer.continues }}</p>
    </div>
  </footer>
</template>

<style>
.site-footer {
  --color-focus: var(--color-accent);

  background: var(--color-footer);
  color: var(--color-footer-text);
  font-size: var(--text-sm);
}

.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3) var(--space-6);
  padding-block: var(--space-6);
}

.site-footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
}

.site-footer__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--touch-target);
  color: var(--color-footer-text);
}

.site-footer__link:hover {
  color: var(--color-accent);
}

.site-footer__continues {
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wide);
}

@media (width < 640px) {
  .site-footer {
    font-size: var(--text-xs);
  }

  .site-footer__inner {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      'copyright continues'
      'links links';
    padding-block: var(--space-5) var(--space-2);
  }

  .site-footer__copyright {
    grid-area: copyright;
  }

  .site-footer__continues {
    grid-area: continues;
    font-size: var(--text-3xs);
  }

  .site-footer__links {
    grid-area: links;
  }
}
</style>
