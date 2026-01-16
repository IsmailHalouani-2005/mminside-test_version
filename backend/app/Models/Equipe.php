<?php
require_once __DIR__ . '/../Core/Model.php';

class Equipe extends Model
{

    public function getAll()
    {
        return $this->fetchAll("SELECT * FROM Equipe");
    }

    public function getAllWithProgression()
    {
        // On récupère les équipes AVEC leur progression actuelle
        $sql = "SELECT e.*, tp.id_lvl, tp.current_step, el.nom as nom_etape_bdd
                FROM Equipe e
                LEFT JOIN TeamProgression tp ON e.id = tp.id_e
                LEFT JOIN EtapeLvl el ON tp.id_lvl = el.id";
        return $this->fetchAll($sql);
    }


    public function find($id)
    {
        return $this->fetchOne("SELECT * FROM Equipe WHERE id = :id", [':id' => $id]);
    }

    public function findByCode($code)
    {
        return $this->fetchAll("SELECT * FROM Equipe WHERE code = :code", [':code' => $code]);
    }

    public function create($nom, $gamemaster, $code)
    {
        $sql = "INSERT INTO Equipe (nom, gamemaster, code) VALUES (:nom, :gamemaster, :code)";
        $this->query($sql, [
            ':nom' => $nom,
            ':gamemaster' => $gamemaster,
            ':code' => $code
        ]);

        $id_equipe = $this->lastInsertId();

        // INITIALISATION PROGRESSION (AUTO)
        // On met l'équipe directement à l'étape 1
        $reqProg = "INSERT INTO TeamProgression (id_e, id_lvl, current_step) VALUES (:id_e, 1, '01_RebusSecretariat')";
        $this->query($reqProg, [':id_e' => $id_equipe]);

        return $id_equipe;
    }


    public function addPlayer($id_e, $id_j, $ordre)
    {
        $sql = "INSERT INTO EquipeJoueurs (id_e, id_j, ordre) VALUES (:id_e, :id_j, :ordre)";
        return $this->query($sql, [
            ':id_e' => $id_e,
            ':id_j' => $id_j,
            ':ordre' => $ordre
        ]);
    }

    // Utile pour calculer l'ordre
    public function getPlayerCount($id_e)
    {
        $res = $this->fetchOne("SELECT COUNT(ordre) as count FROM EquipeJoueurs WHERE id_e = :id_e", [':id_e' => $id_e]);
        return $res['count'];
    }

    public function getPlayers($id_e)
    {
        return $this->fetchAll("SELECT * FROM Joueur LEFT JOIN EquipeJoueurs ON Joueur.id = EquipeJoueurs.id_j WHERE EquipeJoueurs.id_e = :id_e", [':id_e' => $id_e]);
    }

    public function getGamemaster($id_e)
    {
        // Récupère le joueur qui est gamemaster de l'équipe
        $sql = "SELECT * FROM Joueur 
                JOIN Equipe ON Equipe.gamemaster = Joueur.id 
                WHERE Equipe.id = :id_e";
        return $this->fetchOne($sql, [':id_e' => $id_e]);
    }
}
