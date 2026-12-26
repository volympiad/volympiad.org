import { expect, test } from '@playwright/test';
import { librarySize, links, products, site } from '../src/lib/siteConfig';

const isOurs = (address: string) => new URL(address).hostname.endsWith('.volympiad.org');

test('every link into the other sites leads to a page, and to the place on it that it names', async ({
	page
}) => {
	test.setTimeout(120_000);
	await page.goto('/');
	const addresses = await page
		.locator('a[href]')
		.evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
	const ours = [...new Set(addresses)].filter(isOurs);
	expect(ours.length).toBeGreaterThan(products.length);
	for (const address of ours) {
		// from an empty page, or an address that differs in its `#` alone would not be asked for
		await page.goto('about:blank');
		const response = await page.goto(address);
		expect.soft(response?.status(), address).toBe(200);
		const { hash } = new URL(address);
		if (hash) await expect.soft(page.locator(hash), address).toBeVisible();
	}
});

test('the source code of the Database is public, and anyone can open an issue there', async ({
	request
}) => {
	const { pathname } = new URL(links.databaseCode);
	// GitHub's own issues page answers 200 even where issues are switched off
	const response = await request.get(`https://api.github.com/repos${pathname}`);
	expect(response.status(), links.databaseCode).toBe(200);
	expect(await response.json()).toMatchObject({ full_name: pathname.slice(1), has_issues: true });
});

test('the front page of the Database gives the same size of the library', async ({ page }) => {
	await page.goto(new URL(links.contribute).origin);
	await expect(page.getByRole('main')).toContainText(librarySize);
});

test('the Arena lets this site count its open rooms', async ({ request }) => {
	const response = await request.get(links.lobby, { headers: { origin: site.url } });
	expect(response.status()).toBe(200);
	expect(response.headers()['access-control-allow-origin']).toBe(site.url);
});
