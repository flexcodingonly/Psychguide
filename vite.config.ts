import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { ALLOWED_ECOSYSTEM_HOSTS } from './src/utils/domainConfig';

const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8'));
const appVersion: string = pkg.version || '1.0.0';
const buildTime = new Date().toISOString();
const buildId =
  process.env.VITE_RELEASE_ID ||
  process.env.GITHUB_SHA?.slice(0, 8) ||
  `${appVersion}-${buildTime.slice(0, 10).replace(/-/g, '')}`;
const appEnv = process.env.VITE_APP_ENV || (process.env.NODE_ENV === 'production' ? 'production' : 'development');

function buildAllowedHosts(): string[] {
  const hosts = new Set<string>(['localhost', '127.0.0.1', '.run.app', ...ALLOWED_ECOSYSTEM_HOSTS]);
  const envHostList = (process.env.VITE_ALLOWED_HOSTS || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  for (const h of envHostList) hosts.add(h);

  for (const urlVar of [process.env.APP_URL, process.env.SITE_URL, process.env.VITE_SITE_URL]) {
    if (!urlVar) continue;
    try {
      const parsed = new URL(urlVar);
      if (parsed.hostname) hosts.add(parsed.hostname);
    } catch {
      // ignore malformed optional env URL
    }
  }
  return Array.from(hosts);
}

const ALLOWED_HOSTS = buildAllowedHosts();

export default defineConfig(() => {
  return {
    base: '/',
    define: {
      __APP_VERSION__: JSON.stringify(appVersion),
      __APP_BUILD_ID__: JSON.stringify(buildId),
      __APP_BUILD_TIME__: JSON.stringify(buildTime),
      __APP_ENV__: JSON.stringify(appEnv),
    },
    plugins: [
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) {
              return 'three-vendor';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons-vendor';
            }
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'react-vendor';
            }
          },
        },
      },
    },
    server: {
      allowedHosts: ALLOWED_HOSTS,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: ALLOWED_HOSTS,
    },
  };
});
