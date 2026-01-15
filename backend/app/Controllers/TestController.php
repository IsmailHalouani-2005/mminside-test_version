<?php
require_once __DIR__ . '/../Core/Controller.php';
require_once __DIR__ . '/../Core/Database.php';

class TestController extends Controller
{

    public function db()
    {
        try {
            $db = Database::getInstance()->getConnection();
            $stmt = $db->query("SELECT 'Connexion BDD Reussie' as msg");
            $res = $stmt->fetch();

            $this->sendSuccess($res['msg'], "Test DB OK");
        } catch (Exception $e) {
            $this->sendError("Erreur Connexion BDD: " . $e->getMessage(), 500);
        }
    }
}
