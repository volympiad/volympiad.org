<script lang="ts">
	/** The mark of Virtual Olympiad: a blue V and a yellow O that overlap in red. */
	let { class: className = '' }: { class?: string } = $props();
</script>

<!-- The areas share their edges; the overlap reaches a little under its neighbors, so no seam shows. -->
<svg viewBox="0 0 64 64" aria-hidden="true" class="shrink-0 {className}">
	<path
		d="M41.343 14.072A17.86 17.86 0 0 0 27.975 44.629Q36.491 30.152 41.343 14.072Z"
		class="fill-red"
	/>
	<path d="M2 8H44L41.343 14.072A19 19 0 0 0 27.975 44.629L23 56Z" class="fill-blue" />
	<path d="M41.343 14.072A19 19 0 1 1 27.975 44.629Z" class="fill-yellow" />
</svg>
