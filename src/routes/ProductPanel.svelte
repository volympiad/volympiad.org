<script lang="ts">
	import type { Snippet } from 'svelte';
	import Button from '#lib/components/Button.svelte';
	import EquilateralTriangle from '#lib/components/figures/EquilateralTriangle.svelte';
	import Lunes from '#lib/components/figures/Lunes.svelte';
	import Pythagoras from '#lib/components/figures/Pythagoras.svelte';
	import type { Product } from '#lib/siteConfig.ts';

	/** One of the three sites, on a panel in its color. The children stand behind the first shortcut. */
	let { product, children }: { product: Product; children?: Snippet } = $props();

	/** The figure that the site has on its own front page. */
	const FIGURES = { database: Pythagoras, judge: EquilateralTriangle, arena: Lunes };
	const Figure = $derived(FIGURES[product.id]);
</script>

<!-- On a wide window the outer panels reach its edges, and what is in them stays in the column of the page. -->
<section data-site={product.id} class="flex front-panel md:first:justify-end">
	<div class="panel w-full p-4 md:max-w-[calc(80rem/3)] md:px-8 md:py-7">
		<h2 class="name font-display text-4xl leading-none tracking-tight">
			<a href={product.href} class="underline-offset-4 hover:underline">
				<span class="sr-only">Virtual Olympiad</span>
				{product.name}
			</a>
		</h2>
		<div class="figure"><Figure class="h-full w-full" /></div>
		<p class="summary mt-2.5 text-pretty md:mt-3">{product.summary}</p>
		<ul class="shortcuts mt-3 flex flex-wrap gap-x-4 gap-y-1 md:block md:space-y-1">
			{#each product.shortcuts as { title, href }, i (href)}
				<li class="whitespace-nowrap">
					<a {href} class="text-link">{title}</a>
					{#if i === 0}{@render children?.()}{/if}
				</li>
			{/each}
		</ul>
		<div class="open mt-4 md:mt-6"><Button href={product.href}>{product.open}</Button></div>
	</div>
</section>

<style>
	.panel {
		display: grid;
		grid-template:
			'name figure'
			'summary summary'
			'shortcuts shortcuts' 1fr
			'open open' / auto 1fr;
	}
	.name {
		grid-area: name;
		align-self: center;
	}
	.figure {
		grid-area: figure;
		height: 2.75rem;
	}
	.summary {
		grid-area: summary;
	}
	.shortcuts {
		grid-area: shortcuts;
	}
	.open {
		grid-area: open;
	}
	@media (min-width: 64rem) {
		.panel {
			column-gap: 1.5rem;
			grid-template:
				'name name'
				'summary summary'
				'shortcuts figure' 1fr
				'open figure' / 10rem 1fr;
		}
		.figure {
			align-self: end;
			height: 9rem;
		}
	}
</style>
