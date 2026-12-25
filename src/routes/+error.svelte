<script lang="ts">
	import { page } from '$app/stores';
	import { Button } from '$lib/components/ui/button';
	import { site } from '$lib/siteConfig';

	$: heading = $page.status === 404 ? 'This page does not exist' : 'Something went wrong';
</script>

<svelte:head>
	<title>{heading} · {site.name}</title>
</svelte:head>

<div class="mx-auto max-w-3xl px-4 py-10 md:py-14">
	<h1 class="font-serif text-3xl font-bold">{heading}</h1>
	<p class="mt-4 text-muted-foreground">
		{$page.status === 404
			? 'The address may be mistyped, or the page has moved.'
			: 'Please try again in a moment.'}
	</p>
	<Button href="/" class="mt-7">Go to the home page</Button>
</div>
