<script lang="ts" module>
	/** The color of each main subject as a text color, so that `bg-current` and `fill-current` take it too. */
	const COLORS: Record<string, string> = {
		algebra: 'text-topic-algebra',
		combinatorics: 'text-topic-combinatorics',
		geometry: 'text-topic-geometry',
		'number-theory': 'text-topic-number-theory'
	};

	/** The main subject a topic belongs to, from its slug `geometry/trigonometry`, or `null`. */
	export function mainSubject(topicSlug: string | null | undefined): string | null {
		const subject = topicSlug?.split('/')[0] ?? '';
		return subject in COLORS ? subject : null;
	}

	/** For the parts of a chart, beside the name of the subject; every other subject is gray. */
	export const subjectColor = (topicSlug: string | null | undefined): string =>
		COLORS[mainSubject(topicSlug) ?? ''] ?? 'text-muted-foreground';
</script>

<script lang="ts">
	import { cn } from '#lib/utils.js';

	/**
	 * The shape and color of a subject: red square, yellow circle, green triangle, blue diamond, and a gray ring for
	 * every other. It stands beside the name of the subject or topic; where there is no room for the name, `label`
	 * says it. As high as a capital letter, on the line of the text. On a colored ground pass `class="text-inherit"`.
	 */
	let {
		topic,
		label,
		class: className
	}: {
		/** Slug of a subject or of a topic below it. */
		topic: string | null | undefined;
		label?: string;
		class?: string;
	} = $props();

	const subject = $derived(mainSubject(topic));
</script>

<svg
	viewBox="0 0 16 16"
	fill="currentColor"
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
	data-subject={subject ?? 'other'}
	class={cn('inline-block size-[0.75em] shrink-0', subjectColor(topic), className)}
>
	{#if label}<title>{label}</title>{/if}
	{#if subject === 'algebra'}
		<path d="M1.5 2.5h13v13h-13z" />
	{:else if subject === 'geometry'}
		<path d="M8 1.5l8 14H0z" />
	{:else if subject === 'combinatorics'}
		<circle cx="8" cy="8.5" r="7" />
		<!-- yellow alone is hardly seen on white; the line is as thin on a large circle -->
		<circle
			cx="8"
			cy="8.5"
			r="7"
			fill="none"
			stroke="var(--yellow-edge)"
			vector-effect="non-scaling-stroke"
		/>
	{:else if subject === 'number-theory'}
		<path d="M8 .5l8 8-8 8-8-8z" />
	{:else}
		<circle cx="8" cy="9" r="5.75" fill="none" stroke="currentColor" stroke-width="1.75" />
	{/if}
</svg>
