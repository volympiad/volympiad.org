<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Mark from '$lib/components/Mark.svelte';
	import type { Product } from '$lib/siteConfig';

	/** One of the three sites, on a panel in its color. The slot stands behind the first shortcut. */
	export let product: Product;
</script>

<section
	data-site={product.id}
	class="front-panel dark:site-band flex flex-col px-4 py-4 md:py-7 md:pl-8 md:pr-4 lg:pr-8"
>
	<h2 class="flex items-center gap-3 font-display text-4xl leading-none tracking-tight">
		<Mark of={product.id} onPanel class="h-10 w-10" />
		<a href={product.href} class="underline-offset-4 hover:underline">
			<span class="sr-only">Virtual Olympiad</span>
			{product.name}
		</a>
	</h2>
	<p class="mt-2.5 text-pretty md:mt-3">{product.summary}</p>
	<ul class="mb-4 mt-3 flex flex-wrap gap-x-4 gap-y-1 md:mb-6 md:block md:space-y-1">
		{#each product.shortcuts as { title, href }, i (href)}
			<li>
				<a {href} class="text-link">{title}</a>
				{#if i === 0}<slot />{/if}
			</li>
		{/each}
	</ul>
	<div class="mt-auto"><Button href={product.href}>{product.open}</Button></div>
</section>
