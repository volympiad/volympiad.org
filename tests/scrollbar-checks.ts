/**
 * What every site proves of its scroll bar. The same file in the `tests/` of each; which pages and boxes are tried
 * is in the tests beside it.
 */
import { expect, type Locator, type Page } from '@playwright/test';

interface Box {
	left: number;
	top: number;
	right: number;
	bottom: number;
}
interface Drawn {
	axis: string;
	isNear: boolean;
	/** The part of the edge that can be pressed. */
	strip: Box;
	thumb: Box;
}

const IDLE = { width: 6, margin: 3 };
const NEAR = { width: 10, margin: 2 };
const INSET = 2;

/** The bars on the page now. */
export const barsOf = (page: Page): Promise<Drawn[]> =>
	page.locator('.vo-scrollbar').evaluateAll((bars) => {
		const boxOf = (element: Element) => {
			const { left, top, right, bottom } = element.getBoundingClientRect();
			return { left, top, right, bottom };
		};
		return bars.map((bar) => ({
			axis: bar.getAttribute('data-axis')!,
			isNear: bar.hasAttribute('data-near'),
			strip: boxOf(bar),
			thumb: boxOf(bar.firstElementChild!)
		}));
	});

const placeOf = (page: Page) =>
	page.evaluate(() => {
		const { scrollTop, scrollHeight, clientHeight, clientWidth } = document.documentElement;
		return { scrollTop, scrollHeight, clientHeight, clientWidth, innerWidth };
	});
const scrollTopOf = async (page: Page) => (await placeOf(page)).scrollTop;

/** The bar the pointer is on, in its full width. */
async function nearBar(page: Page): Promise<Drawn> {
	await expect(page.locator('.vo-scrollbar[data-near]')).toHaveCount(1);
	const thickness = async () => {
		const { axis, thumb } = (await barsOf(page)).find(({ isNear }) => isNear)!;
		return axis === 'y' ? thumb.right - thumb.left : thumb.bottom - thumb.top;
	};
	await expect.poll(thickness).toBe(NEAR.width);
	return (await barsOf(page)).find(({ isNear }) => isNear)!;
}

/** Until nothing moves: a wheel and the keys scroll smoothly. */
async function atRest(page: Page): Promise<void> {
	let last = -1;
	await expect
		.poll(async () => {
			const before = last;
			last = await scrollTopOf(page);
			return last === before;
		})
		.toBe(true);
}

/** On a page that is open, longer than its window, and at its beginning. */
export async function provePageBar(page: Page): Promise<void> {
	const bars = page.locator('.vo-scrollbar');
	const { width, height } = page.viewportSize()!;
	const { scrollHeight, clientWidth } = await placeOf(page);
	const track = height - 2 * INSET;
	const range = scrollHeight - height;
	const length = Math.max(32, (track * height) / scrollHeight);
	/** Where the thumb begins for a place of the page. */
	const startAt = (scrollTop: number) => INSET + (scrollTop / range) * (track - length);

	await page.mouse.move(width / 2, height - 5);
	await expect(bars, 'nothing is drawn while nothing moves').toHaveCount(0);
	expect(clientWidth, 'no bar takes room').toBe(width);

	// the wheel: a thin thumb as long as the window is in the page, and at its place
	await page.mouse.wheel(0, 200);
	await expect.poll(() => scrollTopOf(page)).toBeGreaterThan(100);
	await atRest(page);
	await page.mouse.wheel(0, 1);
	await expect(bars).toHaveCount(1);
	const [idle] = await barsOf(page);
	expect(idle!.thumb.right).toBeCloseTo(width - IDLE.margin, 1);
	expect(idle!.thumb.right - idle!.thumb.left).toBeCloseTo(IDLE.width, 1);
	expect(idle!.thumb.bottom - idle!.thumb.top).toBeCloseTo(length, 0);
	await expect(bars, 'it fades').toHaveCount(0);

	// the pointer at the edge: it comes back, wide, and stays
	await page.mouse.move(width - 5, height - 5);
	const near = await nearBar(page);
	expect(near.thumb.right).toBeCloseTo(width - NEAR.margin, 1);
	expect(near.thumb.top).toBeCloseTo(startAt(await scrollTopOf(page)), 0);

	// the thumb is dragged, and stays under the hand beside the bar
	const grip = (near.thumb.top + near.thumb.bottom) / 2;
	await page.mouse.move(width - 5, grip);
	await page.mouse.down();
	await page.mouse.move(width - 200, height - 1, { steps: 3 });
	await expect.poll(() => scrollTopOf(page)).toBeCloseTo(range, -1);
	await page.mouse.move(width - 200, 1, { steps: 3 });
	await expect.poll(() => scrollTopOf(page)).toBe(0);
	await page.mouse.up();
	expect(await page.evaluate(() => String(getSelection())), 'no text is selected').toBe('');

	// a menu of the browser keeps the release to itself: the first movement without a button lets go
	await page.mouse.move(width - 5, INSET + length / 2);
	await page.mouse.down();
	await page.evaluate(() => {
		document.body.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, buttons: 0 }));
	});
	await page.mouse.move(width - 200, height - 1, { steps: 3 });
	expect(await scrollTopOf(page), 'the thumb is no longer held').toBe(0);
	await page.mouse.up();

	// the track is pressed below the thumb: the thumb goes there, by its middle
	const at = Math.round((INSET + length + height) / 2);
	await page.mouse.click(width - 5, at);
	const pressed = await nearBar(page);
	const middle = Math.min(at, height - INSET - length / 2);
	expect((pressed.thumb.top + pressed.thumb.bottom) / 2).toBeCloseTo(middle, -0.5);

	// keys are the browser's own, and the bar follows
	await page.mouse.move(width / 2, height - 5);
	await page.keyboard.press('Home');
	await expect.poll(() => scrollTopOf(page)).toBe(0);
	await page.keyboard.press('Space');
	await expect.poll(() => scrollTopOf(page)).toBeGreaterThan(Math.min(range, height / 2) - 5);
	await page.keyboard.press('End');
	await expect.poll(() => scrollTopOf(page)).toBeCloseTo(range, -0.5);
	await atRest(page);
	expect((await barsOf(page))[0]!.thumb.bottom).toBeCloseTo(height - INSET, 0);
	await page.keyboard.press('Home');
	await expect(bars).toHaveCount(0);
}

/** On a box that scrolls along `axis`: its bar lies on its edge, and moves it and not the page. */
export async function proveBoxBar(page: Page, box: Locator, axis: 'x' | 'y'): Promise<void> {
	// a menu slides in, and has its edges after that
	await box.evaluate((element) =>
		Promise.all(
			document
				.getAnimations()
				.filter(({ effect }) => (effect as KeyframeEffect).target?.contains(element))
				.map(({ finished }) => finished)
		).then(() => {})
	);
	await box.evaluate((element) => element.scrollIntoView({ block: 'center' }));
	await atRest(page);
	const share = () =>
		box.evaluate((element, axis) => {
			const place = axis === 'x' ? element.scrollLeft : element.scrollTop;
			const range =
				axis === 'x'
					? element.scrollWidth - element.clientWidth
					: element.scrollHeight - element.clientHeight;
			const isReversed =
				axis === 'x'
					? getComputedStyle(element).direction === 'rtl'
					: getComputedStyle(element).flexDirection === 'column-reverse';
			return (isReversed ? range + place : place) / range;
		}, axis);
	const edges = await box.evaluate((element) => {
		const { left, top } = element.getBoundingClientRect();
		const [x, y] = [left + element.clientLeft, top + element.clientTop];
		return { left: x, top: y, right: x + element.clientWidth, bottom: y + element.clientHeight };
	});
	const pageAt = await scrollTopOf(page);
	/** A point on the strip, a share of the way along it. */
	const on = (along: number): [number, number] =>
		axis === 'x'
			? [edges.left + 3 + along * (edges.right - edges.left - 6), edges.bottom - 5]
			: [edges.right - 5, edges.top + 3 + along * (edges.bottom - edges.top - 6)];

	await page.mouse.move(...on(0.5));
	const bar = await nearBar(page);
	expect(bar.axis).toBe(axis);
	if (axis === 'x') expect(bar.strip.bottom).toBeCloseTo(edges.bottom, 0);
	else expect(bar.strip.right).toBeCloseTo(edges.right, 0);

	await page.mouse.down();
	await page.mouse.move(...on(1), { steps: 3 });
	await expect.poll(share).toBeCloseTo(1, 1);
	await page.mouse.move(...on(0), { steps: 3 });
	await expect.poll(share).toBeCloseTo(0, 1);
	await page.mouse.up();
	expect(await scrollTopOf(page), 'the page stays').toBe(pageAt);
}

/** On a box that scrolls down: a bar that was drawn while the box was sliding is on its edge when it has arrived. */
export async function proveBarArrives(page: Page, box: Locator): Promise<void> {
	const AWAY = 100;
	const edgeOf = () => box.evaluate((element) => element.getBoundingClientRect().right);
	const { top, bottom } = await box.evaluate((element) => element.getBoundingClientRect());
	const edge = await edgeOf();
	await page.mouse.move(edge - 2 * AWAY, (top + bottom) / 2);
	await expect(page.locator('.vo-scrollbar')).toHaveCount(0);
	await box.evaluate((element: HTMLElement, away) => {
		element.style.transform = `translateX(-${away}px)`;
	}, AWAY);
	await page.mouse.move(edge - AWAY - 5, (top + bottom) / 2);
	expect((await nearBar(page)).strip.right).toBeCloseTo(edge - AWAY, -0.5);
	await box.evaluate((element: HTMLElement) => {
		element.style.transition = 'transform 200ms';
		element.style.transform = 'translateX(0px)';
	});
	await expect.poll(edgeOf).toBeCloseTo(edge, 1);
	const strip = async () => (await barsOf(page)).find(({ axis }) => axis === 'y')?.strip.right;
	await expect.poll(strip, { timeout: 2_000 }).toBeCloseTo(edge, -0.5);
}

/** The page at `path`, longer than its window, is as wide when it first shows as with its scripts: nothing jumps. */
export async function proveNothingJumps(page: Page, path: string): Promise<void> {
	const { width, height } = page.viewportSize()!;
	const frame = () =>
		page
			.locator('body header .container')
			.first()
			.evaluate((element) => {
				const { left, right } = element.getBoundingClientRect();
				return { left, right, page: document.documentElement.clientWidth };
			});
	let release = () => {};
	const held = new Promise<void>((resolve) => (release = resolve));
	await page.route('**/*.js', async (route) => {
		await held;
		await route.continue();
	});
	await page.goto(path, { waitUntil: 'commit' });
	// until its styles are there the page has another width, which nobody sees
	await page.waitForFunction(
		() => performance.getEntriesByName('first-contentful-paint').length > 0
	);
	const before = await frame();
	expect(before.page).toBe(width);
	release();
	// the script has started when there is a bar at the edge
	await expect(async () => {
		await page.mouse.move(width - 20, height / 2);
		await page.mouse.move(width - 5, height / 2);
		await expect(page.locator('.vo-scrollbar')).toHaveCount(1, { timeout: 100 });
	}).toPass();
	expect(await frame()).toEqual(before);
	await page.unroute('**/*.js');
}

/**
 * Where this bar is not drawn - without scripts, with forced colors - the browser's own is there, as on a page
 * without styles. Whether that one takes room is for the system to say: on a Mac without a mouse it does not.
 */
export async function proveNativeBarStays(page: Page, path: string): Promise<void> {
	const { width, height } = page.viewportSize()!;
	for (const options of [{ javaScriptEnabled: false }, { forcedColors: 'active' as const }]) {
		const context = await page
			.context()
			.browser()!
			.newContext({ viewport: { width, height }, ...options });
		const bare = await context.newPage();
		await bare.setContent('<div style="height: 200vh"></div>');
		const { clientWidth } = await placeOf(bare);
		const other = await context.newPage();
		await other.goto(new URL(path, page.url()).href);
		await other.mouse.move(width / 2, height - 5);
		await other.mouse.wheel(0, 100);
		await expect.poll(() => scrollTopOf(other)).toBeGreaterThan(0);
		expect((await placeOf(other)).clientWidth).toBe(clientWidth);
		await expect(other.locator('html')).toHaveCSS('scrollbar-width', 'auto');
		await expect(other.locator('.vo-scrollbar')).toHaveCount(0);
		await context.close();
	}
}
