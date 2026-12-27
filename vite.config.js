import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'ui',
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'ui') } },
  build: { outDir: '../public', emptyOutDir: true, assetsInlineLimit: 0 },
  server: { proxy: { '/api': 'http://localhost:4870', '/audio': 'http://localhost:4870' } },
});
