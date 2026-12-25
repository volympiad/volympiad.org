/** What the page says about a box that scrolls. */
import { rangeOf, type View } from './geometry.ts';

export type Axis = 'x' | 'y';

export interface Edges {
	left: number;
	top: number;
	right: number;
	bottom: number;
}

/** The box that scrolls the page itself. */
export const isPage = (box: Element): boolean => box === document.scrollingElement;

const extentOf = (box: Element, axis: Axis) =>
	axis === 'x'
		? { visible: box.clientWidth, content: box.scrollWidth }
		: { visible: box.clientHeight, content: box.scrollHeight };

const overflowOf = (box: Element, axis: Axis): string =>
	getComputedStyle(box)[axis === 'x' ? 'overflowX' : 'overflowY'];

function letsScroll(box: Element, axis: Axis): boolean {
	const own = overflowOf(box, axis);
	if (!isPage(box)) {
		// Firefox calls a text area "visible" that it lets scroll
		return own === 'auto' || own === 'scroll' || box instanceof HTMLTextAreaElement;
	}
	// the window takes over what <body> says when <html> says nothing: so a dialog stops the page
	const ofPage = own === 'visible' ? overflowOf(document.body, axis) : own;
	return ofPage !== 'hidden' && ofPage !== 'clip';
}

/** Whether the reader can scroll `box` along `axis`, and scrollbar.css has put away the browser's bar for it. */
export function scrolls(box: Element, axis: Axis): boolean {
	return (
		// widths are rounded: a single pixel is nothing to scroll
		rangeOf(extentOf(box, axis)) > 1 &&
		letsScroll(box, axis) &&
		getComputedStyle(box).getPropertyValue('scrollbar-width') === 'none'
	);
}

/**
 * Whether `box` begins at its end, as a chat does (`column-reverse`) and a text from right to left: then its place
 * is 0 at that end and negative before it.
 */
export function isReversed(box: Element, axis: Axis): boolean {
	const { direction, display, flexDirection } = getComputedStyle(box);
	if (axis === 'x') return direction === 'rtl';
	return display.endsWith('flex') && flexDirection === 'column-reverse';
}

export function viewOf(box: Element, axis: Axis, reversed: boolean): View {
	const extent = extentOf(box, axis);
	const place = axis === 'x' ? box.scrollLeft : box.scrollTop;
	return { ...extent, before: reversed ? rangeOf(extent) + place : place };
}

export function scrollTo(box: Element, axis: Axis, reversed: boolean, before: number): void {
	const place = reversed ? before - rangeOf(extentOf(box, axis)) : before;
	// not smoothly, whatever the page prefers: it is to stay under the hand
	box.scrollTo({ [axis === 'x' ? 'left' : 'top']: place, behavior: 'instant' });
}

/** Where the content of `box` is seen in the window: the box without its borders. */
export function edgesOf(box: Element): Edges {
	const outer = isPage(box) ? { left: 0, top: 0 } : box.getBoundingClientRect();
	const [left, top] = [outer.left + box.clientLeft, outer.top + box.clientTop];
	return { left, top, right: left + box.clientWidth, bottom: top + box.clientHeight };
}

/**
 * What the boxes around `box` leave of it to be seen, and how high it is stacked: as high as the outermost thing
 * with a z-index that it stands in.
 */
export function surroundingsOf(box: Element): { seen: Edges; zIndex: string } {
	const seen = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
	let zIndex = 'auto';
	let clipped = true;
	for (let at: Element | null = box; at && at !== document.body; at = at.parentElement) {
		const style = getComputedStyle(at);
		if (at !== box && clipped && `${style.overflowX}${style.overflowY}` !== 'visiblevisible') {
			const edges = edgesOf(at);
			seen.left = Math.max(seen.left, edges.left);
			seen.top = Math.max(seen.top, edges.top);
			seen.right = Math.min(seen.right, edges.right);
			seen.bottom = Math.min(seen.bottom, edges.bottom);
		}
		// what is fixed to the window is not clipped by what it stands in
		if (style.position === 'fixed') clipped = false;
		if (style.zIndex !== 'auto') zIndex = style.zIndex;
	}
	return { seen, zIndex };
}
