<?php
require_once __DIR__ . '/../Core/Controller.php';
require_once __DIR__ . '/../Models/Equipe.php';
// Nous n'avons pas encore créé le modèle Progression, on le fera ou on utilisera des requêtes directes via un modèle générique si besoin, 
// mais pour faire propre, créons un modèle dédié.
// Pour l'instant, je vais mettre la logique SQL dans le Controller ou un Modèle "Gameplay" temporaire si le modèle Progression n'existe pas.
// Mieux : Créons d'abord le modèle Progression/Gameplay.

require_once __DIR__ . '/../Models/Gameplay.php';

class GameplayController extends Controller
{

    private $gameplayModel;

    public function __construct()
    {
        $this->gameplayModel = new Gameplay();
    }

    public function teamProgress()
    {
        if (!isset($_GET['id_e'])) {
            $this->sendError("id_e manquant");
        }
        $progress = $this->gameplayModel->getTeamProgress($_GET['id_e']);

        if (!$progress) {
            // Si pas de progression, on renvoie null ou un message spécifique, 
            // mais le front attend peut-être une 404 ou une 200 avec null.
            // L'ancien code renvoyait une erreur 400 ou false.
            $this->sendError("Aucune progression trouvée pour cette équipe", 404);
        } else {
            $this->sendSuccess($progress, "Niveau actuel de l'équipe");
        }
    }

    public function updateTeamProgress()
    {
        if (!isset($_POST["id_e"])) {
            $this->sendError("Paramètre id_e manquant");
        }

        $id_e = $_POST['id_e'];
        $id_lvl = $_POST['id_lvl'] ?? null;
        $current_step = $_POST['current_step'] ?? null;

        try {
            $this->gameplayModel->saveTeamProgress($id_e, $id_lvl, $current_step);
            $this->sendSuccess(true, "Progression de l'équipe sauvegardée");
        } catch (Exception $e) {
            $this->sendError("Erreur sauvegarde progression: " . $e->getMessage());
        }
    }

    public function updatePlayerProgress()
    {
        if (isset($_POST["id_e"]) && isset($_POST["id_j"]) && isset($_POST["id_lvl"])) {
            try {
                $this->gameplayModel->updatePlayerProgress($_POST['id_e'], $_POST['id_j'], $_POST['id_lvl']);
                $this->sendSuccess(true, "Progression sauvegardée");
            } catch (Exception $e) {
                $this->sendError("Erreur: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_e, id_j, id_lvl)");
        }
    }
}
