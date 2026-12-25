/** Names, links and numbers of the site. */

export const site = {
	name: 'Virtual Olympiad',
	url: 'https://volympiad.org',
	title: 'Virtual Olympiad: olympiad problems, practice and live contests',
	description:
		'A free place to practice olympiad mathematics: a huge library of real contest problems, answers checked as you go, and live contests to play with friends.'
} as const;

export const links = {
	github: 'https://github.com/virtual-olympiad',
	author: 'https://charlesran.com'
} as const;

/**
 * Size of the library, rounded down. Source: the home page of the Database, which counts its own
 * problems and competitions (138,216 and 560 on 24 December 2026) and names the year of the oldest.
 */
export const library = {
	problems: '130,000',
	contests: '500',
	oldestYear: '1894'
} as const;

export type ProductId = 'database' | 'judge' | 'arena';

export interface Product {
	id: ProductId;
	name: string;
	fullName: string;
	href: string;
	/** What one does there, for a visitor who is choosing. */
	summary: string;
}

export const products: Record<ProductId, Product> = {
	database: {
		id: 'database',
		name: 'Database',
		fullName: 'Virtual Olympiad Database',
		href: 'https://db.volympiad.org',
		summary: 'Search a huge library of contest problems, or read a whole paper the way it was set.'
	},
	judge: {
		id: 'judge',
		name: 'Judge',
		fullName: 'Virtual Olympiad Judge',
		href: 'https://judge.volympiad.org',
		summary:
			'Solve problems, have your answers checked at once and take past contests against the clock.'
	},
	arena: {
		id: 'arena',
		name: 'Arena',
		fullName: 'Virtual Olympiad Arena',
		href: 'https://arena.volympiad.org',
		summary: 'Play live contests against your friends, or with them as a team.'
	}
};

/** The products in the order of the menu, the page and the footer. */
export const productList = [products.database, products.judge, products.arena];

/** The modes the Arena offers, with their titles and rules as in `rudis/src/protocol/catalog.ts`. */
export const arenaModes = [
	{ title: 'Standard', rule: 'Everyone takes the same paper against the clock.' },
	{ title: 'Team round', rule: 'Each team works on one shared answer sheet.' },
	{
		title: 'Guts',
		rule: 'Teams hand in one set of problems after another and see the scores live.'
	},
	{ title: 'Countdown', rule: 'One question at a time. The first correct answer takes the point.' },
	{ title: 'Relay', rule: 'Teammates solve one after another, each passing on to the next.' },
	{ title: 'Lockout bingo', rule: 'The first correct answer claims a square of the board.' },
	{
		title: 'Elimination',
		rule: 'One problem a round. A wrong answer puts you out, and so can a slow one.'
	}
] as const;
