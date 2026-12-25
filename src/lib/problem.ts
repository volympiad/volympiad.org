export type Topic = 'Algebra' | 'Combinatorics' | 'Geometry' | 'Number theory';

/** A contest problem as the previews show it. */
export interface Problem {
	title: string;
	topic: Topic;
	/** From 0 to 10, as in the Database. */
	difficulty: string;
	/** The typeset text; safe to insert, it is made from our own source at build time. */
	html: string;
}
