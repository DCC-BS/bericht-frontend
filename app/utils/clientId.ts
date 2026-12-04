import { generateUUID } from "~/utils/uuid";

const CLIENT_ID_KEY = "bericht_client_id";

let cachedClientId: string | undefined;

/**
 * Returns a persistent, random client id stored in localStorage.
 *
 * The id is sent as `X-Client-Id` header and pseudonymized by the backend
 * for usage tracking. Falls back to an in-memory id when localStorage is
 * not available (e.g. private mode or SSR).
 *
 * @returns The client id
 */
export function getClientId(): string {
    if (cachedClientId) {
        return cachedClientId;
    }

    try {
        const existingId = localStorage.getItem(CLIENT_ID_KEY);
        if (existingId) {
            cachedClientId = existingId;
            return existingId;
        }

        const newId = generateUUID();
        localStorage.setItem(CLIENT_ID_KEY, newId);
        cachedClientId = newId;
    } catch {
        cachedClientId = generateUUID();
    }

    return cachedClientId;
}

/**
 * Headers to send with every request to the app's own API routes.
 *
 * @returns The request headers
 */
export function apiHeaders(): Record<string, string> {
    return { "X-Client-Id": getClientId() };
}
