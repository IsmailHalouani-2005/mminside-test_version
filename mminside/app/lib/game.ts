import {db, rtdb} from "./firebase"; // Ton fichier de config
import { ref, set, get, child, update, onDisconnect } from "firebase/database";
import { getAuth, signInAnonymously } from "firebase/auth";

const auth = getAuth();

// Générateur de code (centralisé ici)
export function generateGroupCode(length = 6) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
}

// 1. CRÉER UNE ROOM
export const createRoom = async (pseudo: string) => {
    // A. On s'assure que l'utilisateur est connecté (anonymement)
    const userCred = await signInAnonymously(auth);
    const uid = userCred.user.uid;

    const code = generateGroupCode();

    // B. On prépare les données initiales
    const roomRef = ref(rtdb, `rooms/${code}`);


    const initialData = {
        status: "LOBBY",
        createdAt: Date.now(),
        hostId: uid, // Celui qui crée est le chef
        players: {
            [uid]: {
                pseudo: pseudo,
                isReady: false,
                avatar: "default",
                joinedAt: Date.now()
            }
        },
        currentStep: 0
    };

    // C. On écrit dans la base
    await set(roomRef, initialData);

    // D. Gérer la déconnexion (si le host quitte, on peut gérer ça plus tard)
    // Pour l'instant on retourne juste les infos
    return { code, uid };
};

// 2. REJOINDRE UNE ROOM
export const joinRoom = async (code: string, pseudo: string) => {
    const codeUpperCase = code.toUpperCase();
    const roomRef = ref(rtdb, `rooms/${codeUpperCase}`);

    // A. Vérifier si la room existe
    const snapshot = await get(roomRef);
    if (!snapshot.exists()) {
        throw new Error("Room introuvable");
    }

    // B. Connexion Anonyme
    const userCred = await signInAnonymously(auth);
    const uid = userCred.user.uid;

    // C. Ajouter le joueur dans la liste "players"
    const playerRef = child(roomRef, `players/${uid}`);

    await update(playerRef, { // "update" pour ne pas écraser les autres champs s'ils existent
        pseudo: pseudo,
        isReady: false,
        joinedAt: Date.now()
    });

    // D. Magie Realtime : Si le joueur perd la connexion, on le marque hors ligne (Optionnel pour l'instant)
    onDisconnect(playerRef).remove();

    return { code: codeUpperCase, uid };
};

// 3. CHANGER LE STATUT "PRÊT"
export const togglePlayerReady = async (code: string, isReady: boolean) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;

    const codeUpperCase = code.toUpperCase();
    const playerRef = ref(rtdb, `rooms/${codeUpperCase}/players/${uid}`);

    await update(playerRef, {
        isReady: isReady
    });
};