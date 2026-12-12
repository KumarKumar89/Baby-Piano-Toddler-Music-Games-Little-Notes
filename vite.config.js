import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths work on GitHub Pages project URLs and in Capacitor.
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true
  },
  build: {
    target: 'es2018',
    manifest: true,
    sourcemap: false,
    emptyOutDir: true
  }
});