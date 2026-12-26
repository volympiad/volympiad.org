import { expect, test } from '@playwright/test';
import { hoverBackgroundsIn } from './hover-backgrounds.ts';

test('nothing but a solid button gets another background under the pointer', () => {
	expect(hoverBackgroundsIn(new URL('../src/', import.meta.url))).toEqual([
		'lib/components/Button.svelte: hover:bg-primary/85'
	]);
});
