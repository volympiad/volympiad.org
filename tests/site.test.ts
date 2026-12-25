import { expect, test, type Page } from '@playwright/test';

const DATABASE = 'https://db.volympiad.org';
const JUDGE = 'https://judge.volympiad.org';
const ARENA = 'https://arena.volympiad.org';

const products = [
	{
		name: 'Database',
		url: DATABASE,
		links: {
			'Virtual Olympiad Database': DATABASE,
			'Browse contests': `${DATABASE}/competitions`,
			'The first IMO, 1959': `${DATABASE}/contest/imo-1959`,
			'Search with filters': `${DATABASE}/search`,
			'Open the Database': DATABASE
		}
	},
	{
		name: 'Judge',
		url: JUDGE,
		links: {
			'Virtual Olympiad Judge': JUDGE,
			'Practice problems': `${JUDGE}/problems`,
			'Take a mock contest': `${JUDGE}/mocks`,
			'Problem lists': `${JUDGE}/lists`,
			'Open Judge': JUDGE
		}
	},
	{
		name: 'Arena',
		url: ARENA,
		links: {
			'Virtual Olympiad Arena': ARENA,
			'Open rooms': `${ARENA}/#rooms`,
			'Start a room': `${ARENA}/#start`,
			'How to play': `${ARENA}/modes`,
			'Enter the Arena': ARENA
		}
	}
];

const panelOf = (page: Page, name: string) =>
	page.locator('main section').filter({ has: page.getByRole('heading', { level: 2, name }) });

test('header, footer and a panel each lead to every site', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Virtual Olympiad');

	for (const { name, url, links } of products) {
		const panel = panelOf(page, `Virtual Olympiad ${name}`);
		for (const [title, href] of Object.entries(links)) {
			await expect(panel.getByRole('link', { name: title, exact: true })).toHaveAttribute(
				'href',
				href
			);
		}
		await expect(panel.getByRole('link')).toHaveCount(Object.keys(links).length);
		for (const landmark of ['banner', 'contentinfo'] as const) {
			await expect(
				page.getByRole(landmark).getByRole('link', { name, exact: true })
			).toHaveAttribute('href', url);
		}
	}
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the search field leads to the search of the Database', async ({ page }) => {
		await page.route(`${DATABASE}/**`, (route) => route.fulfill({ body: 'results' }));
		await page.goto('/');
		await page.getByRole('searchbox').fill('IMO 1988 Problem 6');
		await page.getByRole('button', { name: 'Search' }).click();
		await expect(page).toHaveURL(`${DATABASE}/search?q=IMO+1988+Problem+6`);
	});

	test('no button is shown that would do nothing', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('button')).toHaveText(['Search']);
	});
});

test('every subject leads to its problems', async ({ page }) => {
	await page.goto('/');
	const subjects = page.getByRole('list', { name: 'Subjects' }).getByRole('link');
	await expect(subjects).toHaveText(['Algebra', 'Geometry', 'Combinatorics', 'Number theory']);
	const hrefs = await subjects.evaluateAll((all) => all.map((link) => link.getAttribute('href')));
	expect(hrefs).toEqual(
		['algebra', 'geometry', 'combinatorics', 'number-theory'].map(
			(slug) => `${DATABASE}/search?topic=${slug}`
		)
	);
});

test('the famous problem is typeset, credited and linked to its page', async ({ page }) => {
	await page.goto('/');
	const problem = page.getByRole('article');
	for (const name of ['IMO 1988 Problem 6', 'Read it in the Database']) {
		await expect(problem.getByRole('link', { name })).toHaveAttribute(
			'href',
			`${DATABASE}/problem/imo-1988-6`
		);
	}
	await expect(problem.locator('.katex')).toHaveCount(5);
	await expect(problem).toContainText('© International Mathematical Olympiad');
});

test('it says how to contribute', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('link', { name: 'See how to contribute' })).toHaveAttribute(
		'href',
		`${DATABASE}/contribute`
	);
});

test('a link to the site is shown with a title, a description and a picture', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle(/^Virtual Olympiad/);
	const content = (selector: string) => page.locator(`meta${selector}`).getAttribute('content');
	expect(await content('[name=description]')).toMatch(/problems from .+ contests/);
	expect(await content('[property="og:description"]')).toBe(await content('[name=description]'));
	expect(await content('[property="og:image"]')).toBe('https://volympiad.org/link-preview.png');
	expect(await content('[property="og:image:alt"]')).toContain('Virtual Olympiad');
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
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
	await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute(
		'href',
		'/'
	);
});

for (const { width, height, visible } of [
	{ width: 1280, height: 860, visible: ['Database', 'Judge', 'Arena'] },
	{ width: 1024, height: 768, visible: ['Database', 'Judge', 'Arena'] },
	{ width: 768, height: 1024, visible: ['Database', 'Judge', 'Arena'] },
	{ width: 360, height: 740, visible: ['Database', 'Judge'] }
]) {
	test(`at ${width} px the first screen names ${visible.join(', ')}, and nothing scrolls sideways`, async ({
		page
	}) => {
		await page.setViewportSize({ width, height });
		await page.goto('/');
		for (const name of visible) {
			await expect(
				page.getByRole('heading', { level: 2, name: `Virtual Olympiad ${name}` })
			).toBeInViewport({ ratio: 1 });
		}
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow).toBe(0);
	});
}

test('the theme button switches between light and dark, and the choice is kept', async ({
	page
}) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await expect(page.locator('html')).not.toHaveClass(/dark/);
	await page.getByRole('button', { name: 'Switch between light and dark' }).click();
	await expect(page.locator('html')).toHaveClass(/dark/);
	await page.reload();
	await expect(page.locator('html')).toHaveClass(/dark/);
});

test.describe('rooms open in the Arena', () => {
	const rooms = (page: Page) => page.getByTestId('open-rooms');

	/** Shows the built page at its own address, the only one the Arena answers. */
	const openLiveSite = async (page: Page, baseURL: string | undefined) => {
		await page.route('https://volympiad.org/**', async (route) => {
			const { pathname } = new URL(route.request().url());
			await route.fulfill({ response: await route.fetch({ url: `${baseURL}${pathname}` }) });
		});
		const asked = page.waitForRequest(`${ARENA}/lobby`);
		await page.goto('https://volympiad.org/');
		await asked;
		await page.waitForLoadState('networkidle');
	};
	const answer = (page: Page, body: unknown, status = 200) =>
		page.route(`${ARENA}/lobby`, (route) =>
			route.fulfill({
				status,
				json: body,
				headers: { 'access-control-allow-origin': 'https://volympiad.org' }
			})
		);

	test('are counted', async ({ page, baseURL }) => {
		await answer(page, { rooms: [{}, {}, {}], online: 7 });
		await openLiveSite(page, baseURL);
		await expect(rooms(page)).toHaveText('(3 right now)');
	});

	for (const [situation, body, status] of [
		['there are none', { rooms: [], online: 0 }, 200],
		['the game server does not answer', null, 200],
		['the Arena fails', { message: 'Internal Error' }, 500]
	] as const) {
		test(`are not mentioned when ${situation}`, async ({ page, baseURL }) => {
			await answer(page, body, status);
			await openLiveSite(page, baseURL);
			await expect(rooms(page)).toHaveCount(0);
		});
	}

	test('are not mentioned when the Arena cannot be reached, and nothing breaks', async ({
		page,
		baseURL
	}) => {
		const errors: Error[] = [];
		page.on('pageerror', (error) => errors.push(error));
		await page.route(`${ARENA}/lobby`, (route) => route.abort());
		await openLiveSite(page, baseURL);
		await expect(rooms(page)).toHaveCount(0);
		expect(errors).toEqual([]);
	});

	test('are not asked for by a local copy', async ({ page }) => {
		const asked: string[] = [];
		page.on('request', (request) => {
			if (request.url().startsWith(ARENA)) asked.push(request.url());
		});
		await page.goto('/');
		await page.waitForLoadState('networkidle');
		expect(asked).toEqual([]);
	});
});
