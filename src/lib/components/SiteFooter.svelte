<script lang="ts">
	import { links, products, site } from '#lib/siteConfig.ts';

	const link = 'underline-offset-4 hover:text-foreground hover:underline';
</script>

<footer class="mt-20 border-t text-sm text-muted-foreground">
	<div
		class="container flex flex-col gap-x-8 gap-y-4 py-8 sm:flex-row sm:flex-wrap sm:justify-between"
	>
		<p>
			Built by
			<a href={links.author} class="font-medium text-foreground underline-offset-4 hover:underline">
				Charles Ran
			</a>
			<span aria-hidden="true" class="mx-1.5">·</span>
			<a href={links.databaseCode} class={link}>Database source code</a>
		</p>
		<nav aria-label="Virtual Olympiad">
			<ul class="flex flex-wrap gap-x-5 gap-y-2">
				<li><span aria-current="true" class="font-medium text-foreground">{site.name}</span></li>
				{#each products as { id, name, href } (id)}
					<li><a {href} class={link}>{name}</a></li>
				{/each}
				<li><a href={links.contribute} class={link}>Contribute</a></li>
				<li><a href={links.rights} class={link}>Rights</a></li>
			</ul>
		</nav>
	</div>
</footer>
