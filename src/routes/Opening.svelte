<script lang="ts">
	import Search from 'lucide-svelte/icons/search';
	import Button from '$lib/components/Button.svelte';
	import Mark from '$lib/components/Mark.svelte';
	import SubjectMark from '$lib/components/SubjectMark.svelte';
	import { librarySize, search, site, subjects, type SubjectId } from '$lib/siteConfig';

	const subjectList = Object.entries(subjects) as [SubjectId, (typeof subjects)[SubjectId]][];
</script>

<section class="opening container">
	<div class="stage"><Mark of="home" class="figure" /></div>
	<div class="relative py-5 lg:max-w-[48%] lg:py-10 xl:max-w-[52%]">
		<h1 class="name">Virtual <br />Olympiad</h1>
		<p
			class="mt-3.5 max-w-[34rem] text-pretty text-[1.0625rem] md:text-lg md:leading-relaxed lg:mt-5"
		>
			Search {librarySize}, solve them, or race your friends through them. It’s free.
		</p>
		<form action={search.action} role="search" class="mt-4 flex max-w-[38rem] lg:mt-6">
			<label for="q" class="sr-only">Search the Database for</label>
			<div class="relative min-w-0 flex-1">
				<Search
					class="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<input
					id="q"
					name={search.field}
					type="search"
					placeholder="Contest, topic or words"
					maxlength={search.maxLength}
					class="relative h-[3.25rem] w-full border-2 border-r-0 border-foreground bg-transparent pl-10 pr-2 placeholder:text-muted-foreground"
				/>
			</div>
			<Button type="submit" size="lg">Search</Button>
		</form>
		<ul aria-label="Subjects" class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
			{#each subjectList as [id, { name, href }] (id)}
				<li class="flex items-center gap-1.5">
					<SubjectMark subject={id} />
					<a {href} class="text-link">{name}</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.name {
		font: 400 clamp(3rem, 1.6rem + 6.4vw, 6.5rem) / 0.96 var(--font-display);
		letter-spacing: -0.02em;
	}

	/*
	 * The mark, drawn large: the V hangs from the header. In its box of 64 the upper edge of the V lies
	 * at 8, its tip at (23, 56) and the right end of the O at 62.
	 */
	.opening {
		position: relative;
	}
	.stage {
		container-type: size;
		overflow: hidden;
		position: absolute;
		inset: 0;
	}
	.stage > :global(.figure) {
		--box: clamp(10.25rem, 33cqw, 16rem);
		--gutter: 1rem;
		position: absolute;
		top: calc(var(--box) * -8 / 64);
		left: calc(100cqw - var(--gutter) - var(--box) * 62 / 64);
		width: var(--box);
		height: var(--box);
	}
	@media (min-width: 48rem) {
		.stage > :global(.figure) {
			--gutter: 2rem;
		}
	}
	/* Beside the text it is as high as the opening, and its tip stands where two of the panels below meet. */
	@media (min-width: 64rem) {
		.stage > :global(.figure) {
			--box: calc(100cqh * 64 / 48);
			--tip: min(100cqw * 2 / 3, 100cqw - var(--gutter) - var(--box) * 39 / 64);
			left: calc(var(--tip) - var(--box) * 23 / 64);
		}
	}
</style>
