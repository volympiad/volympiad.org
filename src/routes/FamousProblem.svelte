<script lang="ts">
	import SubjectMark from '#lib/components/SubjectMark.svelte';
	import { subjects } from '#lib/siteConfig.ts';
	import type { PageData } from './$types';

	let { problem }: { problem: PageData['famousProblem'] } = $props();
</script>

<article>
	<h3 class="title-item">
		<a href={problem.href} class="underline-offset-4 hover:underline">{problem.title}</a>
	</h3>
	<div class="problem-text mt-3">{@html problem.html}</div>
	<p class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
		<span class="flex items-center gap-1.5">
			<SubjectMark subject={problem.subject} />{subjects[problem.subject].name}
		</span>
		<span>Difficulty {problem.difficulty} out of 10 (an estimate)</span>
		<a href={problem.href} class="text-link">Read it in the Database</a>
	</p>
	<p class="mt-1.5 text-xs text-muted-foreground">{problem.credit}</p>
</article>

<style>
	/* in the letters of its formulas, about 70 to a line */
	.problem-text {
		max-width: 36em;
		font-family: var(--font-math);
		font-size: 1.125rem;
		line-height: 1.6;
	}
	.problem-text :global(.katex) {
		font-size: 1em;
	}
	.problem-text :global(.katex-display) {
		margin-block: 0.75rem;
	}
</style>
