import { defineConfig } from '@playwright/test';
import offline from './playwright.config';

/** Holds the page, built here, against the live sites it leads to. Only reads. When to run it: see the README. */
export default defineConfig({
	...offline,
	testMatch: 'live.check.ts',
	use: { baseURL: offline.use?.baseURL }
});
