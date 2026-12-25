import { redirect } from '@sveltejs/kit';

// A real HTTP redirect needs the server; the page around it is prerendered.
export const prerender = false;

/** The team page is gone for now, so the redirect is a temporary one. */
export const GET = () => redirect(307, '/');
