import type { Problem } from '$lib/problem';
import { renderMath } from './math';

/** The problems on the page. Topic and difficulty are those the Database shows for them. */
export const problems = {
	imo1988: {
		title: 'IMO 1988 Problem 6',
		topic: 'Number theory',
		difficulty: '9.3',
		html: renderMath(
			String.raw`Let $a$ and $b$ be positive integers such that $ab+1$ divides $a^2+b^2.$ Show that $$\frac{a^2+b^2}{ab+1}$$ is the square of an integer.`
		)
	},
	imo2019: {
		title: 'IMO 2019 Problem 1',
		topic: 'Algebra',
		difficulty: '6.7',
		html: renderMath(
			String.raw`Let $\mathbb{Z}$ be the set of integers. Determine all functions $f\colon \mathbb{Z}\to\mathbb{Z}$ such that, for all integers $a$ and $b$, $$f(2a)+2f(b)=f(f(a+b)).$$`
		)
	},
	imo2001: {
		title: 'IMO 2001 Problem 1',
		topic: 'Geometry',
		difficulty: '7.0',
		html: renderMath(
			String.raw`Let $ABC$ be an acute-angled triangle with $O$ as its circumcenter. Let $P$ on line $BC$ be the foot of the altitude from $A.$ Assume that $\angle BCA \ge \angle ABC + 30^\circ.$ Prove that $\angle CAB + \angle COP < 90^\circ.$`
		)
	},
	imo1975: {
		title: 'IMO 1975 Problem 4',
		topic: 'Number theory',
		difficulty: '6.9',
		html: renderMath(
			String.raw`When $4444^{4444}$ is written in decimal notation, the sum of its digits is $A.$ Let $B$ be the sum of the digits of $A.$ Find the sum of the digits of $B.$`
		)
	},
	aime1983: {
		title: 'AIME 1983 Problem 6',
		topic: 'Number theory',
		difficulty: '3.0',
		html: renderMath(
			String.raw`Let $a_n = 6^n + 8^n.$ Determine the remainder on dividing $a_{83}$ by $49.$`
		)
	}
} satisfies Record<string, Problem>;

export type Problems = typeof problems;
