import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  const frontendRoot = path.resolve(__dirname, 'frontend');
  return {
    root: frontendRoot,
    publicDir: path.resolve(frontendRoot, 'public'),
    plugins: [react(), tailwindcss()],
    build: {
      outDir: path.resolve(frontendRoot, 'dist'),
      emptyOutDir: true,
    },
    resolve: {
      alias: {
        '@': frontendRoot,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
