/** Names, addresses and numbers of the site. */

/**
 * The size of the library, word for word as on the front page of the Database. This is the only
 * place that says it, and `npm run test:live` compares the two.
 */
export const librarySize = 'over 123,000 problems from over 540 math contests';

export const site = {
	name: 'Virtual Olympiad',
	url: 'https://volympiad.org',
	title: 'Virtual Olympiad: olympiad problems, practice and live contests',
	description: `Search ${librarySize}, solve them and play live contests with friends. Free, no ads.`
} as const;

const DATABASE = 'https://db.volympiad.org';
const JUDGE = 'https://judge.volympiad.org';
const ARENA = 'https://arena.volympiad.org';

export const links = {
	author: 'https://charlesran.com',
	/** The Database is the only site whose code is public. */
	databaseCode: 'https://github.com/volympiad/database',
	contribute: `${DATABASE}/contribute`,
	rights: `${DATABASE}/rights`,
	/** The public rooms of the Arena, as JSON. */
	lobby: `${ARENA}/lobby`
} as const;

/** The search of the Database: a GET form with one field, as on its own front page. */
export const search = { action: `${DATABASE}/search`, field: 'q', maxLength: 200 } as const;

export type SubjectId = 'algebra' | 'geometry' | 'combinatorics' | 'number-theory';

export const subjects: Record<SubjectId, { name: string; href: string }> = {
	algebra: { name: 'Algebra', href: `${search.action}?topic=algebra` },
	geometry: { name: 'Geometry', href: `${search.action}?topic=geometry` },
	combinatorics: { name: 'Combinatorics', href: `${search.action}?topic=combinatorics` },
	'number-theory': { name: 'Number theory', href: `${search.action}?topic=number-theory` }
};

export type ProductId = 'database' | 'judge' | 'arena';

/** One of the three sites that this page leads to. */
export interface Product {
	id: ProductId;
	name: string;
	href: string;
	/** What one does there, for a visitor who is choosing. */
	summary: string;
	/** Ways straight to something, below the summary. */
	shortcuts: { title: string; href: string }[];
	/** The words on the button that opens the site. */
	open: string;
}

/** In the order of the menu, the page and the footer. */
export const products: Product[] = [
	{
		id: 'database',
		name: 'Database',
		href: DATABASE,
		summary: 'Look up any problem, or read a whole contest from the first question to the last.',
		shortcuts: [
			{ title: 'Browse contests', href: `${DATABASE}/competitions` },
			{ title: 'The first IMO, 1959', href: `${DATABASE}/contest/imo-1959` },
			{ title: 'Search with filters', href: search.action }
		],
		open: 'Open the Database'
	},
	{
		id: 'judge',
		name: 'Judge',
		href: JUDGE,
		summary:
			'Solve problems, take past contests against the clock and keep track of your progress.',
		shortcuts: [
			{ title: 'Practice problems', href: `${JUDGE}/problems` },
			{ title: 'Take a mock contest', href: `${JUDGE}/mocks` },
			{ title: 'Problem lists', href: `${JUDGE}/lists` }
		],
		open: 'Open Judge'
	},
	{
		id: 'arena',
		name: 'Arena',
		href: ARENA,
		summary: 'Race your friends through the same problems in live contests, alone or in teams.',
		shortcuts: [
			{ title: 'Open rooms', href: `${ARENA}/#rooms` },
			{ title: 'Start a room', href: `${ARENA}/#start` },
			{ title: 'How to play', href: `${ARENA}/modes` }
		],
		open: 'Enter the Arena'
	}
];
