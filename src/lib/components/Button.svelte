<script lang="ts">
	import type { Snippet } from 'svelte';

	/** A button, or with an `href` a link that looks like one. */
	let {
		href,
		type = 'button',
		disabled = false,
		variant = 'default',
		size = 'default',
		onclick,
		children
	}: {
		href?: string;
		type?: 'button' | 'submit';
		disabled?: boolean;
		variant?: 'default' | 'ghost';
		size?: 'default' | 'lg' | 'icon';
		onclick?: () => void;
		children: Snippet;
	} = $props();

	const VARIANTS = {
		default: 'bg-primary text-primary-foreground hover:bg-primary/85',
		ghost: 'text-muted-foreground hover:text-foreground'
	};
	const SIZES = { default: 'h-10 px-4', lg: 'h-[3.25rem] px-4 text-base sm:px-8', icon: 'h-9 w-9' };

	// not `transition-colors`: the focus outline would fade in
	const look = $derived(
		`inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap text-sm font-medium transition-[color,background-color] ${VARIANTS[variant]} ${SIZES[size]}`
	);
</script>

{#if href}
	<a {href} class={look}>{@render children()}</a>
{:else}
	<button
		{type}
		{disabled}
		{onclick}
		class="{look} cursor-pointer disabled:cursor-default disabled:opacity-50"
	>
		{@render children()}
	</button>
{/if}
