<script lang="ts">
	import type { Problem } from '$lib/problem';
	import Figure from './Figure.svelte';

	export let problem: Problem;

	/** Problems solved a day, one string a week, up to today: the last twelve days have some. */
	const weeks = [
		'1001200',
		'0210010',
		'0101120',
		'0102010',
		'1200310',
		'0010220',
		'2101001',
		'0312010',
		'1002100',
		'0120312',
		'1101201',
		'2010120',
		'0012231',
		'1213122'
	];
	const shades = [
		'bg-foreground/[0.07]',
		'bg-foreground/30',
		'bg-foreground/60',
		'bg-foreground/90'
	];

	const questions = Array.from({ length: 15 }, (_, index) => index + 1);
	const answered = 6;
</script>

<Figure number={2}>
	<div class="flex gap-3">
		<span class="font-serif">(a)</span>
		<div class="min-w-0 flex-1">
			<div class="problem-text">{@html problem.html}</div>
			<div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm">
				<span class="flex h-10 w-20 items-center rounded-md border border-input px-3">7</span>
				<span
					class="flex h-10 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground"
					>Check answer</span
				>
				<span class="font-medium text-correct">Correct</span>
			</div>
		</div>
	</div>
	<div class="mt-9 grid gap-x-10 gap-y-9 sm:grid-cols-2">
		<div class="flex gap-3">
			<span class="font-serif">(b)</span>
			<div>
				<p>Current streak: 12 days</p>
				<div class="mt-3 flex gap-[3px]">
					{#each weeks as week}
						<div class="grid gap-[3px]">
							{#each week as day}
								<span class="h-3 w-3 {shades[Number(day)]}"></span>
							{/each}
						</div>
					{/each}
				</div>
			</div>
		</div>
		<div class="flex gap-3">
			<span class="font-serif">(c)</span>
			<div class="flex-1">
				<p class="tabular-nums">AIME 2024 I, 1:42:10 left</p>
				<div class="mt-3 grid grid-cols-5 gap-[3px] text-xs">
					{#each questions as question}
						<span
							class="flex h-[2.0625rem] items-center justify-center {question <= answered
								? 'bg-primary text-primary-foreground'
								: 'bg-foreground/[0.07]'}">{question}</span
						>
					{/each}
				</div>
			</div>
		</div>
	</div>
	<svelte:fragment slot="caption">
		Judge, with made-up numbers: <span class="whitespace-nowrap">(a) a</span> checked answer,
		<span class="whitespace-nowrap">(b) problems</span>
		solved each day,
		<span class="whitespace-nowrap">(c) a</span> mock contest with six questions answered.
	</svelte:fragment>
</Figure>
