<script lang="ts">
	/**
	 * Euclid's proof of the theorem of Pythagoras (Elements I.47) in a picture: the altitude cuts the
	 * square on the hypotenuse into two rectangles, each as large as the square on the leg above it.
	 * Equal areas have one fill. The triangle is 3-4-5, on a hypotenuse of 100.
	 */
	let { class: className = '' }: { class?: string } = $props();
</script>

<svg
	viewBox="-49 -113 198 214"
	preserveAspectRatio="xMaxYMax meet"
	aria-hidden="true"
	class={className}
>
	<!-- on the shorter leg, and its rectangle -->
	<path d="M0 0L36 -48L-12 -84L-48 -36ZM0 0H36V100H0Z" fill="var(--panel-figure)" />
	<!-- on the longer leg, and its rectangle -->
	<path d="M36 -48L100 0L148 -64L84 -112ZM36 0H100V100H36Z" fill="#fff" />
	<path d="M0 0L36 -48L100 0Z" fill="var(--red)" />
</svg>
