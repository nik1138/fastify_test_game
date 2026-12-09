import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ('./') so the built site works from any GitHub Pages
// project path, e.g. https://<user>.github.io/<game-folder>/
export default defineConfig({
  plugins: [react()],
  base: './',
});
