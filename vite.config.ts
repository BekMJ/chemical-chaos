import { defineConfig, loadEnv } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.GITHUB_PAGES === 'true' ? '/chemical-chaos/' : '/';

  return {
    plugins: [react()],
    base,
    server: { host: '127.0.0.1', port: 4173 },
    preview: { host: '127.0.0.1', port: 4173 },
    test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' },
  };
});
