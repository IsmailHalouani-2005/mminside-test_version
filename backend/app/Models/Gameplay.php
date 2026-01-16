<?php
require_once __DIR__ . '/../Core/Model.php';

class Gameplay extends Model
{

    public function getTeamProgress($id_e)
    {
        $sql = "SELECT tp.*, e.nom as nom_etape 
                FROM TeamProgression tp
                JOIN EtapeLvl e ON tp.id_lvl = e.id
                WHERE tp.id_e = :id_e";
        return $this->fetchOne($sql, [':id_e' => $id_e]);
    }

    public function saveTeamProgress($id_e, $id_lvl, $current_step)
    {
        // 1. Vérifier si l'équipe a déjà une sauvegarde
        $check = $this->fetchOne("SELECT id FROM TeamProgression WHERE id_e = :id_e", [':id_e' => $id_e]);

        if (!$check) {
            // Création
            $lvl = $id_lvl ?: 1;
            $step = $current_step ?: '01_RebusSecretariat';
            $sql = "INSERT INTO TeamProgression (id_e, id_lvl, current_step) VALUES (:id_e, :lvl, :step)";
            $this->query($sql, [':id_e' => $id_e, ':lvl' => $lvl, ':step' => $step]);
        } else {
            // Mise à jour
            $updates = [];
            $params = [':id_e' => $id_e];

            if ($id_lvl !== null) {
                $updates[] = "id_lvl = :id_lvl";
                $params[':id_lvl'] = $id_lvl;
            }
            if ($current_step !== null) {
                $updates[] = "current_step = :current_step";
                $params[':current_step'] = $current_step;
            }

            if (!empty($updates)) {
                $sql = "UPDATE TeamProgression SET " . implode(', ', $updates) . " WHERE id_e = :id_e";
                $this->query($sql, $params);
            }
        }
    }

    public function updatePlayerProgress($id_e, $id_j, $id_lvl)
    {
        // Vérifier existence
        $check = $this->fetchOne("SELECT id FROM Progression WHERE id_e = :id_e AND id_j = :id_j", [
            ':id_e' => $id_e,
            ':id_j' => $id_j
        ]);

        if (!$check) {
            $sql = "INSERT INTO Progression (id_e, id_j, id_lvl) VALUES (:id_e, :id_j, :id_lvl)";
            $this->query($sql, [':id_e' => $id_e, ':id_j' => $id_j, ':id_lvl' => $id_lvl]);
        } else {
            $sql = "UPDATE Progression SET id_lvl = :id_lvl WHERE id_e = :id_e AND id_j = :id_j";
            $this->query($sql, [':id_e' => $id_e, ':id_j' => $id_j, ':id_lvl' => $id_lvl]);
        }
    }

    // --- SUB-STEPS / MANCHES (Table validate) ---

    // Valider une étape interne (ex: Manche 1 du jeu MMI Explorer)
    public function validateStep($id_j, $id_lvl, $step, $score)
    {
        // On insère simplement une ligne dans 'validate' pour dire "C'est fait"
        // Le SQL "INSERT" suffit généralement pour un historique
        $sql = "INSERT INTO validate (id_j, id_lvl, step, score) VALUES (:id_j, :id_lvl, :step, :score)";
        $this->query($sql, [
            ':id_j' => $id_j,
            ':id_lvl' => $id_lvl,
            ':step' => $step,
            ':score' => $score
        ]);
        return $this->lastInsertId();
    }

    // Récupérer les "Manches" validées pour une équipe sur un niveau donné
    public function getTeamValidatedSteps($id_e, $id_lvl)
    {
        // On récupère toutes les lignes de 'validate' pour les joueurs de cette équipe sur ce niveau
        // Cela permet au front de savoir "Qui a fini quoi"
        $sql = "SELECT v.*, j.nom as nom_joueur 
                FROM validate v
                JOIN Joueur j ON v.id_j = j.id
                JOIN EquipeJoueurs ej ON j.id = ej.id_j
                WHERE ej.id_e = :id_e AND v.id_lvl = :id_lvl
                ORDER BY v.step ASC, v.created_at ASC";

        return $this->fetchAll($sql, [':id_e' => $id_e, ':id_lvl' => $id_lvl]);
    }

    // Vérifier si le niveau est complété pour toute l'équipe
    public function checkLevelStatus($id_e, $id_lvl)
    {
        // 1. Récupérer le nombre de steps requis pour ce niveau
        $etape = $this->fetchOne("SELECT num_step FROM EtapeLvl WHERE id = :id", [':id' => $id_lvl]);
        if (!$etape)
            return ['status' => false, 'msg' => "Niveau inconnu"];

        $stepsRequired = (int) $etape['num_step'];

        // 2. Récupérer les joueurs de l'équipe
        $players = $this->fetchAll("SELECT id_j FROM EquipeJoueurs WHERE id_e = :id_e", [':id_e' => $id_e]);
        if (empty($players))
            return ['status' => false, 'msg' => "Aucun joueur dans l'équipe"];

        $missingPlayers = [];

        foreach ($players as $p) {
            $id_j = $p['id_j'];

            // Compter combien de steps distincts ce joueur a validé pour ce niveau
            // On compte les 'step' distincts car un joueur peut avoir validé plusieurs fois la même (erreur de clic ou autre)
            $validations = $this->fetchOne(
                "SELECT COUNT(DISTINCT step) as count FROM validate WHERE id_j = :id_j AND id_lvl = :id_lvl",
                [':id_j' => $id_j, ':id_lvl' => $id_lvl]
            );

            $count = $validations ? (int) $validations['count'] : 0;

            if ($count < $stepsRequired) {
                // Recuperer le nom du joueur pour l'affichage
                $joueur = $this->fetchOne("SELECT nom FROM Joueur WHERE id = :id", [':id' => $id_j]);
                $missingPlayers[] = $joueur ? $joueur['nom'] : "Joueur #$id_j";
            }
        }

        if (count($missingPlayers) > 0) {
            return [
                'status' => false,
                'missing' => $missingPlayers,
                'required' => $stepsRequired
            ];
        }

        return ['status' => true];
    }

}

