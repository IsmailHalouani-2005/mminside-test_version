// --- CONFIGURATION OPTION 2 ---
// L'adresse de ton API sur le serveur PHP intégré
const API_URL = "http://localhost:8000/backend/api";

/**
 * Fonction universelle pour parler à l'API
 * @param {string} endpoint - La fin de l'URL (ex: "jeu/list")
 * @param {object|null} params - Les données à envoyer (null pour un GET)
 */
async function callAPI(endpoint, params = null) {
    try {
        // Préparation de l'URL complète
        // Astuce : On gère le cas où l'URL propre ne marche pas sur php -S
        let url = `${API_URL}/${endpoint}`;

        let options = {
            method: "GET",
            headers: {}
        };

        // Si on envoie des données (POST)
        if (params) {
            options.method = "POST";
            const formData = new FormData();
            for (const key in params) {
                formData.append(key, params[key]);
            }
            options.body = formData;
        }

        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const json = await response.json();
        return json;

    } catch (error) {
        console.error("Erreur API :", error);
        // On retourne false pour gérer l'erreur dans le code principal
        return { status: false, msg: error.message };
    }
}