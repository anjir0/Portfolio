import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(root, 'index.html'),
        about: resolve(root, 'about.html'),
        projects: resolve(root, 'projects.html'),
        works: resolve(root, 'works.html'),
        video: resolve(root, 'video.html'),
        certifications: resolve(root, 'certifications.html'),
        contact: resolve(root, 'contact.html'),
        photography: resolve(root, 'photography.html'),
      },
    },
  },
});
