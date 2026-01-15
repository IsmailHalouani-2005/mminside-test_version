// Session storage utilities for maintaining game state across page refreshes

export interface GameSession {
    groupCode: string;
    playerUid: string;
    playerName: string;
    equipeId?: string; // Ajout de l'ID de l'équipe
}

const SESSION_KEY = 'mmi_game_session';

/**
 * Save complete session data to localStorage
 */
export function saveSession(session: GameSession): void {
    try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (e) {
        console.error('Failed to save session:', e);
    }
}

/**
 * Retrieve session data from localStorage
 */
export function getSession(): GameSession | null {
    try {
        const data = localStorage.getItem(SESSION_KEY);
        if (!data) return null;
        return JSON.parse(data) as GameSession;
    } catch (e) {
        console.error('Failed to retrieve session:', e);
        return null;
    }
}

/**
 * Clear session data from localStorage
 */
export function clearSession(): void {
    try {
        localStorage.removeItem(SESSION_KEY);
        // Also clear old keys for backward compatibility
        localStorage.removeItem('groupCode');
    } catch (e) {
        console.error('Failed to clear session:', e);
    }
}

/**
 * Check if a valid session exists
 */
export function hasValidSession(): boolean {
    const session = getSession();
    return !!(session?.groupCode && session?.playerUid);
}
