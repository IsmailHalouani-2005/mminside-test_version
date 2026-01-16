# Documentation API - Module Joueur

## 1. Lister tous les joueurs
Récupère la liste de tous les joueurs inscrits.

**Endpoint**
`GET /api_v2.php/joueur/list`

**Exemple de requête**
`GET http://localhost:8000/api_v2.php/joueur/list`

**Exemple de réponse**
```json
{
    "status": true,
    "data": [
        { "id": 1, "nom": "Joueur 1" },
        { "id": 2, "nom": "Joueur 2" }
    ],
    "msg": "Liste des joueurs"
}
```

## 2. Sélectionner un joueur
Récupère les détails d'un joueur spécifique via son ID.

**Endpoint**
`GET /api_v2.php/joueur/select`

**Paramètres (Query)**
- `id` (Requis) : ID du joueur (int)

**Exemple de requête**
`GET http://localhost:8000/api_v2.php/joueur/select?id=1`

**Exemple de réponse**
```json
{
    "status": true,
    "data": { "id": 1, "nom": "Joueur 1" },
    "msg": "Joueur trouvé"
}
```

## 3. Ajouter un joueur
Enregistre un nouveau joueur.

**Endpoint**
`POST /api_v2.php/joueur/add`

**Paramètres (Body JSON)**
- `nom` (Requis) : Nom du joueur (string)

**Exemple de requête**
`POST http://localhost:8000/api_v2.php/joueur/add`
Content-Type: application/json
```json
{
    "nom": "Nouveau Joueur"
}
```

**Exemple de réponse**
```json
{
    "status": true,
    "data": "42",
    "msg": "Joueur créé"
}
```

