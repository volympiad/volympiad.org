<script lang="ts">
	/** A button, or with an `href` a link that looks like one. */
	export let href: string | undefined = undefined;
	export let type: 'button' | 'submit' = 'button';
	export let disabled = false;
	export let variant: 'default' | 'ghost' = 'default';
	export let size: 'default' | 'lg' | 'icon' = 'default';

	const VARIANTS = {
		default: 'bg-primary text-primary-foreground hover:bg-primary/85',
		ghost: 'text-muted-foreground hover:text-foreground'
	};
	const SIZES = { default: 'h-10 px-4', lg: 'h-[3.25rem] px-4 text-base sm:px-8', icon: 'h-9 w-9' };

	$: look = `inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap text-sm font-medium transition-colors ${VARIANTS[variant]} ${SIZES[size]}`;
</script>

{#if href}
	<a {href} class={look}><slot /></a>
{:else}
	<button {type} {disabled} class="{look} disabled:opacity-50" on:click><slot /></button>
{/if}
