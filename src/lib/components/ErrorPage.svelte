<script lang="ts">
	import { site } from '#lib/siteConfig.ts';
	import Button from './Button.svelte';

	/** What is shown in place of a page that is missing or did not load. */
	let { status }: { status: number } = $props();

	const isMissing = $derived(status === 404);
	const title = $derived(isMissing ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
	<title>{title} ⸱ {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container py-16 md:py-24">
	<p class="text-muted-foreground">Error {status}</p>
	<h1 class="mt-2 title-page">{title}</h1>
	{#if !isMissing}<p class="mt-3 text-muted-foreground">Try again in a minute.</p>{/if}
	<div class="mt-8"><Button href="/">Home</Button></div>
</div>
