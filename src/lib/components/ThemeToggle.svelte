<script lang="ts">
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import { onMount } from 'svelte';
	import Button from './Button.svelte';

	/** A click before the script has loaded would be lost, so the button waits for it. */
	let ready = $state(false);
	onMount(() => {
		ready = true;
	});

	// The first theme is set by the script in app.html, before the page is painted.
	function toggle() {
		const root = document.documentElement;
		const theme = root.classList.contains('dark') ? 'light' : 'dark';
		root.classList.toggle('dark', theme === 'dark');
		root.style.colorScheme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// private mode: the choice lasts for this page only
		}
	}
</script>

<Button onclick={toggle} disabled={!ready} variant="ghost" size="icon">
	<Sun class="h-4 w-4 dark:hidden" aria-hidden="true" />
	<Moon class="hidden h-4 w-4 dark:block" aria-hidden="true" />
	<span class="sr-only">Switch between light and dark</span>
</Button>
