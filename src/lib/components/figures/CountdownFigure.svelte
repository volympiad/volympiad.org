<script lang="ts">
	import type { Problem } from '$lib/problem';
	import Figure from './Figure.svelte';

	export let problem: Problem;

	/** Three points are given, so the room is at question 4. */
	const scoreboard = [
		{ player: 'Ada', points: 2 },
		{ player: 'Bob', points: 1 },
		{ player: 'Cy', points: 0 },
		{ player: 'Dee', points: 0 }
	];
</script>

<Figure number={3}>
	<div class="grid gap-x-10 gap-y-7 sm:grid-cols-[1fr_10rem]">
		<div>
			<p class="flex items-baseline justify-between border-b pb-2">
				<span class="font-serif text-lg font-bold">Question 4</span>
				<span class="text-sm tabular-nums text-muted-foreground">31 seconds left</span>
			</p>
			<div class="problem-text mt-3">{@html problem.html}</div>
			<div class="mt-4 flex gap-2 text-sm">
				<span
					class="flex h-10 flex-1 items-center rounded-md border border-input px-3 text-muted-foreground"
					>Your answer</span
				>
				<span
					class="flex h-10 items-center rounded-md bg-primary px-5 font-medium text-primary-foreground"
					>Buzz</span
				>
			</div>
		</div>
		<table class="w-full self-start border-y border-foreground">
			<thead class="border-b border-foreground text-left text-sm">
				<tr>
					<th class="px-0 py-1.5 font-medium">Player</th>
					<th class="px-0 py-1.5 text-right font-medium">Points</th>
				</tr>
			</thead>
			<tbody>
				{#each scoreboard as { player, points }}
					<tr>
						<td class="px-0 py-1">{player}</td>
						<td class="px-0 py-1 text-right tabular-nums">{points}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<svelte:fragment slot="caption">
		A game of Countdown between four friends. The first to three points wins.
	</svelte:fragment>
</Figure>
