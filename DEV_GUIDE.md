# Guide de Développement et Déploiement

Ce document explique comment travailler sur le projet en local et comment envoyer les modifications sur le serveur de production.

## 🛠️ Développement Local

Pour tester le projet sur ton ordinateur, tu as besoin de lancer le **Backend** (PHP/SQL) et le **Frontend** (Next.js).

### 1. Lancer le Backend (PHP)
Le backend se trouve dans le dossier `/backend`.
Si tu as PHP installé, tu peux lancer un serveur local depuis la racine du projet :
```powershell
php -S localhost:8000 -t backend/ backend/router.php
```
> **Note :** Le fichier `router.php` est essentiel pour que l'API fonctionne en local (car il remplace le .htaccess du serveur).
> **Note :** Ton MySQL étant sur le port **3307**, le code a été configuré pour s'y connecter automatiquement en local. Si tu as un souci avec **phpMyAdmin**, modifie le fichier `config.inc.php` de XAMPP pour utiliser `127.0.0.1:3307` comme hôte. Verifie que ton serveur SQL (XAMPP/WAMP) est allumé et qu'une base de données `bs5d` existe avec les tables (voir `/sql/bs5d.sql`).

### 2. Configurer le Frontend
Le fichier `mminside/.env.local` contient l'URL de ton API locale :
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```
*(Ce fichier est ignoré par Git, il n'impacte pas les autres membres de l'équipe).*

### 3. Lancer le Frontend
```powershell
cd mminside
npm run dev
```
Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

---

## 🚀 Déploiement en Production

Une fois que tes tests locaux sont validés, voici comment déployer sur le serveur `https://bs5d.23.gremmi.fr/`.

### 1. Build du Frontend
Pour le déploiement, on force l'URL de l'API de production lors du build.
Dans le dossier `mminside/` :
```powershell
$env:NEXT_PUBLIC_API_URL="https://bs5d.23.gremmi.fr/backend/api"; npm run build
```

### 2. Envoi sur le serveur (via SCP)
Une fois le build terminé (dossier `out/` créé), envoie-le sur le serveur :
```powershell
scp -r out bs5d@23.gremmi.fr:web_new
```

### 3. Mise en ligne (via SSH)
Connecte-toi au serveur pour remplacer l'ancienne version :
```powershell
ssh bs5d@23.gremmi.fr "rm -rf web/* && cp -r web_new/* web/ && rm -rf web_new"
```

---

## 📝 Résumé des changements
- **Local** : `backend/config/connect.php` utilise `localhost` par défaut.
- **Production** : Le serveur utilise ses propres variables d'environnement (`getenv('DBHOST')`).
- **Git** : Le dossier `.idea` est ignoré et a été supprimé du dépôt distant.
