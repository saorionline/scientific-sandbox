import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Allow importing from shared/ without relative path hell
      shared: path.resolve(__dirname, '../shared'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      // Proxy /api calls to NestJS so no CORS issues in dev
      '/api': 'http://localhost:3001',
    },
  },
});
