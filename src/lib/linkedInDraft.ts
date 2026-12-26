import type {JSONContent} from '@tiptap/core';

const STORAGE_KEY = 'linkedin-post-draft';

// Session storage survives a refresh but is cleared with the tab, so drafts don't linger on shared computers.
// Browsers can block storage or run out of room. The editor works without it, so failures are ignored.

/** Saves the draft for this tab, or clears it when passed null. */
export function saveDraft(draft: JSONContent | null) {
    try {
        if (draft) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
        else sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
}

/** The draft saved in this tab, or null if there isn't a readable one. */
export function loadDraft(): JSONContent | null {
    try {
        return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null');
    } catch {
        return null;
    }
}
