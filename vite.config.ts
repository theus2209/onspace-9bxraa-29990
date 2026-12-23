import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: { '@': new URL('./src', import.meta.url).pathname },
  },
  server: { host: '0.0.0.0', port: 5173 },
});
