<script lang="ts">
	import type { ProductId } from '$lib/siteConfig';

	/**
	 * The mark: a V and an O that overlap. Virtual Olympiad has it in three colors; a site has an ink V and an O in
	 * its own color, with the overlap left out. `onPanel` is for the panel of a site: in the color of the text on it,
	 * and in the dark theme, where the panel is dark, with the O in the site's color.
	 */
	export let of: ProductId | 'home';
	export let onPanel = false;
	let className = '';
	export { className as class };

	// The areas share their edges; the overlap reaches a little under its neighbors, so no seam shows.
	const V = 'M2 8H44L41.343 14.072A19 19 0 0 0 27.975 44.629L23 56Z';
	const O = 'M41.343 14.072A19 19 0 1 1 27.975 44.629Z';
	const OVERLAP = 'M41.343 14.072A17.86 17.86 0 0 0 27.975 44.629Q36.491 30.152 41.343 14.072Z';
	const O_COLOR = {
		home: 'fill-yellow',
		database: 'fill-yellow',
		judge: 'fill-blue',
		arena: 'fill-red'
	};
</script>

<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" class="shrink-0 {className}">
	{#if of === 'home'}<path d={OVERLAP} class="fill-red" />{/if}
	<path d={V} class={of === 'home' ? 'fill-blue' : undefined} />
	<path d={O} class={onPanel ? 'dark:fill-site' : O_COLOR[of]} />
</svg>
