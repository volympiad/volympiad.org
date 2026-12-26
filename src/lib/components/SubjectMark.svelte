<script lang="ts">
	import type { SubjectId } from '#lib/siteConfig.ts';

	/**
	 * The shape and color of a subject, the same on all sites. It always stands beside the subject's
	 * name, as high as a capital letter.
	 */
	let { subject }: { subject: SubjectId } = $props();

	const COLORS: Record<SubjectId, string> = {
		algebra: 'text-topic-algebra',
		geometry: 'text-topic-geometry',
		combinatorics: 'text-topic-combinatorics',
		'number-theory': 'text-topic-number-theory'
	};
</script>

<svg
	viewBox="0 0 16 16"
	fill="currentColor"
	aria-hidden="true"
	class="inline-block h-[0.75em] w-[0.75em] shrink-0 {COLORS[subject]}"
>
	{#if subject === 'algebra'}
		<path d="M1.5 2.5h13v13h-13z" />
	{:else if subject === 'geometry'}
		<path d="M8 1.5l8 14H0z" />
	{:else if subject === 'combinatorics'}
		<!-- yellow alone is hardly seen on white, so it has a line around it -->
		<circle cx="8" cy="8.5" r="7" stroke="var(--yellow-edge)" vector-effect="non-scaling-stroke" />
	{:else}
		<path d="M8 .5l8 8-8 8-8-8z" />
	{/if}
</svg>
