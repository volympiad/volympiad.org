/** The scroll bar that lies over the page, in place of the browser's: `src/lib/scrollbar/`. */
import { test } from '@playwright/test';
import { proveNativeBarStays, proveNothingJumps, provePageBar } from './scrollbar-checks';

for (const [width, height] of [
	[1366, 768],
	[1920, 1080]
]) {
	test(`at ${width} px the bar shows the place in the page, and moves it`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await page.goto('/');
		await provePageBar(page);
	});
}

test('nothing moves when the script starts', async ({ page }) => {
	await proveNothingJumps(page, '/');
});

test('without scripts and with forced colors the bar of the browser stays', async ({ page }) => {
	await page.goto('/');
	await proveNativeBarStays(page, '/');
});
