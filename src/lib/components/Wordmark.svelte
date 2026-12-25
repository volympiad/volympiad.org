<script lang="ts">
	import { site } from '$lib/siteConfig';
	import Mark from './Mark.svelte';
</script>

<span class="flex items-center gap-2.5 font-serif text-lg font-bold">
	<Mark of="home" class="h-8 w-8" />
	{site.name}
</span>
