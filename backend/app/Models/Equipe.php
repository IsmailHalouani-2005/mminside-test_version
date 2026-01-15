<?php
require_once __DIR__ . '/../Core/Model.php';

class Equipe extends Model
{

    public function getAll()
    {
        return $this->fetchAll("SELECT * FROM Equipe");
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
        return $this->lastInsertId();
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
