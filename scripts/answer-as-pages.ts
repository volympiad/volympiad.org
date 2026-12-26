import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/**
 * Makes `vite preview`, and with it the tests, answer as Cloudflare Pages does: by the `_redirects` of the published
 * folder, and with its `404.html` for what is not in it. By itself the preview would run server code there, which Pages
 * does not have. What is in the folder SvelteKit sends, from the build output that the adapter copied.
 */
export function answerAsPages(folder: string): Plugin {
	return {
		name: 'answer-as-pages',
		configurePreviewServer({ middlewares }) {
			const redirects = redirectsOf(readFileSync(join(folder, '_redirects'), 'utf8'));
			const missing = readFileSync(join(folder, '404.html'));

			middlewares.use((request, response, next) => {
				const { pathname } = new URL(request.url ?? '/', 'http://localhost');
				const redirect = redirects.get(pathname);
				if (redirect) {
					response.writeHead(redirect.status, { location: redirect.to }).end();
				} else if (
					['', '.html', 'index.html'].some((end) => isFile(join(folder, pathname + end)))
				) {
					next();
				} else {
					response.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }).end(missing);
				}
			});
		}
	};
}

const isFile = (path: string) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false;

/** The rules of a `_redirects` file, by the address they are for. */
function redirectsOf(file: string): Map<string, { to: string; status: number }> {
	const rules = file.split('\n').filter((line) => line.trim() && !line.startsWith('#'));
	return new Map(
		rules.map((rule) => {
			const [from, to, status] = rule.trim().split(/\s+/);
			return [from, { to, status: Number(status) }];
		})
	);
}
