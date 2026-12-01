import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  base: './',
  build: { outDir: 'dist', emptyOutDir: true, rollupOptions: { input: {
    home: resolve(__dirname, 'index.html'),
    editor: resolve(__dirname, 'editor.html'),
    templates: resolve(__dirname, 'templates.html'),
    designs: resolve(__dirname, 'designs.html'),
    about: resolve(__dirname, 'about.html'),
    privacy: resolve(__dirname, 'privacy.html'),
    terms: resolve(__dirname, 'terms.html')
  } } }
});