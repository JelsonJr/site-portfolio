<script setup lang="ts">
import { contactSection } from '~~/data/content'

type FormStatus = 'idle' | 'sending' | 'sent' | 'error' | 'mailto'

const content = contactSection.form
const { site, form } = useAppConfig()

const ids = {
  name: useId(),
  email: useId(),
  projectType: useId(),
  message: useId(),
  messageHint: useId(),
  trap: useId(),
}

const fields = reactive({
  name: '',
  email: '',
  projectType: content.projectTypes[0] ?? '',
  message: '',
  trap: '',
})

const status = ref<FormStatus>('idle')
const isSending = computed(() => status.value === 'sending')
const statusMessage = computed(() => (status.value === 'idle' ? '' : content.status[status.value]))

function resetFields() {
  fields.name = ''
  fields.email = ''
  fields.message = ''
}

function buildMessageBody(): string {
  return [
    `${content.fields.name}: ${fields.name}`,
    `${content.fields.email}: ${fields.email}`,
    `${content.fields.projectType}: ${fields.projectType}`,
    '',
    fields.message,
  ].join('\n')
}

function openMailClient() {
  window.location.href = mailtoHref(
    site.email,
    `${content.subjectPrefix}${fields.projectType}`,
    buildMessageBody(),
  )
  status.value = 'mailto'
}

async function sendToEndpoint(endpoint: string) {
  status.value = 'sending'
  try {
    await $fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: {
        name: fields.name,
        email: fields.email,
        projectType: fields.projectType,
        message: fields.message,
      },
    })
    resetFields()
    status.value = 'sent'
  } catch {
    status.value = 'error'
  }
}

async function handleSubmit() {
  if (fields.trap) {
    status.value = 'sent'
    return
  }
  if (form.endpoint) {
    await sendToEndpoint(form.endpoint)
    return
  }
  openMailClient()
}
</script>

<template>
  <form class="contact-form" :aria-label="content.label" @submit.prevent="handleSubmit">
    <div class="contact-form__field">
      <label class="contact-form__label" :for="ids.name">{{ content.fields.name }}</label>
      <input
        :id="ids.name"
        v-model="fields.name"
        class="contact-form__control"
        type="text"
        name="name"
        autocomplete="name"
        required
      />
    </div>
    <div class="contact-form__field">
      <label class="contact-form__label" :for="ids.email">{{ content.fields.email }}</label>
      <input
        :id="ids.email"
        v-model="fields.email"
        class="contact-form__control"
        type="email"
        name="email"
        autocomplete="email"
        required
      />
    </div>
    <div class="contact-form__field">
      <label class="contact-form__label" :for="ids.projectType">{{ content.fields.projectType }}</label>
      <select
        :id="ids.projectType"
        v-model="fields.projectType"
        class="contact-form__control"
        name="projectType"
      >
        <option v-for="type in content.projectTypes" :key="type" :value="type">{{ type }}</option>
      </select>
    </div>
    <div class="contact-form__field">
      <label class="contact-form__label" :for="ids.message">{{ content.fields.message }}</label>
      <p :id="ids.messageHint" class="contact-form__hint">{{ content.messageHint }}</p>
      <textarea
        :id="ids.message"
        v-model="fields.message"
        class="contact-form__control contact-form__control--multiline"
        name="message"
        rows="6"
        :placeholder="content.messagePlaceholder"
        :aria-describedby="ids.messageHint"
        required
      />
    </div>
    <div class="visually-hidden" aria-hidden="true">
      <label :for="ids.trap">{{ content.fields.trap }}</label>
      <input
        :id="ids.trap"
        v-model="fields.trap"
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
      />
    </div>
    <div>
      <button class="button button--primary button--large button--block" type="submit" :disabled="isSending">
        {{ content.submit }}
      </button>
      <p class="contact-form__status" role="status">{{ statusMessage }}</p>
    </div>
  </form>
</template>

<style>
.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-7);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
}

.contact-form__field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.contact-form__label {
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-heading);
}

.contact-form__control {
  min-height: var(--control-height);
  padding: 0 var(--space-3);
  border: var(--border-width) solid var(--color-input-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  font-weight: var(--weight-regular);
}

.contact-form__control::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}

.contact-form__control--multiline {
  padding-block: var(--space-3);
  resize: vertical;
}

.contact-form__hint {
  margin-top: calc(-1 * var(--space-1));
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.contact-form__status:not(:empty) {
  margin-top: var(--space-3);
  color: var(--color-text-soft);
  font-size: var(--text-sm);
}

@media (width < 640px) {
  .contact-form {
    padding: var(--space-5);
    border-radius: var(--radius-lg);
  }
}
</style>
