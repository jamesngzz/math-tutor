import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'legacy/**',
      '**/.next/**',
      '**/node_modules/**',
      'apps/web/generated/**',
      'apps/web/legacy-adapters/**',
      'apps/web/next-env.d.ts',
      'packages/schemas/src/db.types.ts',
      'supabase/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['scripts/**/*.mjs', '**/*.config.{js,mjs,ts}'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', URL: 'readonly' } },
  },
  {
    files: ['toan9/**/*.mjs', 'toan6/**/*.mjs', 'toan8/**/*.mjs'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', URL: 'readonly' } },
  },
  {
    files: [
      'toan9/web/src/**/*.js',
      'toan9/review/**/*.js',
      'toan6/review/**/*.js',
      'toan6/web/src/**/*.js',
      'toan8/web/src/**/*.js',
      'toan8/review/**/*.js',
      'scripts/review-static/*.js',
    ],
    languageOptions: {
      globals: {
        window: 'readonly',
        document: 'readonly',
        localStorage: 'readonly',
        navigator: 'readonly',
        CustomEvent: 'readonly',
        BroadcastChannel: 'readonly',
        btoa: 'readonly',
        fetch: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        URL: 'readonly',
        Blob: 'readonly',
      },
    },
  },
);
