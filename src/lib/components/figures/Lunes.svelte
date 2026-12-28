<script lang="ts">
	/**
	 * The lunes of Hippocrates, drawn to measure on a triangle with sides 60, 80 and 100: a half circle on each side,
	 * all three on the same side of the longest. The two crescents together are exactly as large as the triangle.
	 * The arcs touch the view box, so what rounding to whole pixels puts outside it is drawn as well.
	 */
	let { class: className = '' }: { class?: string } = $props();
</script>

<svg
	viewBox="-12 -64 120 64"
	preserveAspectRatio="xMaxYMax meet"
	overflow="visible"
	aria-hidden="true"
	class={className}
>
	<path d="M0 0A30 30 0 0 1 36 -48A50 50 0 0 0 0 0Z" fill="var(--panel-figure)" />
	<path d="M36 -48A40 40 0 0 1 100 0A50 50 0 0 0 36 -48Z" fill="var(--panel-figure)" />
	<path d="M0 0L36 -48L100 0Z" fill="var(--yellow)" />
</svg>
