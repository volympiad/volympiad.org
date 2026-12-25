/** The arithmetic of a scroll bar along one axis, in pixels. */

/** What a box shows of its content. */
export interface View {
	/** How much is seen at once. */
	visible: number;
	/** How much there is. */
	content: number;
	/** How much lies before what is seen. */
	before: number;
}

export interface Thumb {
	length: number;
	/** Its distance from the beginning of the track. */
	start: number;
}

/** No shorter, or it could not be grabbed in a long page. */
const MIN_LENGTH = 32;

const between = (low: number, value: number, high: number) => Math.min(high, Math.max(low, value));

/** The most that can lie before what is seen. */
export const rangeOf = ({ visible, content }: Pick<View, 'visible' | 'content'>): number =>
	Math.max(0, content - visible);

/** The thumb takes the part of the track that is seen of the content, and always leaves room to move. */
export function thumbOn(track: number, view: View): Thumb {
	const length = Math.max(
		Math.min(MIN_LENGTH, track / 2),
		(track * view.visible) / Math.max(view.visible, view.content)
	);
	const range = rangeOf(view);
	// a browser may report a place beyond the end while it bounces
	const share = range === 0 ? 0 : between(0, view.before / range, 1);
	return { length, start: share * (track - length) };
}

/** The other way around: what lies before the view once the thumb was moved to `start`. */
export function beforeAt(start: number, track: number, view: View): number {
	const room = track - thumbOn(track, view).length;
	return room <= 0 ? 0 : between(0, start / room, 1) * rangeOf(view);
}
