import { defineConfig } from '@playwright/test';

const port = 4173;

export default defineConfig({
	testDir: 'tests',
	workers: 1,
	use: {
		baseURL: `http://localhost:${port}`,
		// no test reaches the live sites, not even through the page's own requests
		launchOptions: { args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost'] }
	},
	webServer: {
		command: `npm run build && npm run preview -- --port ${port} --strictPort`,
		port
	}
});
