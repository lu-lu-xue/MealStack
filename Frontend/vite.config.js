import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/login': 'http://localhost:8080',
      '/signup': 'http://localhost:8080',
      '/restaurant': 'http://localhost:8080',
      '/restaurants': 'http://localhost:8080',
      '/cart': 'http://localhost:8080',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
    globals: true,
  },
});
