import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		cloudflareTest({
			config: true,
			// Fake value for the required secret, so tests need no .dev.vars.
			miniflare: { bindings: { N8N_BASE_URL: 'https://n8n.example.com' } },
		}),
	],
});
