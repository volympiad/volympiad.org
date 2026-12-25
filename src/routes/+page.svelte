<script lang="ts">
	import ProblemMeta from '$lib/components/ProblemMeta.svelte';
	import ProductList from '$lib/components/ProductList.svelte';
	import CountdownFigure from '$lib/components/figures/CountdownFigure.svelte';
	import PracticeFigure from '$lib/components/figures/PracticeFigure.svelte';
	import SearchFigure from '$lib/components/figures/SearchFigure.svelte';
	import { arenaModes, library, links, products, site } from '$lib/siteConfig';
	import type { PageData } from './$types';

	export let data: PageData;

	const { problems } = data;

	const heading = 'font-serif text-2xl font-bold';
	const paragraph = 'mt-3 max-w-[70ch] text-pretty leading-relaxed';
</script>

<svelte:head>
	<title>{site.title}</title>
	<meta name="description" content={site.description} />
	<link rel="canonical" href="{site.url}/" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={site.title} />
	<meta property="og:description" content={site.description} />
	<meta property="og:url" content="{site.url}/" />
	<meta property="og:image" content="{site.url}/link-preview.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Virtual Olympiad. Olympiad problems, practice and live contests. Free."
	/>
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="mx-auto max-w-3xl space-y-16 px-4 py-10 md:py-14">
	<section>
		<h1 class="font-serif text-3xl font-bold md:text-[2.5rem] md:leading-tight">{site.name}</h1>
		<p class="mb-8 mt-3 max-w-[60ch] text-pretty text-lg leading-relaxed">
			A free place to practice olympiad mathematics, with over {library.problems} problems from real
			contests, answers checked as you go, and live contests to play with friends.
		</p>
		<ProductList />
	</section>

	<section aria-labelledby="famous">
		<h2 id="famous" class={heading}>A famous problem</h2>
		<p class={paragraph}>
			This was the last problem of the International Mathematical Olympiad in 1988. The six members
			of the host country’s problem committee couldn’t solve it. Eleven contestants did.
		</p>
		<article class="mt-6 border-y py-6">
			<h3 class="font-serif text-lg font-bold">{problems.imo1988.title}</h3>
			<div class="problem-text my-3">{@html problems.imo1988.html}</div>
			<ProblemMeta problem={problems.imo1988} />
		</article>
	</section>

	<section aria-labelledby="finding">
		<h2 id="finding" class={heading}>Finding problems</h2>
		<p class={paragraph}>
			The Database has problems from more than {library.contests} contests, from school competitions
			to the IMO, the oldest from {library.oldestYear}. Search by words, contest, year, topic or
			difficulty, or read a whole paper from start to finish. You don’t need an account.
			<a href={products.database.href} class="text-link">Open the Database</a>
		</p>
		<SearchFigure results={[problems.imo2019, problems.imo2001]} />
	</section>

	<section aria-labelledby="solving">
		<h2 id="solving" class={heading}>Solving them</h2>
		<p class={paragraph}>
			In Judge you pick a problem, type your answer and find out right away whether it’s correct.
			You can take past contests against the clock, and put problems in lists and share them. Judge
			remembers what you’ve solved and keeps a streak, a rating and a few badges for you.
			<a href={products.judge.href} class="text-link">Open Judge</a>
		</p>
		<PracticeFigure problem={problems.imo1975} />
	</section>

	<section aria-labelledby="playing">
		<h2 id="playing" class={heading}>Playing with friends</h2>
		<p class={paragraph}>
			Open a room in the Arena and send your friends the link. Everyone gets the same problems at
			the same time.
			<a href={products.arena.href} class="text-link">Enter the Arena</a>
		</p>
		<CountdownFigure problem={problems.aime1983} />
		<p class="mb-4">A room can play in any of these modes:</p>
		<dl class="divide-y border-y">
			{#each arenaModes as { title, rule } (title)}
				<div class="gap-6 py-2.5 sm:grid sm:grid-cols-[9rem_1fr]">
					<dt class="font-medium">{title}</dt>
					<dd class="text-pretty text-muted-foreground">{rule}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section aria-labelledby="about">
		<h2 id="about" class={heading}>About</h2>
		<p class={paragraph}>
			Virtual Olympiad is free and has no advertising. The code is public, so you can read it,
			report a mistake or suggest an idea on
			<a href={links.github} class="text-link">GitHub</a>.
		</p>
		<p class="mt-8 text-xs leading-relaxed text-muted-foreground">
			Problems on this page: IMO 1975 Problem 4, 1988 Problem 6, 2001 Problem 1 and 2019 Problem 1.
			© International Mathematical Olympiad. AIME 1983 Problem 6. © 1983 Mathematical Association
			of America. Difficulty is an estimate out of 10. The story of the 1988 problem is told in
			Arthur Engel’s “Problem-Solving Strategies”.
		</p>
	</section>
</div>
