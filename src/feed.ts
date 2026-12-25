import config from "./config";
import type { Feed } from "./types";

// The posts, events and timeline from Portfolio.v3, so this site always has the
// same content and categories. Throws when v3 can't be reached, which makes
// Vercel keep serving the last good page.
export async function fetchFeed(): Promise<Feed> {
    const response = await fetch(config.FEED_URL, {
        signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) {
        throw new Error(`Portfolio feed returned ${response.status}`);
    }
    return response.json();
}
