# Architecture du Projet Escape Game (Client V0)

Ce projet est la partie **Mobile Client** de l'Escape Game.
Il s'agit d'une application **Next.js (Static Export)** conçue pour être hébergée simplement et discuter avec une API PHP.

## 📂 Structure des Dossiers

L'architecture est dite "**Feature-Based**" (par fonctionnalité) pour faciliter le travail en équipe.

```text
app-jeu/
│
├── app/                  # ROUTING & PAGES (Next.js App Router)
│   ├── page.tsx          # Accueil
│   ├── layout.tsx        # Layout global (fontes, css global)
│   └── jeu/             
│       ├── page.tsx      # ⚠️ LE CERVEAU DU JEU (Machine à états)
│       └── onboarding/   # Page de vérification des capteurs
│
├── components/           # FONCTIONNALITÉS (Chaque étape a son dossier)
│   ├── 01_RebusSecretariat/
│   ├── 02_Geoguesseur/
│   ├── ...
│   └── shared/           # Composants réutilisables (Boutons, Debug, UI...)
│
├── hooks/                # LOGIQUE GLOBALE (Hooks React)
│   ├── useGameState.ts   # Gère l'étape actuelle et le score
│   └── useSync.ts        # Polling (boucle) qui discute avec le serveur PHP
│
├── services/             # COMMUNICATION SERVEUR
│   └── mockApi.ts        # Fausse API pour dev sans PHP (V0)
│
└── types/                # TYPESCRIPT & CONFIGURATION
    └── game.ts           # ⚠️ SINGLE SOURCE OF TRUTH (Liste des étapes)
```

## 🧠 Concepts Clés

### 1. La "Single Source of Truth" (`types/game.ts`)
C'est le fichier le plus important. Il contient la liste `ALL_STEPS`.
C'est lui qui définit l'ordre du jeu et génère automatiquement les types TypeScript pour éviter les bugs.

### 2. La Machine à États (`app/jeu/page.tsx`)
Contrairement à un site web classique avec une URL par page, **le jeu reste sur l'URL `/jeu`**.
Le composant `page.tsx` regarde l'état `currentStep` et affiche le bon composant (`RebusContainer`, `ShakeGame`, etc.) dynamiquement.

### 3. Synchronisation
Synchronisation : Pas de WebSockets. Utilisation d'un bouton 'Suivant' qui vérifie via un appel API PHP si les 4 joueurs de l'équipe ont validé leur étape (statut en BDD).

---

## 👨‍💻 Guide Développeur : Comment ajouter une étape ?

Vous voulez ajouter une étape "L'Enigme Finale" ? Suivez ces 3 étapes :

### Étape 1 : Déclarez l'étape
Allez dans `types/game.ts` et ajoutez son ID dans le tableau :
```typescript
export const ALL_STEPS = [
    // ...
    '05_PireDateLestideau',
    '06_EnigmeFinale', // <--- Ici
    'FIN'
] as const;
```

### Étape 2 : Créez le composant
Créez `components/06_EnigmeFinale/FinaleContainer.tsx` :
```tsx
export default function FinaleContainer() {
    return (
        <DebugWrapper title="06. Enigme Finale" nextStep="FIN">
            <p>Mon super contenu...</p>
        </DebugWrapper>
    );
}
```

### Étape 3 : Ajoutez-la au Switch
Allez dans `app/jeu/page.tsx`, importez votre composant et ajoutez le `case` :
```tsx
case '06_EnigmeFinale':
    return <FinaleContainer />;
```

✅ **C'est tout !**
- Le bouton de Debug apparaîtra automatiquement.
- TypeScript validera que vous n'avez pas fait de faute de frappe.
