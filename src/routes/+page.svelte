<script lang="ts">
	import { links, products, site } from '#lib/siteConfig.ts';
	import type { PageProps } from './$types';
	import FamousProblem from './FamousProblem.svelte';
	import Opening from './Opening.svelte';
	import OpenRooms from './OpenRooms.svelte';
	import ProductPanel from './ProductPanel.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{site.title}</title>
	<meta name="description" content={site.description} />
	<meta name="author" content="Charles Ran" />
	<link rel="canonical" href="{site.url}/" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={site.name} />
	<meta property="og:description" content={site.description} />
	<meta property="og:url" content="{site.url}/" />
	<meta property="og:image" content="{site.url}/link-preview.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="The logo, a V and an O that overlap, and the words: Virtual Olympiad. Read, practice and play olympiad math."
	/>
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<Opening />

<div class="grid md:grid-cols-3 xl:grid-cols-[1fr_calc(80rem/3)_1fr]">
	{#each products as product (product.id)}
		<ProductPanel {product}>
			{#if product.id === 'arena'}<OpenRooms />{/if}
		</ProductPanel>
	{/each}
</div>

<div class="container space-y-14 pt-12 md:space-y-16 md:pt-16">
	<section aria-labelledby="famous" class="columns">
		<div>
			<h2 id="famous" class="title-part">A famous problem</h2>
			<p class="mt-3 max-w-[36rem] text-pretty">
				The last problem of the 1988 International Mathematical Olympiad. The host country’s own
				problem committee couldn’t solve it. Eleven of the contestants did.
			</p>
		</div>
		<FamousProblem problem={data.famousProblem} />
	</section>

	<section aria-labelledby="about" class="columns">
		<h2 id="about" class="title-part">About</h2>
		<div class="max-w-[40rem] space-y-3 text-pretty">
			<p>
				Virtual Olympiad is free and has no ads. The
				<a href={links.databaseCode} class="text-link">source code of the Database</a> is public.
			</p>
			<p>
				You don’t need an account to read the Database. To solve problems on Judge or play in the
				Arena, sign in with Google; the same account works on both.
			</p>
			<p>
				Found a mistake, or is a contest missing?
				<a href={links.contribute} class="text-link">See how to contribute</a>.
			</p>
		</div>
	</section>
</div>

<style>
	.columns {
		display: grid;
		gap: 1.5rem 4rem;
	}
	@media (min-width: 64rem) {
		.columns {
			grid-template-columns: 1fr 2fr;
		}
	}
</style>
