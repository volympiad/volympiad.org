<script lang="ts">
	/**
	 * The first problem of Euclid's Elements: on a given line, make a triangle with three equal sides. Two circles
	 * around its ends, each through the other end, meet at the third corner.
	 */
	let { class: className = '' }: { class?: string } = $props();
</script>

<svg
	viewBox="-153 -103 306 206"
	preserveAspectRatio="xMaxYMax meet"
	overflow="visible"
	aria-hidden="true"
	class={className}
>
	<path d="M-50 0H50L0 -86.6Z" fill="var(--yellow)" />
	<!-- the line stays as thick when the figure is small -->
	<g fill="none" stroke="var(--panel-figure)" stroke-width="2">
		<circle cx="-50" cy="0" r="100" vector-effect="non-scaling-stroke" />
		<circle cx="50" cy="0" r="100" vector-effect="non-scaling-stroke" />
	</g>
</svg>
