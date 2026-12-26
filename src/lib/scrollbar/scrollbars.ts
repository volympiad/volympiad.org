/**
 * One scroll bar for everything that scrolls: the page, and every box in it without a mark of its own. The browser
 * does the scrolling, by wheel, keys, touch, links and search as ever; only its bar is put away (scrollbar.css) and
 * this one drawn over the content, where it takes no room. While nothing is scrolled and the pointer is not at an
 * edge, there is no bar on the page and nothing runs.
 */
import { Bar, BREADTH } from './bar.ts';
import { edgesOf, scrolls, type Axis } from './scroller.ts';

const AXES: readonly Axis[] = ['y', 'x'];
/**
 * As near to its edge the pointer brings out the bar of a box. Along the lower edge only on the bar itself: what
 * scrolls sideways may be a single line, which is to be read with the pointer on it.
 */
const REACH: Readonly<Record<Axis, number>> = { y: 40, x: BREADTH };

/** Starts drawing, once for a site. Returns what ends it. */
export function drawScrollbars(): () => void {
	const bars = new Set<Bar>();
	/** The bar under the pointer. */
	let under: Bar | null = null;
	let held: Bar | null = null;
	/** From the press of a bar until its click: nothing else learns of them. */
	let pressing = false;

	function onGone(bar: Bar): void {
		bars.delete(bar);
		if (under === bar) under = null;
		if (held === bar) held = null;
	}

	const barOf = (box: Element, axis: Axis) =>
		[...bars].find((bar) => bar.box === box && bar.axis === axis);

	function show(box: Element, axis: Axis): Bar {
		const shown = barOf(box, axis);
		if (shown) {
			shown.follow();
			shown.wake();
			return shown;
		}
		const bar = new Bar(box, axis, onGone);
		bars.add(bar);
		return bar;
	}

	function pointAt(bar: Bar | null): void {
		if (bar === under) return;
		if (under) under.near = false;
		under = bar;
		if (under) under.near = true;
	}

	/** Brings out the bars at the edges near the pointer; the nearest is under it when it touches one. */
	function lookAround(target: EventTarget | null, x: number, y: number): void {
		let nearest: Bar | null = null;
		let least = BREADTH;
		for (let box = target instanceof Element ? target : null; box; box = box.parentElement) {
			const { left, top, right, bottom } = edgesOf(box);
			if (x < left || x > right || y < top || y > bottom) continue;
			for (const axis of AXES) {
				const distance = axis === 'x' ? bottom - y : right - x;
				if (distance > REACH[axis] || !scrolls(box, axis)) continue;
				const bar = show(box, axis);
				if (distance >= least) continue;
				least = distance;
				nearest = bar;
			}
		}
		pointAt(nearest);
	}

	function onScroll({ target }: Event): void {
		const box = target instanceof Document ? target.scrollingElement : target;
		if (!(box instanceof Element)) return;
		for (const bar of bars) {
			// A box that went along with the one around it has left its bar behind. It did not when the browser scrolled only
			// to keep things where they are, because a picture above them has grown.
			if (bar.box !== box && box.contains(bar.box) && !bar.isInPlace) bar.remove();
		}
		for (const axis of AXES) {
			if (barOf(box, axis) || scrolls(box, axis)) show(box, axis);
		}
	}

	function onPointerMove(event: PointerEvent): void {
		// a menu or a message of the browser may have kept the release to itself
		if (held && event.buttons === 0) onRelease(event);
		else if (held) held.drag(event);
		// a finger scrolls the content itself, and a pressed button is about something else
		else if (event.pointerType !== 'touch' && event.buttons === 0) {
			lookAround(event.target, event.clientX, event.clientY);
		}
	}

	function onPointerDown(event: PointerEvent): void {
		if (event.pointerType === 'touch' || event.button !== 0) return;
		// the page may have moved under a pointer that rests
		lookAround(event.target, event.clientX, event.clientY);
		if (!under) return;
		pressing = true;
		held = under;
		held.grab(event);
		event.stopImmediatePropagation();
	}

	/** The press of a bar selects no text, takes no focus, follows no link and closes no dialog. */
	function onMouse(event: MouseEvent): void {
		if (!pressing) return;
		event.preventDefault();
		event.stopImmediatePropagation();
	}

	function onRelease(event: PointerEvent): void {
		if (!pressing) return;
		event.stopImmediatePropagation();
		held = null;
		// the click comes at once after the release, or not at all
		setTimeout(() => (pressing = false));
		const { clientX, clientY } = event;
		lookAround(document.elementFromPoint(clientX, clientY), clientX, clientY);
	}

	const listening = new AbortController();
	const early = { capture: true, signal: listening.signal };
	const passive = { ...early, passive: true };
	window.addEventListener('scroll', onScroll, passive);
	window.addEventListener('pointermove', onPointerMove, passive);
	window.addEventListener('pointerdown', onPointerDown, early);
	window.addEventListener('pointerup', onRelease, passive);
	window.addEventListener('pointercancel', onRelease, passive);
	for (const type of ['mousedown', 'mouseup', 'click'] as const) {
		window.addEventListener(type, onMouse, early);
	}
	document.documentElement.addEventListener(
		'pointerleave',
		() => {
			if (!held) pointAt(null);
		},
		{ signal: listening.signal }
	);
	// the edges are elsewhere in another window, and when a menu that slid in has arrived
	for (const type of ['resize', 'animationend', 'transitionend'] as const) {
		window.addEventListener(type, () => bars.forEach((bar) => bar.place()), passive);
	}

	return () => {
		listening.abort();
		bars.forEach((bar) => bar.remove());
	};
}
