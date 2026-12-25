<script lang="ts">
	import type { Problem, Topic } from '$lib/problem';

	export let problem: Problem;

	/** The same colors on all the sites. */
	const topicColors: Record<Topic, string> = {
		Algebra: 'bg-[#b8473d]',
		Combinatorics: 'bg-[#b98a1f]',
		Geometry: 'bg-[#3a7d5a]',
		'Number theory': 'bg-[#356fa3]'
	};
</script>

<p class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
	<span class="flex items-center gap-2">
		<span class="h-2.5 w-2.5 rounded-full {topicColors[problem.topic]}"></span>
		{problem.topic}
	</span>
	<span>Difficulty {problem.difficulty}</span>
</p>
