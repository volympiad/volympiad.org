<script lang="ts">
	import Menu from 'lucide-svelte/icons/menu';
	import { Button } from '$lib/components/ui/button';
	import * as Sheet from '$lib/components/ui/sheet';
	import { productList } from '$lib/siteConfig';
	import Mark from './Mark.svelte';
	import Wordmark from './Wordmark.svelte';
</script>

<Sheet.Root>
	<Sheet.Trigger asChild let:builder>
		<Button builders={[builder]} variant="ghost" size="icon" class="-ml-2.5 md:hidden">
			<Menu class="h-5 w-5" aria-hidden="true" />
			<span class="sr-only">Open menu</span>
		</Button>
	</Sheet.Trigger>
	<Sheet.Content
		side="left"
		inTransitionConfig={{ x: '-100%', duration: 200, opacity: 1 }}
		outTransitionConfig={{ x: '-100%', duration: 150, opacity: 1 }}
	>
		<Sheet.Title><Wordmark /></Sheet.Title>
		<nav aria-label="Menu" class="mt-6 grid gap-1">
			{#each productList as product (product.id)}
				<a href={product.href} class="flex items-center gap-3 py-2.5 hover:underline">
					<Mark of={product.id} class="h-7 w-7" />
					{product.name}
				</a>
			{/each}
		</nav>
	</Sheet.Content>
</Sheet.Root>
