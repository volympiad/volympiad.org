/**
 * Takes the look the four sites share from the Database, whose repository is expected beside this one:
 * fonts.css, tokens.css and the scroll bar with its checks as they are, and look.css rewritten for Tailwind 3,
 * which has no `@theme` and no `@utility`.
 *
 *   npm run look
 */
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const from = (name) => new URL(`../../database/src/lib/look/${name}`, import.meta.url);
const to = (name) => new URL(`../src/lib/look/${name}`, import.meta.url);

for (const name of [
	'fonts.css',
	'tokens.css',
	'../scrollbar/bar.ts',
	'../scrollbar/geometry.ts',
	'../scrollbar/scrollbar.css',
	'../scrollbar/scrollbars.ts',
	'../scrollbar/scroller.ts',
	'../../../tests/scrollbar-checks.ts'
]) {
	copyFileSync(from(name), to(name));
}

const source = readFileSync(from('look.css'), 'utf8');
const BASE = '@layer base {';
const start = source.indexOf(BASE);
const end = source.indexOf('\n}\n', start) + 3;
const families = source.slice(0, start).match(/^\t--font-(title|display|math|sans):[^;]+;/gm);
if (start < 0 || families?.length !== 4) {
	throw new Error(`${from('look.css').pathname} no longer has the form this script expects`);
}

const components = source
	.slice(end)
	.trim()
	.replace(/^@utility ([\w-]+) \{/gm, '.$1 {')
	.replace(/^(?=.)/gm, '\t');

writeFileSync(
	to('look.css'),
	`/* Made by scripts/take-look.mjs from the look.css of the Database: change it there. */
:root {
${families.join('\n')}
}

${source.slice(start, end)}
@layer components {
${components}
}
`
);
