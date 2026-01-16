<?php
require_once __DIR__ . '/../Core/Controller.php';
require_once __DIR__ . '/../Models/Equipe.php';

class EquipeController extends Controller
{

    private $equipeModel;

    public function __construct()
    {
        $this->equipeModel = new Equipe();
    }

    public function list()
    {
        $equipes = $this->equipeModel->getAll();
        $this->sendSuccess($equipes, "Liste des équipes");
    }

    public function select()
    {
        if (!isset($_GET['id'])) {
            $this->sendError("id de l'équipe manquant");
        }
        $equipe = $this->equipeModel->find($_GET['id']);
        $this->sendSuccess($equipe, "Les donnés de l'équipe");
    }

    public function find()
    {
        if (!isset($_GET['code'])) {
            $this->sendError("code de l'équipe manquant");
        }
        $equipe = $this->equipeModel->findByCode($_GET['code']);
        $this->sendSuccess($equipe, "Les donnés de l'équipe");
    }

    public function add()
    {
        if (isset($_POST["nom"]) && isset($_POST["gamemaster"]) && isset($_POST['code'])) {
            try {
                $id = $this->equipeModel->create($_POST['nom'], $_POST['gamemaster'], $_POST['code']);
                $this->sendSuccess($id, "Équipe créée avec succès");
            } catch (Exception $e) {
                $this->sendError("Erreur lors de la création de l'équipe: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres 'nom', 'gamemaster' ou 'code' manquants");
        }
    }

    public function addPlayer()
    {
        if (isset($_POST["id_e"]) && isset($_POST["id_j"])) {
            try {
                // On calcule l'ordre automatiquement
                $currentCount = $this->equipeModel->getPlayerCount($_POST['id_e']);

                if ($currentCount >= 4) {
                    $this->sendError("L'équipe est complète (4 joueurs maximum)");
                }

                $ordre = $currentCount + 1;

                $this->equipeModel->addPlayer($_POST['id_e'], $_POST['id_j'], $ordre);
                $this->sendSuccess(true, "Joueur ajouté à l'équipe");
            } catch (Exception $e) {
                $this->sendError("Impossible de lier le joueur : " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_e, id_j)");
        }
    }

    public function listPlayers()
    {
        if (!isset($_GET['id_e'])) {
            $this->sendError("id_e manquant");
        }
        $joueurs = $this->equipeModel->getPlayers($_GET['id_e']);
        $this->sendSuccess($joueurs, "Liste des joueurs de l'équipe");
    }

    public function gamemaster()
    {
        if (!isset($_GET['id_e'])) {
            $this->sendError("id_e manquant");
        }
        $gm = $this->equipeModel->getGamemaster($_GET['id_e']);
        $this->sendSuccess($gm, "Gamemaster de l'équipe");
    }

    public function dashboard()
    {
        try {
            // On utilise la nouvelle méthode enrichie
            $equipes = $this->equipeModel->getAllWithProgression();
            $data = [];

            foreach ($equipes as $equipe) {
                // Récupérer les joueurs de l'équipe
                $joueurs = $this->equipeModel->getPlayers($equipe['id']);

                // Formater les joueurs
                $joueursFormat = [];
                if ($joueurs) {
                    foreach ($joueurs as $joueur) {
                        $joueursFormat[] = [
                            'id' => $joueur['id'],
                            'nom' => $joueur['nom'],
                            'is_gm' => ($joueur['id'] == $equipe['gamemaster'])
                        ];
                    }
                }

                $data[] = [
                    'id' => $equipe['id'],
                    'nom' => $equipe['nom'],
                    'code' => $equipe['code'],
                    'progression' => [
                        'id_lvl' => $equipe['id_lvl'],
                        'current_step' => $equipe['current_step']
                    ],
                    'joueurs' => $joueursFormat
                ];
            }

            $this->sendSuccess($data, "Données dashboard (enrichies)");
        } catch (Exception $e) {
            $this->sendError("Erreur dashboard: " . $e->getMessage());
        }
    }
}
