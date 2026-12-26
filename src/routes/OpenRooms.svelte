<script lang="ts">
	import { onMount } from 'svelte';
	import { countOpenRooms } from '#lib/openRooms.ts';

	/** How many rooms are open in the Arena at this moment. Says nothing for none, or without an answer. */
	let rooms = $state<number | null>(null);
	onMount(async () => {
		rooms = await countOpenRooms();
	});
</script>

{#if rooms}
	<span data-testid="open-rooms">({rooms} right now)</span>
{/if}
