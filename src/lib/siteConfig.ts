/** Names, addresses and numbers of the site. */

/**
 * The size of the library: the numbers on the front page of the Database, rounded down to thousands and tens.
 * This is the only place that says it, and `npm run test:live` compares the two.
 */
export const library = { problems: 123_000, contests: 540 } as const;
const problems = library.problems.toLocaleString('en');

export const site = {
	name: 'Virtual Olympiad',
	url: 'https://volympiad.org',
	title: 'Virtual Olympiad: math contest problems, practice, and live games',
	/** What it is, in one sentence. */
	summary: `Search ${problems} problems from ${library.contests} contests, solve them, and race your friends. Free.`,
	description: `Search ${problems} problems from ${library.contests} math contests, solve them, and play live games with friends. Free.`
} as const;

const JUDGE = 'https://judge.volympiad.org';
const ARENA = 'https://arena.volympiad.org';
const DATABASE = 'https://db.volympiad.org';

export const links = {
	author: 'https://charlesran.com',
	/** Where the Database takes corrections and questions too, as issues. */
	databaseCode: 'https://github.com/volympiad/database',
	databaseFront: `${DATABASE}/`,
	contribute: `${DATABASE}/contribute`,
	rights: `${DATABASE}/rights`,
	openRooms: `${ARENA}/#rooms`,
	/** The public rooms of the Arena, as JSON. */
	lobby: `${ARENA}/lobby`
} as const;

/** The search of Judge, where what it finds can be solved: a GET form with one field, as on Judge itself. */
export const search = { action: `${JUDGE}/problems`, field: 'q', maxLength: 200 } as const;

/** The contests most visitors come for, the easiest first. Each address is that of its page on Judge. */
export const contests = ['AMC 8', 'AMC 10', 'AMC 12', 'AIME', 'USAMO', 'IMO'].map((name) => ({
	name,
	href: `${JUDGE}/contests/${name.replace(' ', '')}`
}));

export type ProductId = 'judge' | 'arena' | 'database';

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
		id: 'judge',
		name: 'Judge',
		href: JUDGE,
		summary: 'Solve problems, take mock contests, and track your progress.',
		shortcuts: [
			{ title: 'Problems', href: `${JUDGE}/problems` },
			{ title: 'Contests', href: `${JUDGE}/contests` },
			{ title: 'Mocks', href: `${JUDGE}/mocks` }
		],
		open: 'Open Judge'
	},
	{
		id: 'arena',
		name: 'Arena',
		href: ARENA,
		summary: 'Race your friends in live games.',
		shortcuts: [
			{ title: 'Create room', href: `${ARENA}/?start=any` },
			{ title: 'How to play', href: `${ARENA}/modes` }
		],
		open: 'Open the Arena'
	},
	{
		id: 'database',
		name: 'Database',
		href: DATABASE,
		summary: 'Look up any problem or contest.',
		shortcuts: [
			{ title: 'Contests', href: `${DATABASE}/competitions` },
			{ title: 'Search', href: `${DATABASE}/search` },
			{ title: 'The first IMO, 1959', href: `${DATABASE}/contest/imo-1959` }
		],
		open: 'Open the Database'
	}
];
