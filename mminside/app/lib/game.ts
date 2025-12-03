import { rtdb } from "@/app/lib/firebase"; // Vérifie bien ton chemin d'import (src/lib ou src/app/lib)
import { ref, set, get, child, update, remove, onDisconnect, serverTimestamp } from "firebase/database";
import { getAuth, signInAnonymously } from "firebase/auth";

const auth = getAuth();

async function getUser() {
    if (auth.currentUser) return auth.currentUser;
    const userCred = await signInAnonymously(auth);
    return userCred.user;
}

export function generateGroupCode(length = 4) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
}

// --- PRESENCE ---
const attachDisconnectHandler = (playerRef: any) => {
    onDisconnect(playerRef).update({
        isOnline: false,
        lastSeen: serverTimestamp()
    });
};

export const keepAlive = async (code: string) => {
    const user = await getUser();
    const codeUpperCase = code.toUpperCase();
    const playerRef = ref(rtdb, `rooms/${codeUpperCase}/players/${user.uid}`);

    await update(playerRef, {
        isOnline: true,
        lastSeen: null
    });
    attachDisconnectHandler(playerRef);
};

export const cleanInactivePlayers = async (code: string) => {
    const codeUpperCase = code.toUpperCase();
    const playersRef = ref(rtdb, `rooms/${codeUpperCase}/players`);

    const snapshot = await get(playersRef);
    if (!snapshot.exists()) return;

    const players = snapshot.val();
    const now = Date.now();
    const TIMEOUT = 5 * 60 * 1000; // 5 minutes

    for (const [uid, player] of Object.entries(players) as [string, any][]) {
        if (player.isOnline === false && player.lastSeen) {
            if (now - player.lastSeen > TIMEOUT) {
                await remove(child(playersRef, uid));
            }
        }
    }
};

// --- ACTIONS DU JEU ---

export const createRoom = async (pseudo: string) => {
    const user = await getUser();
    const uid = user.uid;
    const code = generateGroupCode();
    const roomRef = ref(rtdb, `rooms/${code}`);

    const initialData = {
        status: "LOBBY",
        createdAt: Date.now(),
        hostId: uid,
        teamName: "", // On initialise le nom d'équipe vide
        players: {
            [uid]: {
                pseudo: pseudo,
                isReady: false,
                avatar: "default",
                joinedAt: Date.now(),
                isOnline: true
            }
        },
        currentStep: 0
    };

    await set(roomRef, initialData);
    attachDisconnectHandler(child(ref(rtdb, `rooms/${code}/players`), uid));
    return { code, uid };
};

export const joinRoom = async (code: string, pseudo: string) => {
    const codeUpperCase = code.toUpperCase();
    const roomRef = ref(rtdb, `rooms/${codeUpperCase}`);

    const snapshot = await get(roomRef);
    if (!snapshot.exists()) throw new Error("Room introuvable");

    const user = await getUser();
    const uid = user.uid;
    const playerRef = child(roomRef, `players/${uid}`);

    await update(playerRef, {
        pseudo: pseudo,
        isReady: false,
        joinedAt: Date.now(),
        isOnline: true
    });

    attachDisconnectHandler(playerRef);
    return { code: codeUpperCase, uid };
};

export const togglePlayerReady = async (code: string, isReady: boolean) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    const codeUpperCase = code.toUpperCase();
    await update(ref(rtdb, `rooms/${codeUpperCase}/players/${uid}`), { isReady });
};

// --- NOUVELLES FONCTIONS ---

// 5. METTRE À JOUR LE NOM DE L'ÉQUIPE
// On utilise un "debounce" côté front pour ne pas appeler ça à chaque lettre
export const updateTeamName = async (code: string, name: string) => {
    const codeUpperCase = code.toUpperCase();
    await update(ref(rtdb, `rooms/${codeUpperCase}`), {
        teamName: name
    });
};

// 6. LANCER LA PARTIE
export const startGame = async (code: string) => {
    const codeUpperCase = code.toUpperCase();
    await update(ref(rtdb, `rooms/${codeUpperCase}`), {
        status: "INGAME",     // Le statut change
        currentStep: 1,       // On passe à l'étape 1 (ex: Intro / Rebus)
        startTime: Date.now() // Utile pour le chrono global
    });
};