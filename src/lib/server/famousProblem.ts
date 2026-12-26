import { renderMath } from './math.ts';

/** The problem on the front page: text, subject and difficulty as the Database has them. */
export const famousProblem = {
	title: 'IMO 1988 Problem 6',
	href: 'https://db.volympiad.org/problem/imo-1988-6',
	subject: 'number-theory' as const,
	difficulty: '9.5',
	/** Safe to insert: typeset from our own source at build time. */
	html: renderMath(
		String.raw`Let $a$ and $b$ be positive integers such that $ab+1$ divides $a^2+b^2.$ Show that $$\frac{a^2+b^2}{ab+1}$$ is a perfect square.`
	),
	/** Of the text, and of the story told beside it. */
	credit:
		'© International Mathematical Olympiad. The story of this problem is told in Arthur Engel’s “Problem-Solving Strategies”.'
};
