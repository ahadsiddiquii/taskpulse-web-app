import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Matches GitHub Pages path if deploying to https://<user>.github.io/<repo>/
  base: './',
});