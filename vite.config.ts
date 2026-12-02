import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: resolve(__dirname, 'src/index.ts'), formats: ['es'], fileName: 'freighthub-ui' },
    cssCodeSplit: false,
    emptyOutDir: false,
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: { assetFileNames: (a) => (a.name?.endsWith('.css') ? 'freighthub-ui.css' : 'assets/[name][extname]') },
    },
  },
});
