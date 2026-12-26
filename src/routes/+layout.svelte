<script lang="ts">
	import 'katex/dist/katex.min.css';
	import './layout.css';
	import { onMount } from 'svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { drawScrollbars } from '#lib/scrollbar/scrollbars.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(drawScrollbars);
</script>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
>
	Skip to content
</a>
<SiteHeader />
<main id="main" tabindex="-1" class="outline-hidden">
	{@render children()}
</main>
<SiteFooter />
