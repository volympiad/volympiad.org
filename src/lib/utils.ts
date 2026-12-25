import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Joins class names; of two Tailwind classes that conflict, the later one wins. */
export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
