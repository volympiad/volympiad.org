/**
 * Finds what gets another background under the pointer, in the sources of a site. The rule is that nothing does but
 * a solid button: the words or the sign react, by an underline or a darker color. The landing page copies this file.
 */
import { globSync, readFileSync } from 'node:fs';

/** `hover:bg-muted`, `group-hover/row:bg-muted`, `hover:before:bg-muted`. */
const UTILITY = /[^\s"'`]*hover(?:\/[\w-]+)?:(?:[^\s"'`]+:)?(?:bg|from|via|to)-[^\s"'`]+/g;
/** A rule of a style sheet with `:hover` in its selector, up to the first brace that closes. */
const RULE = /[^;{}]*:hover[^{}]*\{[^}]*\}/g;

export function hoverBackgrounds(source: string): string[] {
	const rules = (source.match(RULE) ?? []).filter((rule) => /\bbackground(?:-color)?:/.test(rule));
	return [...(source.match(UTILITY) ?? []), ...rules.map((rule) => rule.trim())];
}

/** Those in the files below a folder, each with its file: "lib/components/Button.svelte: hover:bg-primary/85". */
export function hoverBackgroundsIn(folder: URL): string[] {
	const files = globSync('**/*.{svelte,css,ts}', { cwd: folder }).filter(
		(file) => !file.endsWith('.spec.ts')
	);
	if (files.length === 0) throw new Error(`${folder.pathname} has no sources`);
	return files.flatMap((file) =>
		hoverBackgrounds(readFileSync(new URL(file, folder), 'utf8')).map((what) => `${file}: ${what}`)
	);
}
