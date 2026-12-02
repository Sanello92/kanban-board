/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: './', // works on GitHub Pages under /<repo>/
  test: {
    environment: 'jsdom', // component tests render into a simulated DOM
    setupFiles: ['./tests/setup.ts'],
  },
});
