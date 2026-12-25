import { defineConfig } from '@playwright/test';

const port = 4173;

export default defineConfig({
	testDir: 'tests',
	workers: 1,
	use: {
		baseURL: `http://localhost:${port}`,
		launchOptions: {
			// no test reaches the live sites, not even through the page's own requests
			args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost'],
			// scroll bars that take room, as on Windows and on a Mac with a mouse
			ignoreDefaultArgs: ['--hide-scrollbars']
		}
	},
	webServer: {
		command: `npm run build && npm run preview -- --port ${port} --strictPort`,
		port
	}
});
