<script lang="ts">
	import { products, site } from '#lib/siteConfig.ts';
	import Mark from './Mark.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<header class="sticky top-0 z-50 w-full border-b bg-background site-band">
	<div class="container flex h-14 items-center gap-4 md:gap-10">
		<a
			href="/"
			class="flex shrink-0 items-center gap-2.5 font-title text-[1.0625rem] leading-none font-bold select-none"
		>
			<Mark of="home" class="size-8" />
			{site.name}
		</a>
		<!-- a phone has no menu: the page itself and the footer lead to the same three -->
		<nav aria-label="Main" class="hidden h-full gap-7 text-sm md:flex">
			{#each products as { id, name, href } (id)}
				<a {href} class="nav-link">{name}</a>
			{/each}
		</nav>
		<div class="-mr-2.5 ml-auto flex items-center">
			<div class="needs-script contents"><ThemeToggle /></div>
		</div>
	</div>
	<noscript>
		<style>
			.needs-script {
				display: none;
			}
		</style>
	</noscript>
</header>
