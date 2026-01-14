# Guide de Développement et Déploiement

Ce document explique comment travailler sur le projet en local et comment envoyer les modifications sur le serveur de production.

## 🛠️ Développement Local

Pour tester le projet sur ton ordinateur, tu as besoin de lancer le **Backend** (PHP/SQL) et le **Frontend** (Next.js).

### ⚡ Démarrage Rapide (Recommandé)
Un script a été créé pour lancer tout l'environnement d'un coup (Tunnel + Backend + Frontend).

1.  Double-clique sur **`start_dev.bat`** à la racine du projet.
2.  Dans la fenêtre "SSH Tunnel", entre le mot de passe : `eeL4Eithohningoo3eez`
3.  C'est tout ! Ton site est accessible sur [http://localhost:3000](http://localhost:3000).

---

### Méthode Manuelle (En cas de problème)

### 1. Pré-requis : Le Tunnel SSH
**SUPER IMPORTANT** : L'accès direct à la base de données est bloqué. Pour que ton site local fonctionne, tu dois créer un "tunnel" qui redirige le port de la base de données vers ton ordinateur.

1.  Ouvre un terminal (PowerShell ou CMD).
2.  Lance cette commande et laisse le terminal **OUVERT** (ne le ferme pas tant que tu développes) :
    ```powershell
    ssh -L 3308:127.0.0.1:3306 bs5d@23.gremmi.fr
    ```
    *(Le mot de passe est celui habituel : eeL4Eithohningoo3eez)*
    
    > **Explication :** Tout ce qui arrive sur ton port `3308` local est envoyé vers le port `3306` du serveur distant.

### 2. Le Backend (PHP)
Le backend est configuré pour utiliser ce tunnel automatiquement quand il tourne en local.

Lance le serveur PHP dans un **NOUVEAU terminal** :
```powershell
php -S localhost:8000 backend/router.php
```

### 3. Configurer le Frontend
Le fichier `mminside/.env.local` doit contenir l'URL de ton API locale :
```
NEXT_PUBLIC_API_URL=http://localhost:8000/backend/api
```
*(C'est déjà fait, mais vérifie si tu as des soucis).*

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
- **Local** : `backend/config/connect.php` utilise le tunnel SSH `localhost:3308` par défaut.
- **Production** : Le serveur utilise ses propres variables d'environnement (`getenv('DBHOST')`).
- **Git** : Le dossier `.idea` est ignoré et a été supprimé du dépôt distant.
