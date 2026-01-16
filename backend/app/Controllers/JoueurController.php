<?php
require_once __DIR__ . '/../Core/Controller.php';
require_once __DIR__ . '/../Models/Joueur.php';

class JoueurController extends Controller
{

    private $joueurModel;

    public function __construct()
    {
        $this->joueurModel = new Joueur();
    }

    public function list()
    {
        $joueurs = $this->joueurModel->getAll();
        $this->sendSuccess($joueurs, "Liste des joueurs");
    }

    public function select()
    {
        if (!isset($_GET['id'])) {
            $this->sendError("id du joueur manquant");
        }
        $joueur = $this->joueurModel->find($_GET['id']);
        $this->sendSuccess($joueur, "Joueur trouvé");
    }

    public function add()
    {
        $input = $this->getInput();
        if (isset($input["nom"])) {
            try {
                $id = $this->joueurModel->create($input['nom']); //Je créé un joueurModel et je lui applique la  fonction crate
                $this->sendSuccess($id, "Joueur créé");
            } catch (Exception $e) {
                $this->sendError("Erreur création joueur: " . $e->getMessage());
            }
        } else {
            $this->sendError("Nom du joueur manquant");
        }
    }
}
