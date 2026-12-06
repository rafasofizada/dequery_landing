import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: 'app.html',
    },
  },
  server: {
    port: 5174,
    strictPort: true,
    open: '/app.html',
  },
});
