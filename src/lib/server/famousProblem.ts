import { renderMath } from './math';

/** The problem on the front page. Subject and difficulty are those the Database shows for it. */
export const famousProblem = {
	title: 'IMO 1988 Problem 6',
	href: 'https://db.volympiad.org/problem/imo-1988-6',
	subject: 'number-theory' as const,
	difficulty: '9.3',
	/** Safe to insert: typeset from our own source at build time. */
	html: renderMath(
		String.raw`Let $a$ and $b$ be positive integers such that $ab+1$ divides $a^2+b^2.$ Show that $$\frac{a^2+b^2}{ab+1}$$ is the square of an integer.`
	),
	/** Of the text, and of the story told beside it. */
	credit:
		'© International Mathematical Olympiad. Its story is told in Arthur Engel’s “Problem-Solving Strategies”.'
};
