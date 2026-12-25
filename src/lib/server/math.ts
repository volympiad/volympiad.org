import katex from 'katex';

const escapeHtml = (text: string): string =>
	text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/**
 * Typesets text with LaTeX between `$…$` (inline) and `$$…$$` (displayed) as HTML.
 * Runs at build time, so the browser never loads KaTeX itself. Bad LaTeX fails the build.
 */
export function renderMath(source: string): string {
	return source
		.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/)
		.map((part) => {
			if (part.startsWith('$$')) {
				return katex.renderToString(part.slice(2, -2), { displayMode: true });
			}
			if (part.startsWith('$')) return katex.renderToString(part.slice(1, -1));
			return escapeHtml(part);
		})
		.join('');
}
