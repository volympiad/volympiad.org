<script lang="ts">
	import { cn } from '#lib/utils.js';

	/**
	 * The mark: a V and an O that overlap. Virtual Olympiad has it in three colors; a site has an ink V and an O in
	 * its own color, with the overlap left out. `mono` draws it in the color of the text around it, for a colored
	 * ground. The same file on every site, so it draws all four.
	 */
	let {
		of,
		mono = false,
		class: className
	}: { of: 'home' | 'database' | 'judge' | 'arena'; mono?: boolean; class?: string } = $props();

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

<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" class={cn('shrink-0', className)}>
	{#if mono}
		<path d={V + O} />
	{:else}
		{#if of === 'home'}<path d={OVERLAP} class="fill-red" />{/if}
		<path d={V} class={of === 'home' ? 'fill-blue' : undefined} />
		<path d={O} class={O_COLOR[of]} />
	{/if}
</svg>
