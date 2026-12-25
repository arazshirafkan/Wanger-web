import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    outDir: process.env.BUILD_DIR ?? 'dist',
    // The prerender step reads this to preload the right font and route chunks.
    manifest: !isSsrBuild,
    copyPublicDir: !isSsrBuild,
    // Never inline assets as data: URIs; the Content Security Policy does not allow data: fonts.
    assetsInlineLimit: 0,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/test/**', 'src/entry-*.tsx', 'src/**/*.test.*', 'src/**/*.d.ts'],
    },
  },
}));
