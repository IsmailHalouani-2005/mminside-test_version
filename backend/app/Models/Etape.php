<?php
require_once __DIR__ . '/../Core/Model.php';

class Etape extends Model
{

    public function getAll($id_jeu = null)
    {
        $sql = "SELECT * FROM EtapeLvl";
        $params = [];

        if ($id_jeu) {
            $sql .= " WHERE id_jeu = :id_jeu";
            $params[':id_jeu'] = $id_jeu;
        }

        return $this->fetchAll($sql, $params);
    }
}
