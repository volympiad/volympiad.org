import { expect, test } from '@playwright/test';

const products = [
	{ name: 'Database', action: 'Open the Database', url: 'https://db.volympiad.org' },
	{ name: 'Judge', action: 'Open Judge', url: 'https://judge.volympiad.org' },
	{ name: 'Arena', action: 'Enter the Arena', url: 'https://arena.volympiad.org' }
];

test('the page says what this is and leads to every product', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Virtual Olympiad');

	for (const { name, action, url } of products) {
		await expect(page.getByRole('link', { name: `Virtual Olympiad ${name}` })).toHaveAttribute(
			'href',
			url
		);
		await expect(page.getByRole('link', { name: action })).toHaveAttribute('href', url);
		for (const landmark of ['banner', 'contentinfo'] as const) {
			await expect(
				page.getByRole(landmark).getByRole('link', { name, exact: true })
			).toHaveAttribute('href', url);
		}
	}
});

test('every address on this site that the page links to exists', async ({ page, request }) => {
	await page.goto('/');
	const addresses = await page.evaluate(() =>
		[...document.querySelectorAll('link[href], img[src], a[href]')]
			.map((element) => (element as HTMLAnchorElement).href || (element as HTMLImageElement).src)
			.filter((address) => new URL(address).origin === location.origin)
	);
	expect(addresses.length).toBeGreaterThan(0);
	for (const address of [...new Set(addresses), '/link-preview.png']) {
		expect((await request.get(address)).status(), address).toBe(200);
	}
});

test('/team redirects to the home page', async ({ page, request }) => {
	expect((await request.get('/team', { maxRedirects: 0 })).status()).toBe(307);
	await page.goto('/team');
	await expect(page).toHaveURL('/');
});

test('an unknown address gets a 404 page with a way back', async ({ page }) => {
	expect((await page.goto('/sponsor'))?.status()).toBe(404);
	await expect(page.getByRole('link', { name: 'Go to the home page' })).toBeVisible();
});

test('of a figure, assistive technology gets the caption only, and nothing in it takes focus', async ({
	page
}) => {
	await page.goto('/');
	await expect(page.locator('figcaption')).toContainText(['Figure 1.', 'Figure 2.', 'Figure 3.']);
	const pictures = page.locator('figure > [aria-hidden="true"]');
	await expect(pictures).toHaveCount(3);
	await expect(pictures.locator('a, button, input, [tabindex]')).toHaveCount(0);
});

test('a phone of 360 px shows the page without sideways scrolling, and a menu', async ({
	page
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('/');
	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - document.documentElement.clientWidth
	);
	expect(overflow).toBe(0);

	await page.getByRole('button', { name: 'Open menu' }).click();
	const menu = page.getByRole('dialog', { name: 'Virtual Olympiad' });
	for (const { name, url } of products) {
		await expect(menu.getByRole('link', { name })).toHaveAttribute('href', url);
	}
});

test('the theme button switches between light and dark', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await expect(page.locator('html')).not.toHaveClass(/dark/);
	await page.getByRole('button', { name: 'Switch between light and dark' }).click();
	await expect(page.locator('html')).toHaveClass(/dark/);
});
