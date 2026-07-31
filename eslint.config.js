import js from '@eslint/js'
import globals from 'globals'
import builderbot from 'eslint-plugin-builderbot'

export default [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    plugins: {
      builderbot,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
    },
    rules: {
      'no-unsafe-optional-chaining': 'off',
    },
  },
]
