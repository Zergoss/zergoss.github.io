import { defineConfig } from 'vite';

export default defineConfig({
  base: '/egg-catcher/',
  build: {
    outDir: '../../src/egg-catcher',
    emptyOutDir: true
  }
});
