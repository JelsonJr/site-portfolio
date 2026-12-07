import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    'no-console': ['error', { allow: ['info', 'warn', 'error'] }],
    'vue/html-self-closing': 'off',
    'vue/no-v-html': 'error',
    'vue/require-default-prop': 'off',
  },
})
