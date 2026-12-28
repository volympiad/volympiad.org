<script lang="ts">
	import { products, site } from '#lib/siteConfig.ts';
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
		content="The logo, a V and an O that overlap, and the words: Virtual Olympiad. Math contest problems, practice, and live games."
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

<section aria-labelledby="famous" class="columns container pt-12 md:pt-16">
	<div>
		<h2 id="famous" class="title-part">A famous problem</h2>
		<p class="mt-3 max-w-[36rem] text-pretty">
			The last problem of the 1988 International Mathematical Olympiad. The host country’s own
			problem committee couldn’t solve it. Eleven of the contestants did.
		</p>
	</div>
	<FamousProblem problem={data.famousProblem} />
</section>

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
