<script lang="ts">
	import type { ProductId } from '$lib/siteConfig';

	/**
	 * The mark of a site, in the color of the text around it: the rotated delta alone for Virtual
	 * Olympiad, in the braces of a set for the Database, in the box of a final answer for Judge, in a
	 * ring for the Arena.
	 */
	export let of: ProductId | 'home';
	let className = '';
	export { className as class };

	const BRACE =
		'M13 7C7.5 7 8.5 12 8.5 18C8.5 26 8 30 2.5 32C8 34 8.5 38 8.5 46C8.5 52 7.5 57 13 57';
	const SCALE = { home: 1.32, database: 0.74, judge: 0.92, arena: 0.9 };
</script>

<svg
	viewBox="0 0 64 64"
	fill="none"
	stroke="currentColor"
	stroke-width="3.4"
	aria-hidden="true"
	class="shrink-0 {className}"
>
	{#if of === 'database'}
		<path d={BRACE} /><path d={BRACE} transform="matrix(-1 0 0 1 64 0)" />
	{:else if of === 'judge'}
		<rect x="2.7" y="8.7" width="58.6" height="46.6" />
	{:else if of === 'arena'}
		<circle cx="32" cy="32" r="29.3" />
	{/if}
	<path
		stroke="none"
		fill="currentColor"
		fill-rule="evenodd"
		transform="translate(32 32) scale({SCALE[of]}) translate(-32 -32)"
		d="M38.67 18.95C35.97 19.19,33.56 20.06,31.15 21.65C28.61 23.33,26.8 25.43,22.14 32.16C18.27 37.74,17.22 38.88,15.56 39.3C12.94 39.98,10.91 37.59,11 33.95C11.05 31.89,11.75 30.64,14.08 28.38C16.13 26.4,16.53 25.96,16.89 25.23C18.49 21.98,13.81 20.02,11.46 22.96C7.37 28.04,8.53 39.37,13.31 41.09C16.18 42.12,18.57 40.9,22.58 36.34C23.97 34.77,24.47 34.22,25.57 33.11C27.07 31.61,26.98 31.63,27.2 32.71C29.02 41.76,37.02 46.9,45.8 44.67C55.28 42.27,58.19 31.01,51.2 23.83C47.72 20.26,43.27 18.53,38.67 18.95M40.56 24.66C36.07 25.05,32.66 26.54,29.24 29.6C28.54 30.23,28.52 30.27,28.64 30.87C29.9 37.07,35.05 40.02,43.3 39.26C55.71 38.12,56.4 26.13,44.14 24.76C43.42 24.68,41.1 24.62,40.56 24.66"
	/>
</svg>
