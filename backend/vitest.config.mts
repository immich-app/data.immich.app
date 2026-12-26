import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [cloudflareTest({ wrangler: { configPath: './wrangler.toml' } })],
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    passWithNoTests: true,
    // globalSetup: './test/globalSetup.ts',
    coverage: {
      provider: 'istanbul',
    },
  },
});
