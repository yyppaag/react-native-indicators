/* eslint config (ported from the original .eslintrc, now TypeScript-aware) */
module.exports = {
  root: true,

  parser: '@typescript-eslint/parser',

  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },

  env: {
    es6: true,
    'react-native/react-native': true,
  },

  plugins: [
    '@typescript-eslint',
    'react',
    'react-native',
  ],

  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
  ],

  settings: {
    react: {
      version: 'detect',
    },
  },

  rules: {
    // Types replace prop-types runtime validation.
    'react/prop-types': 'off',

    // Use the TypeScript-aware unused-vars rule with the original options.
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['error', {
      vars: 'all',
      args: 'none',
      ignoreRestSiblings: true,
    }],

    // Animated style objects occasionally need a pragmatic cast.
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-inferrable-types': 'off',

    // The codebase consistently uses `let`; keep that idiom.
    'prefer-const': 'off',

    'no-console': ['error'],

    'array-bracket-newline': ['error', 'consistent'],
    'array-bracket-spacing': ['error', 'never'],
    'block-spacing': ['error', 'always'],
    'brace-style': ['error', '1tbs', { allowSingleLine: true }],
    'comma-dangle': ['error', 'always-multiline'],
    'comma-spacing': ['error', { before: false, after: true }],
    'comma-style': ['error', 'last'],
    'computed-property-spacing': ['error', 'never'],
    'consistent-this': ['error', 'that'],
    'func-call-spacing': ['error', 'never'],
    'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
    'function-paren-newline': ['error', 'consistent'],
    'implicit-arrow-linebreak': ['error', 'beside'],
    'indent': ['warn', 2, { SwitchCase: 1 }],
    'jsx-quotes': ['error', 'prefer-single'],
    'key-spacing': ['error', { beforeColon: false, afterColon: true }],
    'keyword-spacing': ['error', { before: true, after: true }],
    'linebreak-style': ['error', 'unix'],
    'lines-between-class-members': ['error', 'always'],
    'max-len': ['warn', { code: 100, ignoreTrailingComments: true }],
    'max-params': ['error', { max: 6 }],
    'max-statements-per-line': ['error', { max: 1 }],
    'new-parens': ['error'],
    'no-trailing-spaces': ['error'],
    'no-whitespace-before-property': ['error'],
    'object-curly-newline': ['error', { consistent: true }],
    'object-curly-spacing': ['error', 'always'],
    'object-property-newline': ['error', { allowAllPropertiesOnSameLine: true }],
    'operator-linebreak': ['error', 'before', { overrides: { '?': 'after', ':': 'after' } }],
    'quotes': ['warn', 'single'],
    'semi': ['warn', 'always'],
    'semi-spacing': ['error', { before: false, after: true }],
    'semi-style': ['error', 'last'],
    'space-before-blocks': ['error', 'always'],
    'space-before-function-paren': ['error', {
      anonymous: 'always',
      named: 'never',
      asyncArrow: 'always',
    }],
    'space-in-parens': ['error', 'never'],
    'switch-colon-spacing': ['error', { after: true, before: false }],

    'react-native/no-unused-styles': ['warn'],
    'react-native/no-inline-styles': ['warn'],
  },
};
