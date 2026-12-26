import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { answerAsPages } from './scripts/answer-as-pages.ts';

/** The folder that Cloudflare Pages publishes. The name is set there as well. */
const published = '.svelte-kit/cloudflare';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ pages: published }),
			// 404.html is shown at every address that does not exist, however deep
			paths: { relative: false }
		}),
		answerAsPages(published)
	]
});
