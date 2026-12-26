/**
 * What the four sites share belongs to the Database, whose repository is expected beside this one, and is copied
 * here unchanged. Never edit a copy.
 *
 *   npm run look          copy
 *   npm run look:check    fail when a copy differs (part of `npm run verify`)
 *
 * The check passes with a note where the Database is not checked out.
 */
import { copyFileSync, existsSync, readFileSync } from 'node:fs';

const SHARED = [
	'src/lib/components/Mark.svelte',
	'src/lib/components/SubjectMark.svelte',
	'src/lib/look/fonts.css',
	'src/lib/look/look.css',
	'src/lib/look/tokens.css',
	'src/lib/scrollbar/bar.ts',
	'src/lib/scrollbar/geometry.ts',
	'src/lib/scrollbar/scrollbar.css',
	'src/lib/scrollbar/scrollbars.ts',
	'src/lib/scrollbar/scroller.ts',
	'tests/hover-backgrounds.ts',
	'tests/scrollbar-checks.ts'
];
const database = new URL('../../database/', import.meta.url);
const original = (file: string) => new URL(file, database);
const copy = (file: string) => new URL(`../${file}`, import.meta.url);

if (!process.argv.includes('--check')) {
	for (const file of SHARED) copyFileSync(original(file), copy(file));
} else if (!existsSync(database)) {
	console.log(`look: ${database.pathname} is not here; not compared`);
} else {
	const different = SHARED.filter(
		(file) => !readFileSync(original(file)).equals(readFileSync(copy(file)))
	);
	if (different.length > 0) {
		console.error(
			['look: not what the Database has', ...different, 'Run "npm run look".'].join('\n  ')
		);
		process.exit(1);
	}
	console.log(`look: ${SHARED.length} files identical to those of the Database`);
}
