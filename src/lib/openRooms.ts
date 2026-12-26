import { links, site } from './siteConfig.ts';

const TIMEOUT_MS = 5000;

/**
 * How many public rooms are open in the Arena, or `null` without an answer. The Arena may be out of
 * reach at any time and the page is complete without this number, so that is not an error here.
 *
 * The Arena answers the live site only; a local copy or a preview does not ask it.
 */
export async function countOpenRooms(): Promise<number | null> {
	if (location.origin !== site.url) return null;
	try {
		const response = await fetch(links.lobby, {
			credentials: 'omit',
			signal: AbortSignal.timeout(TIMEOUT_MS)
		});
		if (!response.ok) return null;
		const lobby: { rooms?: unknown } | null = await response.json();
		return Array.isArray(lobby?.rooms) ? lobby.rooms.length : null;
	} catch {
		return null;
	}
}
