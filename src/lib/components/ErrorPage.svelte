<script lang="ts">
	import { site } from '#lib/siteConfig.ts';
	import Button from './Button.svelte';

	/** What is shown in place of a page that is missing or did not load. */
	let { status }: { status: number } = $props();

	const missing = $derived(status === 404);
	const title = $derived(missing ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
	<title>{title} ⸱ {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container py-16 md:py-24">
	<p class="text-muted-foreground">Error {status}</p>
	<h1 class="mt-2 title-page">{title}</h1>
	<p class="mt-3 mb-8 max-w-[60ch] text-pretty text-muted-foreground">
		{missing
			? 'There is no page at this address. It may have moved, or the link may have a typo.'
			: 'This page could not be loaded. Please try again in a moment.'}
	</p>
	<Button href="/">Go to the home page</Button>
</div>
