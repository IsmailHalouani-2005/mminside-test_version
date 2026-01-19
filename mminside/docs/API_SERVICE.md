# API Service Frontend - Référence Rapide

Documentation concise des fonctions `mminside/services/api.ts`

---

## 🎮 Gameplay & Progression

```typescript
// 1. Valider une manche pour un joueur
validateStep(idJ, idLvl, step, score)
// Exemple: validateStep(1, 3, 2, 100) → Joueur 1, Niveau 3, Manche 2, Score 100

// 1b. Valider + Vérifier automatiquement (Smart Validation) ⭐ RECOMMANDÉ
validateAndProgress(idJ, idE, idLvl, step, score)
// Retour: { complete: bool, validated, required, missing: [{id, nom}] }
// Fait validateStep + checkStepCompletion en un seul appel

// 2. Récupérer les scores d'une équipe sur un niveau
getTeamScores(idE, idLvl)
// Retour: [{ id_j, step, score, nom_joueur, created_at }, ...]

// 3. Vérifier si toute l'équipe a fini TOUTES les manches d'un niveau
checkTeamLevelCompletion(idE, idLvl)
// Retour: { complete: bool, missing: [{nom, progress}], expected_steps, total_players }

// 4. Vérifier si toute l'équipe a fini UNE manche spécifique (Sync Lock)
checkStepCompletion(idE, idLvl, step)
// Retour: { complete: bool, validated, required, missing: [{id, nom}] }

// 5. Changer le niveau de l'équipe
saveTeamProgress(idE, idLvl, currentStep)
// Exemple: saveTeamProgress(1, 4, '04_TestsDeNolan_Photo')

// 6. Enregistrer la progression individuelle d'un joueur
savePlayerProgress(idE, idJ, currentStep, idLvl)

// 7. Récupérer la progression actuelle d'une équipe
getTeamProgress(idE)
// Retour: { id_lvl, current_step }
```

---

## 👥 Équipes

```typescript
// Créer une équipe
createEquipe(nom, code)
// Retour: ID de l'équipe

// Récupérer une équipe
getEquipe(id)

// Trouver une équipe par code
findEquipeCode(code)

// Liste des joueurs d'une équipe
getPlayersEquipe(equipe)
// Retour: [{ id, nom, is_gm }, ...]

// Ajouter un joueur à une équipe
addNewJoueurEquipe(nom, equipe)
```

