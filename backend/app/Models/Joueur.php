<?php
require_once __DIR__ . '/../Core/Model.php';

class Joueur extends Model
{

    public function getAll()
    {
        return $this->fetchAll("SELECT * FROM Joueur");
    }

    public function find($id)
    {
        return $this->fetchOne("SELECT * FROM Joueur WHERE id = :id", [':id' => $id]);
    }

    public function create($nom)
    {
        $sql = "INSERT INTO Joueur (nom) VALUES (:nom)";
        $this->query($sql, [':nom' => $nom]);
        return $this->lastInsertId();
    }
}
