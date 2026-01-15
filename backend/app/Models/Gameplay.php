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
}
