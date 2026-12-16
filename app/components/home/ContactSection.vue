<script setup lang="ts">
import { contactSection } from '~~/data/content'

const { site } = useAppConfig()
const { email, whatsapp, profiles } = useContactLinks()
</script>

<template>
  <section id="contato" class="section contact" aria-labelledby="contato-title">
    <div class="container contact__inner">
      <div class="contact__intro">
        <h2 id="contato-title" class="contact__title">{{ contactSection.title }}</h2>
        <p class="contact__text">{{ contactSection.text }}</p>
        <div class="contact__links">
          <div v-if="email || whatsapp" class="contact__channels">
            <a v-if="email" class="contact__channel" :href="email.href">
              <AppIcon :name="email.icon" size="sm" />
              <span class="hide-on-mobile">{{ site.email }}</span>
              <span class="show-on-mobile">{{ email.label }}</span>
            </a>
            <a v-if="whatsapp" class="contact__channel" :href="whatsapp.href">
              <AppIcon :name="whatsapp.icon" size="sm" />
              {{ whatsapp.label }}
            </a>
          </div>
          <ul class="contact__profiles">
            <li v-for="profile in profiles" :key="profile.label">
              <a class="contact__profile" :href="profile.href">
                <AppIcon :name="profile.icon" size="sm" />
                {{ profile.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <ContactForm class="contact__form" />
    </div>
  </section>
</template>

<style>
.contact__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--space-14);
}

.contact__intro,
.contact__form {
  flex: 1 1 var(--column-min-wide);
  min-width: 0;
}

.contact__title {
  font-size: var(--text-display);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
}

.contact__text {
  margin-top: var(--space-4);
  color: var(--color-text-soft);
  font-size: var(--text-xl);
}

.contact__links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: var(--space-6);
}

.contact__channels {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.contact__channel {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--touch-target);
  font-weight: var(--weight-semibold);
}

.contact__profiles {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
}

.contact__profile {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--touch-target);
}

@media (width < 640px) {
  .contact__inner {
    gap: var(--space-5);
  }

  .contact__title {
    line-height: var(--leading-heading);
  }

  .contact__text {
    margin-top: var(--space-3);
    font-size: var(--text-base);
  }

  .contact__links {
    align-items: stretch;
    gap: var(--space-2);
    margin-top: var(--space-5);
  }

  .contact__channels {
    flex-direction: row;
    gap: var(--space-3);
  }

  .contact__channel {
    flex: 1 1 0;
    justify-content: center;
    min-height: var(--control-height);
    border: var(--border-width) solid var(--color-text);
    border-radius: var(--radius-md);
    text-decoration: none;
  }
}
</style>
