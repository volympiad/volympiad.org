import { defineConfig } from '@playwright/test';

const port = 4173;

export default defineConfig({
	testDir: 'tests',
	workers: 1,
	use: { baseURL: `http://localhost:${port}` },
	webServer: {
		command: `npm run build && npm run preview -- --port ${port} --strictPort`,
		port
	}
});
