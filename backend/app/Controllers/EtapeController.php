<?php
require_once __DIR__ . '/../Core/Controller.php';
require_once __DIR__ . '/../Models/Etape.php';

class EtapeController extends Controller
{

    private $etapeModel;

    public function __construct()
    {
        $this->etapeModel = new Etape();
    }

    public function list()
    {
        $id_jeu = $_GET['id_jeu'] ?? null;
        $etapes = $this->etapeModel->getAll($id_jeu);
        $this->sendSuccess($etapes, "Liste des étapes");
    }
}
