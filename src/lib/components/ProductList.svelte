<script lang="ts">
	import { productList } from '$lib/siteConfig';
	import Mark from './Mark.svelte';
</script>

<ul class="divide-y border-y">
	{#each productList as product (product.id)}
		<li>
			<a href={product.href} class="group flex items-start gap-5 py-5">
				<Mark of={product.id} class="mt-0.5 h-11 w-11" />
				<span>
					<span class="block font-serif text-lg font-bold underline-offset-4 group-hover:underline">
						{product.fullName}
					</span>
					<span class="mt-0.5 block text-pretty text-muted-foreground">{product.summary}</span>
				</span>
			</a>
		</li>
	{/each}
</ul>
