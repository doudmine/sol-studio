import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import { deploymentPlugins } from './deployment/plugins.ts';

export default defineConfig({
  plugins: deploymentPlugins(),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./app', import.meta.url)),
    },
  },
  ssr: {
    optimizeDeps: {
      include: [
        'react',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-dom',
        'react-dom/server',
        'react-router',
        'react-router > cookie',
        'react-router > set-cookie-parser',
      ],
    },
  },
});
