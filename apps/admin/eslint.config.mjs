import nextConfig from '@repo/eslint-config/next.js';

export default [
  {
    ignores: ['.next/**', 'node_modules/**', 'out/**', 'dist/**'],
  },
  ...nextConfig,
];

