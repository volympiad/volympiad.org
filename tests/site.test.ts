import { expect, test, type Page } from '@playwright/test';

const DATABASE = 'https://db.volympiad.org';
const JUDGE = 'https://judge.volympiad.org';
const ARENA = 'https://arena.volympiad.org';

const products = [
	{
		name: 'Judge',
		url: JUDGE,
		links: {
			'Virtual Olympiad Judge': JUDGE,
			Problems: `${JUDGE}/problems`,
			Contests: `${JUDGE}/contests`,
			Mocks: `${JUDGE}/mocks`,
			'Open Judge': JUDGE
		}
	},
	{
		name: 'Arena',
		url: ARENA,
		links: {
			'Virtual Olympiad Arena': ARENA,
			// was: /#start, where nothing opens
			'Create room': `${ARENA}/?start=any`,
			'How to play': `${ARENA}/modes`,
			'Open the Arena': ARENA
		}
	},
	{
		name: 'Database',
		url: DATABASE,
		links: {
			'Virtual Olympiad Database': DATABASE,
			Contests: `${DATABASE}/competitions`,
			Search: `${DATABASE}/search`,
			'The first IMO, 1959': `${DATABASE}/contest/imo-1959`,
			'Open the Database': DATABASE
		}
	}
];

const panelOf = (page: Page, name: string) =>
	page.locator('main section').filter({ has: page.getByRole('heading', { level: 2, name }) });

test('header, footer and a panel each lead to every site', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Math contests, all in one place'
	);

	// was: the Database came first, where nothing can be solved
	const names = products.map(({ name }) => name);
	await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link')).toHaveText(names);
	await expect(page.locator('main section[data-site] h2')).toHaveText(
		names.map((name) => new RegExp(`${name}$`))
	);

	for (const { name, url, links } of products) {
		const panel = panelOf(page, `Virtual Olympiad ${name}`);
		for (const [title, href] of Object.entries(links)) {
			await expect(panel.getByRole('link', { name: title, exact: true })).toHaveAttribute(
				'href',
				href
			);
		}
		await expect(panel.getByRole('link')).toHaveCount(Object.keys(links).length);
		await expect(panel.locator('svg')).toBeVisible();
		for (const landmark of ['banner', 'contentinfo'] as const) {
			await expect(
				page.getByRole(landmark).getByRole('link', { name, exact: true })
			).toHaveAttribute('href', url);
		}
	}
});

// was: the round edge of a crescent ended in a straight line
test('the figure of the Arena is not cut at its box, which the arcs touch', async ({ page }) => {
	await page.goto('/');
	await expect(panelOf(page, 'Virtual Olympiad Arena').locator('svg')).toHaveCSS(
		'overflow',
		'visible'
	);
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the search field leads to problems that can be solved', async ({ page }) => {
		await page.route(`${JUDGE}/**`, (route) => route.fulfill({ body: 'results' }));
		await page.goto('/');
		await page.getByRole('searchbox').fill('IMO 1988 Problem 6');
		await page.getByRole('button', { name: 'Search' }).click();
		await expect(page).toHaveURL(`${JUDGE}/problems?q=IMO+1988+Problem+6`);
	});

	test('an unknown address far down gets the 404 page, and its look', async ({ page }) => {
		expect((await page.goto('/no/such/page'))?.status()).toBe(404);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
		await expect(page.getByRole('banner')).toHaveCSS('position', 'sticky');
	});

	test('no button is shown that would do nothing', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('button')).toHaveText(['Search']);
	});
});

// was: nothing on the page said that it is for somebody who takes the AMC 8
test('the contests people know lead to their pages on Judge', async ({ page }) => {
	await page.goto('/');
	const contests = page.getByRole('list', { name: 'Contests' }).getByRole('link');
	await expect(contests).toHaveText(['AMC 8', 'AMC 10', 'AMC 12', 'AIME', 'USAMO', 'IMO']);
	const hrefs = await contests.evaluateAll((all) => all.map((link) => link.getAttribute('href')));
	expect(hrefs).toEqual(
		['AMC8', 'AMC10', 'AMC12', 'AIME', 'USAMO', 'IMO'].map((slug) => `${JUDGE}/contests/${slug}`)
	);
});

test('the famous problem is typeset, credited and linked to its page', async ({ page }) => {
	await page.goto('/');
	const problem = page.getByRole('article');
	for (const name of ['IMO 1988 Problem 6', 'Open in the Database']) {
		await expect(problem.getByRole('link', { name })).toHaveAttribute(
			'href',
			`${DATABASE}/problem/imo-1988-6`
		);
	}
	await expect(problem.locator('.katex')).toHaveCount(5);
	// as the Database has it, whose page is one click away
	await expect(problem).toContainText('is a perfect square.');
	await expect(problem).toContainText('Estimated difficulty 8.3');
	// was: its subject beside it, which is a hint
	await expect(problem).not.toContainText('Number theory');
	await expect(problem).toContainText(
		'© International Mathematical Olympiad. Story: Arthur Engel, “Problem-Solving Strategies”.'
	);
});

test('it says how to contribute', async ({ page }) => {
	await page.goto('/');
	await expect(
		page.getByRole('contentinfo').getByRole('link', { name: 'Contribute' })
	).toHaveAttribute('href', `${DATABASE}/contribute`);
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
	await expect(page.getByRole('link', { name: 'Home', exact: true })).toHaveAttribute('href', '/');
});

for (const { width, height, visible } of [
	{ width: 1920, height: 1000, visible: ['Judge', 'Arena', 'Database'] },
	{ width: 1280, height: 860, visible: ['Judge', 'Arena', 'Database'] },
	{ width: 1024, height: 768, visible: ['Judge', 'Arena', 'Database'] },
	{ width: 768, height: 1024, visible: ['Judge', 'Arena', 'Database'] },
	{ width: 360, height: 740, visible: ['Judge', 'Arena'] },
	// also a desktop window of 1280 px at a zoom of 400%
	{ width: 320, height: 640, visible: ['Judge'] }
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

test('the hint in the search field can be read to its end on the narrowest phone', async ({
	page
}) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto('/');
	const field = page.getByRole('searchbox');
	// the width of a hint cannot be measured, that of the same words typed in can
	await field.fill((await field.getAttribute('placeholder')) ?? '');
	expect(await field.evaluate((input) => input.scrollWidth - input.clientWidth)).toBe(0);
});

test('the large mark leaves room for the text beside it, at every width that shows it', async ({
	page
}) => {
	await page.goto('/');
	for (const width of [768, 820, 900, 1023, 1024, 1100, 1279, 1280, 1440, 1920]) {
		await page.setViewportSize({ width, height: 900 });
		const touching = await page.evaluate(() => {
			const ROOM = 16;
			const opening = document.querySelector('main > section')!;
			const mark = opening.querySelector('svg')!;
			const lines = [...opening.querySelectorAll('h1, p, form, ul')].flatMap((element) => {
				const range = document.createRange();
				range.selectNodeContents(element);
				return [...range.getClientRects()];
			});
			return [...mark.querySelectorAll('path')].some((path) => {
				const toPath = path.getScreenCTM()!.inverse();
				return lines.some(({ right, top, bottom }) =>
					[top, bottom].some((y) =>
						path.isPointInFill(new DOMPoint(right + ROOM, y).matrixTransform(toPath))
					)
				);
			});
		});
		expect(touching, `${width} px`).toBe(false);
	}
});

const panels = (page: Page) => page.locator('main section[data-site]');

test('on a wide window the panels reach both edges, and their text stays in the column', async ({
	page
}) => {
	await page.setViewportSize({ width: 1920, height: 1000 });
	await page.goto('/');
	const [first, , last] = await panels(page).evaluateAll((all) =>
		all.map((panel) => panel.getBoundingClientRect().toJSON())
	);
	expect(first.left).toBe(0);
	expect(last.right).toBe(1920);
	const left = (name: string, level: number) =>
		page
			.getByRole('heading', { level, name })
			.evaluate((heading) => heading.getBoundingClientRect().left);
	expect(await left('Virtual Olympiad Judge', 2)).toBeCloseTo(await left('Math contests', 1), 1);
});

test('the panels have three colors, the same ones in the dark theme', async ({ page }) => {
	const colors = async (colorScheme: 'light' | 'dark') => {
		await page.emulateMedia({ colorScheme });
		await page.goto('/');
		return panels(page).evaluateAll((all) =>
			all.map((panel) =>
				[panel, panel.querySelector('div:last-child > a')!].map((element) => {
					const { backgroundColor, color } = getComputedStyle(element);
					return `${color} on ${backgroundColor}`;
				})
			)
		);
	};
	const light = await colors('light');
	expect(new Set(light.map(([panel]) => panel)).size).toBe(3);
	expect(await colors('dark')).toEqual(light);
});

test('the theme button switches between light and dark, and the choice is kept', async ({
	page
}) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await expect(page.locator('html')).not.toHaveClass(/dark/);
	await page.getByRole('button', { name: 'Toggle theme' }).click();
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

	test('are counted, with the way to them', async ({ page, baseURL }) => {
		await answer(page, { rooms: [{}, {}, {}], online: 7 });
		await openLiveSite(page, baseURL);
		await expect(rooms(page).getByRole('link', { name: '3 open rooms' })).toHaveAttribute(
			'href',
			`${ARENA}/#rooms`
		);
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
