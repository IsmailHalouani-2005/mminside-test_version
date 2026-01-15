<?php
require_once __DIR__ . '/../Core/Controller.php';
require_once __DIR__ . '/../Models/Jeu.php';

class JeuController extends Controller
{

    private $jeuModel;

    public function __construct()
    {
        $this->jeuModel = new Jeu();
    }

    public function list()
    {
        $jeux = $this->jeuModel->getAll();
        $this->sendSuccess($jeux, "Liste des jeux");
    }

    public function dialogues()
    {
        if (!isset($_GET['id_jeu'])) {
            $this->sendError("id_jeu manquant");
        }
        $dialogues = $this->jeuModel->getDialogues($_GET['id_jeu']);
        $this->sendSuccess($dialogues, "Dialogues du jeu " . $_GET['id_jeu']);
    }
}
