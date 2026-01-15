<?php
require_once __DIR__ . '/../Core/Model.php';

class Jeu extends Model
{

    public function getAll()
    {
        return $this->fetchAll("SELECT * FROM Jeu");
    }

    public function getDialogues($id_jeu)
    {
        return $this->fetchAll("SELECT * FROM Dialogue WHERE id_jeu = :id_jeu ORDER BY step ASC", [':id_jeu' => $id_jeu]);
    }
}
