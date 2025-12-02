// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database"; // Pour le Realtime (Jeu)
import { getFirestore } from "firebase/firestore"; // Pour les profils (Leaderboard)
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyC8RFxaM_eC4c4yxwl6BkjsTxsDafT4tkk",
    authDomain: "mminside-3a167.firebaseapp.com",
    databaseURL: "https://mminside-3a167-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "mminside-3a167",
    storageBucket: "mminside-3a167.firebasestorage.app",
    messagingSenderId: "78195695972",
    appId: "1:78195695972:web:81e14d5a24b03538ad9a71",
    measurementId: "G-LNCLG934VQ"
};

// Initialisation (Pattern Singleton pour éviter les erreurs Next.js)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app)

// On exporte les outils
export const rtdb = getDatabase(app);
export const db = getFirestore(app);

