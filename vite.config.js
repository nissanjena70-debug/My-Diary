import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/My-Diary/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    open: false,
  },
});
