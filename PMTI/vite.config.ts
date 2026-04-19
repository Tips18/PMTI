import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configures Vite and the shared Vitest environment for the PMTI app.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});