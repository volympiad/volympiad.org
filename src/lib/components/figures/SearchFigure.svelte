<script lang="ts">
	import ProblemMeta from '$lib/components/ProblemMeta.svelte';
	import type { Problem } from '$lib/problem';
	import Figure from './Figure.svelte';

	export let results: Problem[];

	const filters = ['IMO', '1990 to 2020', 'Difficulty 6 to 8'];
</script>

<Figure number={1}>
	<div class="flex gap-2 text-sm">
		<span
			class="flex h-10 flex-1 items-center rounded-md border border-input px-3 text-muted-foreground"
			>Contest, topic or words</span
		>
		<span
			class="flex h-10 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground"
			>Search</span
		>
	</div>
	<p class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
		{#each filters as filter}
			<span>{filter}</span>
		{/each}
	</p>
	{#each results as problem (problem.title)}
		<div class="mt-5 border-t pt-5">
			<p class="font-serif text-lg font-bold">{problem.title}</p>
			<div class="problem-text my-2.5">{@html problem.html}</div>
			<ProblemMeta {problem} />
		</div>
	{/each}
	<svelte:fragment slot="caption">
		Searching the Database for IMO problems from 1990 to 2020.
	</svelte:fragment>
</Figure>
