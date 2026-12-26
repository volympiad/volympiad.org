/** What both pages stand in: header, content and footer begin and end at the same places. */
import { expect, test, type Page } from '@playwright/test';

/** The edges of what stands in the header, the content and the footer. */
const frameOf = (page: Page) =>
	page.evaluate(() => {
		const edges = (part: string) => {
			const boxes = [...document.querySelectorAll(`${part} .container`)].map((box) => {
				const { left, right } = box.getBoundingClientRect();
				const { paddingLeft, paddingRight } = getComputedStyle(box);
				return `${left + parseFloat(paddingLeft)} to ${right - parseFloat(paddingRight)}`;
			});
			return [...new Set(boxes)].join(', ');
		};
		return { header: edges('body header'), content: edges('main'), footer: edges('body footer') };
	});
const scrolls = (page: Page) =>
	page.evaluate(
		() => document.documentElement.scrollHeight > document.documentElement.clientHeight
	);

for (const width of [820, 1366, 1920]) {
	// was: a page without a scroll bar was wider, and everything moved on the way to it
	test(`at ${width} px the long page and the short one have the same edges`, async ({ page }) => {
		await page.setViewportSize({ width, height: 900 });
		await page.goto('/');
		expect(await scrolls(page)).toBe(true);
		const long = await frameOf(page);
		expect(long).toEqual({ header: long.header, content: long.header, footer: long.header });

		await page.goto('/no-such-page');
		expect(await scrolls(page)).toBe(false);
		expect(await frameOf(page)).toEqual(long);
	});
}

test('the theme button changes its own color under the pointer, and gets no box', async ({
	page
}) => {
	await page.goto('/');
	const button = page.getByRole('button', { name: 'Switch between light and dark' });
	await expect(button).toBeEnabled();
	const color = await button.evaluate((element) => getComputedStyle(element).color);
	await button.hover();
	await expect(button).not.toHaveCSS('color', color);
	await expect(button).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
	// the focus of the keyboard is still seen
	await page.keyboard.press('Tab');
	await button.focus();
	await expect(button).toHaveCSS('outline', /^2px solid/);
});

test('only the source code of the Database is linked, in the text and in the footer', async ({
	page
}) => {
	await page.goto('/');
	const source = page.locator('a[href*="github.com"]');
	await expect(source).toHaveText(['source code of the Database', 'Database source code']);
	for (const link of await source.all()) {
		await expect(link).toHaveAttribute('href', 'https://github.com/volympiad/database');
	}
	await expect(page.getByRole('contentinfo').locator(source)).toHaveCount(1);
});
