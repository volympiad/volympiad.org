import { beforeAt, thumbOn, type Thumb } from './geometry.ts';
import {
	edgesOf,
	isPage,
	isReversed,
	scrolls,
	scrollTo,
	surroundingsOf,
	viewOf,
	type Axis,
	type Edges
} from './scroller.ts';

/** From the edge of the box to the far side of a thumb at its widest (scrollbar.css): what is seen can be pressed. */
export const BREADTH = 12;
/** The track ends this far from the corners of the box. */
const INSET = 2;
/** The corner in which the browser draws the handle that makes a text area larger. */
const CORNER = 16;
/** How long the bar stays after the last movement, and how long it takes to fade, in milliseconds. */
const STAY = 1000;
const FADE = 300;

/** The bar of one box along one axis. It is on the page from the moment it is needed until it has faded. */
export class Bar {
	readonly box: Element;
	readonly axis: Axis;
	readonly #onGone: (bar: Bar) => void;
	readonly #node = document.createElement('div');
	readonly #thumb = document.createElement('div');
	readonly #fading: Animation;
	readonly #watch = new ResizeObserver(() => this.place());
	/** Where the box began when the bar was put on it. */
	#corner: Pick<Edges, 'left' | 'top'> = { left: 0, top: 0 };
	#reversed = false;
	#trackFrom = 0;
	#track = 0;
	#drawn: Thumb = { length: 0, start: 0 };
	/** Where on the thumb it was grabbed. */
	#grip = 0;

	constructor(box: Element, axis: Axis, onGone: (bar: Bar) => void) {
		this.box = box;
		this.axis = axis;
		this.#onGone = onGone;
		this.#node.className = 'vo-scrollbar';
		this.#node.dataset.axis = axis;
		// a picture of the place: those who do not see it have the box itself, which the browser scrolls
		this.#node.ariaHidden = 'true';
		this.#node.append(this.#thumb);
		// after everything else, so that it lies over a dialog that is open and under what opens later
		document.body.append(this.#node);
		this.#fading = this.#node.animate(
			[{ opacity: 1 }, { opacity: 1, offset: STAY / (STAY + FADE) }, { opacity: 0 }],
			STAY + FADE
		);
		this.#fading.onfinish = () => this.remove();
		this.place();
		// the size of <body> is the length of the page; a box that is taken away has none
		this.#watch.observe(box);
		this.#watch.observe(document.body);
	}

	/** Puts the bar on the edge of its box, wherever that is now. */
	place(): void {
		const { box, axis } = this;
		if (!scrolls(box, axis)) return this.remove();
		this.#reversed = isReversed(box, axis);
		const edges = edgesOf(box);
		this.#corner = edges;
		const { seen, zIndex } = surroundingsOf(box);
		// the corner belongs to the handle, or to the other bar
		const taken =
			scrolls(box, axis === 'x' ? 'y' : 'x') || getComputedStyle(box).resize !== 'none'
				? CORNER
				: 0;
		const at =
			axis === 'x'
				? {
						left: edges.left + INSET,
						top: edges.bottom - BREADTH,
						right: edges.right - INSET - taken,
						bottom: edges.bottom
					}
				: {
						left: edges.right - BREADTH,
						top: edges.top + INSET,
						right: edges.right,
						bottom: edges.bottom - INSET - taken
					};
		this.#trackFrom = axis === 'x' ? at.left : at.top;
		this.#track = axis === 'x' ? at.right - at.left : at.bottom - at.top;
		Object.assign(this.#node.style, {
			left: `${at.left}px`,
			top: `${at.top}px`,
			width: `${at.right - at.left}px`,
			height: `${at.bottom - at.top}px`,
			zIndex: isPage(box) ? '2147483647' : zIndex,
			clipPath: `inset(${[
				seen.top - at.top,
				at.right - seen.right,
				at.bottom - seen.bottom,
				seen.left - at.left
			]
				.map((cut) => `${Math.max(0, cut)}px`)
				.join(' ')})`
		});
		this.follow();
	}

	/** Whether the box still begins there, to the pixel. A change of its size puts the bar on it anew by itself. */
	get isInPlace(): boolean {
		const { left, top } = edgesOf(this.box);
		return Math.abs(left - this.#corner.left) < 1 && Math.abs(top - this.#corner.top) < 1;
	}

	/** Moves the thumb to where the box has been scrolled. */
	follow(): void {
		const { length, start } = thumbOn(this.#track, viewOf(this.box, this.axis, this.#reversed));
		if (length !== this.#drawn.length) {
			this.#thumb.style[this.axis === 'x' ? 'width' : 'height'] = `${length}px`;
		}
		this.#thumb.style.transform =
			this.axis === 'x' ? `translateX(${start}px)` : `translateY(${start}px)`;
		this.#drawn = { length, start };
	}

	/** Something moved: the bar is shown in full, and the time until it fades begins again. */
	wake(): void {
		this.#fading.currentTime = 0;
	}

	/** Under the pointer the bar is wider, and does not fade. */
	set near(near: boolean) {
		this.#node.toggleAttribute('data-near', near);
		if (!isPage(this.box)) this.box.toggleAttribute('data-under-scrollbar', near);
		this.wake();
		if (near) this.#fading.pause();
		else this.#fading.play();
	}

	/** Takes the thumb where it was touched; the track gives it to the hand by its middle. */
	grab(event: PointerEvent): void {
		const at = this.#along(event);
		const { start, length } = this.#drawn;
		const onThumb = at >= start && at <= start + length;
		this.#grip = onThumb ? at - start : length / 2;
		this.#node.setPointerCapture(event.pointerId);
		if (!onThumb) this.drag(event);
	}

	drag(event: PointerEvent): void {
		const view = viewOf(this.box, this.axis, this.#reversed);
		const before = beforeAt(this.#along(event) - this.#grip, this.#track, view);
		scrollTo(this.box, this.axis, this.#reversed, before);
	}

	remove(): void {
		this.#watch.disconnect();
		this.#fading.cancel();
		this.#node.remove();
		this.box.removeAttribute('data-under-scrollbar');
		this.#onGone(this);
	}

	#along({ clientX, clientY }: PointerEvent): number {
		return (this.axis === 'x' ? clientX : clientY) - this.#trackFrom;
	}
}
