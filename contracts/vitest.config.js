import { defineConfig } from 'vitest/config';

export default defineConfig({
  mode: 'node',
  test: {
    testTimeout: 1000 * 60 * 5,
    deps: {
      interopDefault: true,
    },
    globals: true,
    environment: 'node',
    include: ['src/test/**/*.test.ts'],
    exclude: ['node_modules'],
    root: '.',
    reporters: ['default'],
  },
  resolve: {
    extensions: ['.ts', '.js'],
    conditions: ['import', 'node', 'default'],
  },
});
