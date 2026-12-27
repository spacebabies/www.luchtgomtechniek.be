import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['assets/js/**/*.js'],
    languageOptions: { globals: globals.browser }
  },
  {
    files: ['netlify/**/*.js'],
    languageOptions: { globals: globals.worker }
  },
  {
    files: ['tests/**/*.mjs'],
    languageOptions: { globals: globals.nodeBuiltin }
  }
];
