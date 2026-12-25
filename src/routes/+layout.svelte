<script lang="ts">
	import 'katex/dist/katex.min.css';
	import '../app.css';
	import { ModeWatcher } from 'mode-watcher';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
</script>

<ModeWatcher />
<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-ring"
>
	Skip to content
</a>
<div class="flex min-h-dvh flex-col">
	<SiteHeader />
	<main id="main" tabindex="-1" class="flex-1 outline-none">
		<slot />
	</main>
	<SiteFooter />
</div>
