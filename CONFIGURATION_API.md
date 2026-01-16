# Guide de Configuration et Architecture API

Ce document explique le fonctionnement de la communication entre le Frontend (MMInside) et le Backend (PHP), ainsi que la configuration pour le déploiement.

## 1. Vue d'Ensemble Architecture

L'application suit une architecture découplée :

1.  **Frontend (Next.js)** : L'application React qui tourne dans le navigateur de l'utilisateur.
2.  **Service API (`mminside/services/api.ts`)** : Le point central dans le code frontend qui effectue tous les appels réseaux.
3.  **Backend (`backend/api_v2.php`)** : **L'unique point d'entrée** de l'API. Il n'y a plus de fichiers éparpillés.
4.  **Routeur & Contrôleurs** : `api_v2.php` analyse l'URL et redirige vers le bon contrôleur PHP (Equipe, Joueur, etc.).

## 2. Configuration (Environment Variables)

Le frontend a besoin de savoir où se trouve le backend. Cela se configure via une variable d'environnement.

### En Local
Dans le fichier `mminside/.env.local` :
```env
# Pointe vers votre serveur PHP local (port 8000 par défaut avec 'php -S')
NEXT_PUBLIC_API_URL=http://localhost:8000/api_v2.php
```

### En Production (Mise en ligne)
Lorsque vous déploierez le site (Vercel, Netlify, etc.), vous devrez définir cette même variable d'environnement dans les réglages du projet :

```env
# Exemple d'URL de production
NEXT_PUBLIC_API_URL=https://votre-domaine.com/backend/api_v2.php
```

**Important** : Le code du frontend (`api.ts`) s'adapte automatiquement à cette variable. Vous n'avez PAS besoin de changer le code TypeScript pour passer de local à PROD.

## 3. Le Backend Unifié (`api_v2.php`)

Si vous êtes confus sur "où sont les routes", rappelez-vous : **Tout part de `backend/api_v2.php`**.

Ce fichier contient la liste de toutes les URLs disponibles. Exemple :
```php
$router->add('GET', '/equipe/dashboard', 'EquipeController', 'dashboard');
```
Cela signifie que si le frontend appelle `[API_URL]/equipe/dashboard`, c'est la fonction `dashboard()` dans `backend/app/Controllers/EquipeController.php` qui répondra.

## 4. Troubleshooting / En cas de problème

**"Ca ne marche pas localement !"**
1.  Vérifiez que votre serveur PHP tourne bien (`php -S localhost:8000`).
2.  Vérifiez que `NEXT_PUBLIC_API_URL` dans `.env.local` correspond bien à l'adresse de ce serveur.
3.  Si vous avez changé le port (ex: 8080), mettez à jour le `.env.local` et redémarrez le frontend (`npm run dev`).

**"Erreur CORS (Cross-Origin)"**
1.  Le fichier `api_v2.php` gère déjà les headers CORS au tout début.
2.  Assurez-vous que vous appelez bien `api_v2.php` et pas un autre fichier PHP qui n'aurait pas ces headers.

**"404 Not Found sur l'API"**
1.  Vérifiez dans `backend/api_v2.php` que la route existe bien (lignes `$router->add(...)`).
2.  Vérifiez l'URL exacte appelée dans l'onglet "Réseau" de votre navigateur.
