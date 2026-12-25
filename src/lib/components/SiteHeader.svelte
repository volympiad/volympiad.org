<script lang="ts">
	import Moon from 'lucide-svelte/icons/moon';
	import Sun from 'lucide-svelte/icons/sun';
	import { toggleMode } from 'mode-watcher';
	import { Button } from '$lib/components/ui/button';
	import { links, productList } from '$lib/siteConfig';
	import GithubIcon from './GithubIcon.svelte';
	import MobileMenu from './MobileMenu.svelte';
	import Wordmark from './Wordmark.svelte';
</script>

<header class="sticky top-0 z-40 border-b bg-background">
	<div class="mx-auto flex h-14 max-w-screen-xl items-center gap-2 px-4 md:gap-8 md:px-8">
		<MobileMenu />
		<a href="/" class="shrink-0"><Wordmark /></a>
		<nav aria-label="Main" class="hidden items-center gap-6 text-sm md:flex">
			{#each productList as product (product.id)}
				<a
					href={product.href}
					class="text-muted-foreground transition-colors hover:text-foreground"
				>
					{product.name}
				</a>
			{/each}
		</nav>
		<div class="ml-auto flex items-center">
			<Button href={links.github} variant="ghost" size="icon">
				<GithubIcon class="h-4 w-4" />
				<span class="sr-only">Source code on GitHub</span>
			</Button>
			<Button on:click={toggleMode} variant="ghost" size="icon">
				<Sun class="h-4 w-4 dark:hidden" aria-hidden="true" />
				<Moon class="hidden h-4 w-4 dark:block" aria-hidden="true" />
				<span class="sr-only">Switch between light and dark</span>
			</Button>
		</div>
	</div>
</header>
