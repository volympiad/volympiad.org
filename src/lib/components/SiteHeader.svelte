<script lang="ts">
	import { links, products, site } from '$lib/siteConfig';
	import Button from './Button.svelte';
	import GithubIcon from './GithubIcon.svelte';
	import Mark from './Mark.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<header class="site-band sticky top-0 z-50 w-full border-b bg-background">
	<div class="container flex h-14 items-center gap-10">
		<a
			href="/"
			class="flex shrink-0 select-none items-center gap-2.5 font-title text-[1.0625rem] font-bold leading-none"
		>
			<Mark of="home" class="h-8 w-8" />
			{site.name}
		</a>
		<!-- a phone has no menu: the page itself and the footer lead to the same three -->
		<nav aria-label="Main" class="hidden h-full gap-7 text-sm md:flex">
			{#each products as { id, name, href } (id)}
				<a {href} class="nav-link">{name}</a>
			{/each}
		</nav>
		<div class="-mr-2.5 ml-auto flex items-center">
			<Button href={links.github} variant="ghost" size="icon">
				<GithubIcon class="h-4 w-4" />
				<span class="sr-only">Source code on GitHub</span>
			</Button>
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
