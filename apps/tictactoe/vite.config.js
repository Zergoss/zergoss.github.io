import { defineConfig } from 'vite';

export default defineConfig({
  base: '/tictactoe/',
  build: {
    outDir: '../../src/tictactoe',
    emptyOutDir: true
  }
});
