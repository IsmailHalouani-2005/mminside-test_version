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

    public function validate()
    {
        if (isset($_POST["id_j"]) && isset($_POST["id_lvl"]) && isset($_POST["step"]) && isset($_POST["score"])) {
            try {
                $this->gameplayModel->validateStep($_POST['id_j'], $_POST['id_lvl'], $_POST['step'], $_POST['score']);
                $this->sendSuccess(true, "Étape (Manche) validée et score enregistré");
            } catch (Exception $e) {
                $this->sendError("Erreur validation: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_j, id_lvl, step, score)");
        }
    }

    public function scores()
    {
        if (isset($_GET["id_e"]) && isset($_GET["id_lvl"])) {
            try {
                $scores = $this->gameplayModel->getTeamValidatedSteps($_GET['id_e'], $_GET['id_lvl']);
                $this->sendSuccess($scores, "Historique des manches pour l'équipe sur ce niveau");
            } catch (Exception $e) {
                $this->sendError("Erreur récupération scores: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_e, id_lvl)");
        }
    }

    public function checkCompletion()
    {
        if (isset($_GET["id_e"]) && isset($_GET["id_lvl"])) {
            try {
                $result = $this->gameplayModel->checkTeamLevelCompletion($_GET['id_e'], $_GET['id_lvl']);
                $this->sendSuccess($result, "Vérification de complétion du niveau");
            } catch (Exception $e) {
                $this->sendError("Erreur vérification: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_e, id_lvl)");
        }
    }

    public function checkStepCompletion()
    {
        if (isset($_GET["id_e"]) && isset($_GET["id_lvl"]) && isset($_GET["step"])) {
            try {
                $result = $this->gameplayModel->checkStepCompletion($_GET['id_e'], $_GET['id_lvl'], $_GET['step']);
                $this->sendSuccess($result, "Vérification de complétion de la step");
            } catch (Exception $e) {
                $this->sendError("Erreur vérification step: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_e, id_lvl, step)");
        }
    }

    public function validateAndProgress()
    {
        if (isset($_POST["id_j"]) && isset($_POST["id_e"]) && isset($_POST["id_lvl"]) && isset($_POST["step"]) && isset($_POST["score"])) {
            try {
                $result = $this->gameplayModel->validateAndProgress(
                    $_POST['id_j'],
                    $_POST['id_e'],
                    $_POST['id_lvl'],
                    $_POST['step'],
                    $_POST['score']
                );
                $this->sendSuccess($result, "Validation et vérification effectuées");
            } catch (Exception $e) {
                $this->sendError("Erreur validation/progression: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_j, id_e, id_lvl, step, score)");
        }
    }

    public function checkLevel()
    {
        // Prend JSON body aussi au cas où
        $input = json_decode(file_get_contents('php://input'), true);
        $id_e = $_POST['id_e'] ?? $input['id_e'] ?? null;
        $id_lvl = $_POST['id_lvl'] ?? $input['id_lvl'] ?? null;

        if ($id_e && $id_lvl) {
            try {
                $status = $this->gameplayModel->checkLevelStatus($id_e, $id_lvl);
                $this->sendSuccess($status, "Statut du niveau");
            } catch (Exception $e) {
                $this->sendError("Erreur check niveau: " . $e->getMessage());
            }
        } else {
            $this->sendError("Paramètres manquants (id_e, id_lvl)");
        }
    }

}

