/**
 * Joins class names. The components that come from the Database ask for it under this name; there it also settles
 * which of two classes for the same thing counts, so give them none here that they set themselves.
 */
export const cn = (...classes: (string | undefined)[]): string => classes.filter(Boolean).join(' ');
