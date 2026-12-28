<script lang="ts">
	import { onMount } from 'svelte';
	import { countOpenRooms } from '#lib/openRooms.ts';
	import { links } from '#lib/siteConfig.ts';

	/** The way to the rooms that are open in the Arena at this moment. There is none for none, or without an answer. */
	let rooms = $state<number | null>(null);
	onMount(async () => {
		rooms = await countOpenRooms();
	});
</script>

{#if rooms}
	<li class="whitespace-nowrap" data-testid="open-rooms">
		<a href={links.openRooms} class="text-link">{rooms} open {rooms === 1 ? 'room' : 'rooms'}</a>
	</li>
{/if}
