import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import wasm from 'vite-plugin-wasm';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    wasm(),
    react(),
    nodePolyfills({
      include: ['buffer', 'crypto', 'stream', 'util', 'process'],
      globals: { Buffer: true, process: true },
    }),
  ],
  resolve: {
    conditions: ['import', 'browser', 'default'],
    alias: {
      'vite-plugin-node-polyfills/shims/buffer': resolve(__dirname, 'node_modules/vite-plugin-node-polyfills/shims/buffer/dist/index.js'),
      'vite-plugin-node-polyfills/shims/global': resolve(__dirname, 'node_modules/vite-plugin-node-polyfills/shims/global/dist/index.js'),
      'vite-plugin-node-polyfills/shims/process': resolve(__dirname, 'node_modules/vite-plugin-node-polyfills/shims/process/dist/index.js'),
    },
  },
  optimizeDeps: {
    include: ['buffer', 'rxjs'],
    exclude: ['@midnight-ntwrk/compact-runtime', '@midnight-ntwrk/ledger-v8'],
  },
  server: {
    port: 3000,
  },
  build: {
    target: 'esnext',
  },
});
