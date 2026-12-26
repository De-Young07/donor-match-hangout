import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: ['es2020', 'chrome88', 'safari14'],
    cssTarget: ['chrome88', 'safari14'],
  },
});
