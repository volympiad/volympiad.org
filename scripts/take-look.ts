/**
 * Copies what the four sites share from the Database, whose repository is expected beside this one. Never edit a copy.
 *
 *   npm run look
 */
import { copyFileSync } from 'node:fs';

const SHARED = [
	'src/lib/look/fonts.css',
	'src/lib/look/look.css',
	'src/lib/look/tokens.css',
	'src/lib/scrollbar/bar.ts',
	'src/lib/scrollbar/geometry.ts',
	'src/lib/scrollbar/scrollbar.css',
	'src/lib/scrollbar/scrollbars.ts',
	'src/lib/scrollbar/scroller.ts',
	'tests/scrollbar-checks.ts'
];

for (const file of SHARED) {
	copyFileSync(
		new URL(`../../database/${file}`, import.meta.url),
		new URL(`../${file}`, import.meta.url)
	);
}
