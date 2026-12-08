import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** In `npm run dev`, give the page a title (production head tags come from scripts/prerender.mjs). */
const devHead: Plugin = {
  name: 'dev-head',
  apply: 'serve',
  transformIndexHtml: (html) => html.replace('<!--head-tags-->', '<title>Kopila Devkota (dev)</title>'),
};

export default defineConfig({
  plugins: [react(), devHead],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
});
