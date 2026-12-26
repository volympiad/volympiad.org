<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import Button from '#lib/components/Button.svelte';
	import Mark from '#lib/components/Mark.svelte';
	import SubjectMark from '#lib/components/SubjectMark.svelte';
	import { librarySize, search, subjects, type SubjectId } from '#lib/siteConfig.ts';

	const subjectList = Object.entries(subjects) as [SubjectId, (typeof subjects)[SubjectId]][];
</script>

<section class="opening container">
	<div class="stage"><Mark of="home" class="figure" /></div>
	<div class="relative py-4 md:py-7 lg:max-w-[48%] lg:py-8 xl:max-w-[52%] xl:py-10">
		<h1 class="heading">Olympiad problems, <br />all in one place</h1>
		<p
			class="mt-3.5 max-w-[34rem] text-[1.0625rem] text-pretty md:text-lg md:leading-relaxed lg:mt-5"
		>
			On Virtual Olympiad you can search {librarySize}, solve them, and race your friends through
			them. It’s free.
		</p>
		<form action={search.action} role="search" class="mt-4 flex max-w-[38rem] lg:mt-6">
			<label for="q" class="sr-only">Search the Database for</label>
			<div class="relative min-w-0 flex-1">
				<!-- the narrowest phones have room for the hint in the field, but not for this beside it -->
				<Search
					class="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground max-[360px]:hidden"
					aria-hidden="true"
				/>
				<!-- `appearance`: Safari draws a search field in its own way otherwise -->
				<input
					id="q"
					name={search.field}
					type="search"
					placeholder="Contest, topic or words"
					maxlength={search.maxLength}
					class="relative h-[3.25rem] w-full [appearance:textfield] border-2 border-r-0 border-foreground bg-transparent pr-2 pl-10 placeholder:text-muted-foreground max-[360px]:pr-1 max-[360px]:pl-3"
				/>
			</div>
			<Button type="submit" size="lg">Search</Button>
		</form>
		<ul aria-label="Subjects" class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
			{#each subjectList as [id, { name, href }] (id)}
				<li class="flex items-center gap-1.5">
					<SubjectMark topic={id} />
					<a {href} class="text-link">{name}</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.heading {
		font: 400 clamp(2.5rem, 0.5rem + 5vw, 5rem) / 1 var(--font-display);
		letter-spacing: -0.02em;
	}

	/*
	 * The mark, drawn large where there is room for it: the V hangs from the header. In its box of 64 the upper edge
	 * of the V lies at 8, its tip at (23, 56) and the right end of the O at 62.
	 */
	.opening {
		position: relative;
	}
	.stage {
		display: none;
		container-type: size;
		overflow: hidden;
		position: absolute;
		inset: 0;
	}
	.stage > :global(.figure) {
		--box: min(50cqw - 10.5rem, 20rem);
		position: absolute;
		top: calc(var(--box) * -8 / 64);
		left: calc(100cqw - 2rem - var(--box) * 62 / 64);
		width: var(--box);
		height: var(--box);
	}
	@media (min-width: 48rem) {
		.stage {
			display: block;
		}
	}
	/* Beside the text it is as high as the opening, and its tip stands where two of the panels below meet. */
	@media (min-width: 64rem) {
		.stage > :global(.figure) {
			--box: calc(100cqh * 64 / 48);
			left: calc(100cqw * 2 / 3 - var(--box) * 23 / 64);
		}
	}
</style>
