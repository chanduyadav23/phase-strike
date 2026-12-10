import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
export default defineConfig(({ mode }) => ({
  plugins: [tailwindcss(), ...(mode === 'playables' ? [{
    name: 'youtube-playables-sdk-first',
    transformIndexHtml: { order: 'pre', handler(html) {
      return html.replace('<head>', '<head>\n<script src="https://www.youtube.com/game_api/v1"></script>');
    } }
  }] : [])],
  base: './',
  resolve: { alias: { 'node:module': fileURLToPath(new URL('./src/node-module-shim.js', import.meta.url)) } },
  build: { outDir: mode === 'playables' ? 'dist-playables' : 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 1600 }
}));
