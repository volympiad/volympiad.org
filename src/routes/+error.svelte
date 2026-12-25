<script lang="ts">
	import { page } from '$app/stores';
	import Button from '$lib/components/Button.svelte';
	import { site } from '$lib/siteConfig';

	$: missing = $page.status === 404;
	$: title = missing ? 'Page not found' : 'Something went wrong';
</script>

<svelte:head>
	<title>{title} ⸱ {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container py-16 md:py-24">
	<p class="text-muted-foreground">Error {$page.status}</p>
	<h1 class="title-page mt-2">{title}</h1>
	<p class="mb-8 mt-3 max-w-[60ch] text-pretty text-muted-foreground">
		{missing
			? 'There is no page at this address. It may have moved, or the link may have a typo.'
			: 'This page could not be loaded. Please try again in a moment.'}
	</p>
	<Button href="/">Go to the home page</Button>
</div>
