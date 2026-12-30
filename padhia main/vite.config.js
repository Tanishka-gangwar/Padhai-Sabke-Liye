import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true' && !process.env.VERCEL;

export default defineConfig({
  base: isGitHubPages ? '/Padhai-Sabke-Liye/' : '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    target: 'es2020',
    cssCodeSplit: true,
    emptyOutDir: true
  }
});
