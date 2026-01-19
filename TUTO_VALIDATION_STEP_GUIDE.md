# Guide : Synchronisation d'Équipe (Sync Lock) - Utilisation Optionnelle

## 🎯 Principe

La synchronisation d'équipe est **optionnelle** et **à la carte**. Tu décides dans chaque composant de jeu si tu veux bloquer la progression ou non.

---

## 📦 Fonctions Disponibles

### Option 1 : Smart Validation (Recommandé) ⭐

```typescript
import { validateAndProgress } from '@/services/api';

const result = await validateAndProgress(playerId, equipeId, levelId, stepNumber, score);
```

**Avantage** : Fait tout en un seul appel (validation + vérification)

### Option 2 : Validation Manuelle

```typescript
import { validateStep, checkStepCompletion } from '@/services/api';

// 1. Valider
await validateStep(playerId, levelId, stepNumber, score);

// 2. Vérifier
const result = await checkStepCompletion(equipeId, levelId, stepNumber);
```

**Avantage** : Plus de contrôle granulaire

### Réponse (identique pour les 2 options)
```typescript
{
  complete: boolean,        // true si tout le monde a fini
  validated: number,        // Nombre de joueurs ayant validé
  required: number,         // Nombre total de joueurs
  missing: [                // Liste des joueurs manquants
    { id: 3, nom: "Paul" },
    { id: 4, nom: "Marie" }
  ]
}
```

---

## ✅ Scénario 1 : AVEC Synchronisation

**Exemple** : MMI Explorer (3 manches), tu veux que tout le monde finisse la manche 1 avant de passer à la manche 2.

```typescript
// MMIExplorer.tsx
import { validateStep, checkStepCompletion } from '@/services/api';
import { getSession } from '@/lib/session';

export default function MMIExplorer() {
    const [currentManche, setCurrentManche] = useState(1);
    const [isWaiting, setIsWaiting] = useState(false);
    const [waitingInfo, setWaitingInfo] = useState(null);

    const handleFinishManche = async (score: number) => {
        const session = getSession();
        const playerId = parseInt(session?.playerUid || '0');
        const equipeId = parseInt(session?.equipeId || '0');
        const levelId = 3; // MMI Explorer

        // 1. Valider la manche pour ce joueur
        await validateStep(playerId, levelId, currentManche, score);

        // 2. Vérifier si TOUT LE MONDE a fini cette manche
        const check = await checkStepCompletion(equipeId, levelId, currentManche);

        if (!check.complete) {
            // Pas tout le monde → Bloquer et afficher écran d'attente
            setIsWaiting(true);
            setWaitingInfo(check);
            return;
        }

        // 3. Tout le monde a fini → Passer à la manche suivante
        setIsWaiting(false);
        if (currentManche < 3) {
            setCurrentManche(prev => prev + 1);
        } else {
            // Toutes les manches terminées
            goToNextLevel();
        }
    };

    if (isWaiting) {
        return (
            <div className="waiting-screen">
                <h2>En attente des autres joueurs...</h2>
                <p>{waitingInfo.validated}/{waitingInfo.required} ont terminé</p>
                <ul>
                    {waitingInfo.missing.map(p => (
                        <li key={p.id}>{p.nom}</li>
                    ))}
                </ul>
                <button onClick={() => checkStepCompletion(...)}>
                    Rafraîchir
                </button>
            </div>
        );
    }

    return (
        <div>
            <h2>Manche {currentManche}/3</h2>
            {/* Ton jeu ici */}
            <button onClick={() => handleFinishManche(100)}>
                Terminer la manche
            </button>
        </div>
    );
}
```

---

## ❌ Scénario 2 : SANS Synchronisation

**Exemple** : Rébus (1 étape), chaque joueur avance à son rythme.

```typescript
// Rebus.tsx
import { validateStep } from '@/services/api';
import { useGameState } from '@/hooks/useGameState';

export default function Rebus() {
    const { goToNextStep } = useGameState();

    const handleFinish = async (score: number) => {
        const session = getSession();
        const playerId = parseInt(session?.playerUid || '0');
        const levelId = 1; // Rébus

        // 1. Valider l'étape pour ce joueur
        await validateStep(playerId, levelId, 1, score);

        // 2. Passer direct à l'étape suivante (PAS de vérification)
        goToNextStep();
    };

    return (
        <div>
            <h2>Rébus du Secrétariat</h2>
            {/* Ton jeu ici */}
            <button onClick={() => handleFinish(100)}>
                Terminer
            </button>
        </div>
    );
}
```

---

## 🔄 Polling pour l'écran d'attente

Si tu veux rafraîchir automatiquement l'écran d'attente :

```typescript
useEffect(() => {
    if (!isWaiting) return;

    const interval = setInterval(async () => {
        const check = await checkStepCompletion(equipeId, levelId, currentManche);
        setWaitingInfo(check);
        
        if (check.complete) {
            // Tout le monde a fini pendant qu'on attendait
            setIsWaiting(false);
            setCurrentManche(prev => prev + 1);
        }
    }, 3000); // Vérifier toutes les 3 secondes

    return () => clearInterval(interval);
}, [isWaiting, currentManche]);
```

---

## 📋 Checklist d'implémentation

### Pour un jeu AVEC synchro
- [ ] Importer `checkStepCompletion`
- [ ] Appeler après `validateStep`
- [ ] Créer un écran d'attente si `!check.complete`
- [ ] Optionnel : Ajouter un polling pour rafraîchir

### Pour un jeu SANS synchro
- [ ] Importer seulement `validateStep`
- [ ] Appeler `validateStep` puis `goToNextStep()`
- [ ] C'est tout ! 🎉

---

## 🎮 Recommandations par type de jeu

| Type de jeu | Synchro ? | Raison |
|-------------|-----------|--------|
| **Quiz individuel** | ❌ Non | Chacun son rythme |
| **Énigme collaborative** | ✅ Oui | Besoin de discuter ensemble |
| **Mini-jeu compétitif** | ✅ Oui | Équité (pas d'avantage temps) |
| **Dialogue narratif** | ❌ Non | Lecture individuelle |
| **Épreuve physique** | ⚠️ Au choix | Selon si c'est en équipe ou solo |

---

## ⚠️ Points d'attention

1. **Session** : Vérifie que `getSession()` retourne bien `playerUid` et `equipeId`
2. **Gestion d'erreurs** : Wrap les appels API dans des `try/catch`
3. **UX** : Affiche toujours qui manque pour éviter la frustration
4. **Performance** : Si polling, ne descends pas en dessous de 2-3 secondes

---

## 🚀 Résumé

- **L'endpoint existe** : `checkStepCompletion` est prêt à l'emploi
- **Tu choisis** : Utilise-le ou pas, selon le jeu
- **Pas de config globale** : Chaque composant décide pour lui-même
- **Flexible** : Tu peux changer d'avis à tout moment

Bon courage ! 🎓
