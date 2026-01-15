<?php
session_start();
// Configuration des erreurs pour le débug
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Headers CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Gestion des pré-requêtes OPTIONS
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Inclusion de ta connexion DB
require_once __DIR__ . '/../config/connect.php';

// ----------------------------------------------------------------
// 1. CLASSE EQUIPE (Gère tables: Equipe, EquipeJoueurs)
// ----------------------------------------------------------------
class Equipe extends BDHandler {

    // Récupérer les équipes (avec leurs joueurs si besoin)
    public function selectEquipes($res) {
        $req = "SELECT * FROM Equipe";
        $resultat = $this->select($req, []);
        stop(true, $res, $resultat, "Liste des équipes");
    }
    public function selectOneEquipe($res) {
        if (isset($_GET['id'])) {
            $req = "SELECT * FROM Equipe WHERE id = :id";
            $resultat = $this->select($req, [':id' => $_GET['id']]);
            stop(true, $res, $resultat, "Les donnés de l'équipe");
        } else {
            stop(false, $res, "Erreur", "id de l'équipe manquant");
        }
    }

    public function findEquipe($res) {
        if (isset($_GET['code'])) {
            $req = "SELECT * FROM Equipe WHERE code = :code";
            $resultat = $this->select($req, [':code' => $_GET['code']]);
            stop(true, $res, $resultat, "Les donnés de l'équipe");

        } else {
            stop(false, $res, "Erreur", "code de l'équipe manquant");
        }
    }

    // Créer une équipe
    public function insertEquipe($res) {
        if (isset($_POST["nom"]) && isset($_POST["gamemaster"])) {
            $req = "INSERT INTO Equipe (nom, gamemaster, code) VALUES (:nom, :gamemaster, :code)";
            $params = [
                ':nom' => $_POST['nom'],
                ':gamemaster' => $_POST['gamemaster'],
                ':code' => $_POST['code']
            ];
            $resultat = $this->instruct($req, $params);
            stop(true, $res, $resultat, "Équipe créée avec succès");
        } else {
            stop(false, $res, "Erreur", "Paramètres 'nom' ou 'gamemaster' manquants");
        }
    }

    // Associer un joueur à une équipe (Table EquipeJoueurs)
    public function addJoueurToEquipe($res) {
        if (isset($_POST["id_e"]) && isset($_POST["id_j"])) {
            $checkReq = "SELECT COUNT(ordre) FROM EquipeJoueurs WHERE id_e = :id_e";
            $check = $this->select($checkReq, [':id_e' => $_POST['id_e']]);
            $ordre = $check[0]['COUNT(ordre)'] + 1;

            $req = "INSERT INTO EquipeJoueurs (id_e, id_j, ordre) VALUES (:id_e, :id_j, :ordre)";
            $params = [
                ':id_e' => $_POST['id_e'],
                ':id_j' => $_POST['id_j'],
                ':ordre' => $ordre
            ];
            try {
                $resultat = $this->instruct($req, $params);
                stop(true, $res, $resultat, "Joueur ajouté à l'équipe");
            } catch (PDOException $e) {
                stop(false, $res, "Erreur SQL", "Impossible de lier le joueur : " . $e->getMessage());
            }
        } else {
            stop(false, $res, "Erreur", "Paramètres manquants (id_e, id_j, ordre)");
        }
    }

    // Selectionner tous les joueurs d'une équipe
    public function selectJoueursEquipe($res) {
        if (isset($_GET['id_e']))  {
            $req = "SELECT * FROM Joueur LEFT JOIN EquipeJoueurs ON Joueur.id = EquipeJoueurs.id_j WHERE EquipeJoueurs.id_e = :id_e";
            $params = [':id_e' => $_GET['id_e']];
            $resultat = $this->select($req, $params);
            stop(true, $res, $resultat, "Liste des joueurs de l'équipe");
        } else {
            stop(false, $res, "Erreur", "id_e manquant");
        }
    }
    public function selectGamemaster($res) {
        if (isset($_GET['id_e']))  {
            $req = "SELECT * FROM Joueur LEFT JOIN EquipeJoueurs ON Joueur.id = EquipeJoueurs.id_j WHERE EquipeJoueurs.id_e = :id_e AND (SELECT gamemaster FROM Equipe WHERE id = :id_e) = Joueur.id";
            $params = [':id_e' => $_GET['id_e']];
            $resultat = $this->select($req, $params);
            stop(true, $res, $resultat, "Gamemaster de l'équipe");
        } else {
            stop(false, $res, "Erreur", "id_e manquant");
        }
    }
}

// ----------------------------------------------------------------
// 2. CLASSE JOUEUR (Gère table: Joueur)
// ----------------------------------------------------------------
class Joueur extends BDHandler {

    public function selectAllJoueurs($res) {
        $req = "SELECT * FROM Joueur";
        $resultat = $this->select($req, []);
        stop(true, $res, $resultat, "Liste des joueurs");
    }

    public function selectJoueur($res) {
        if (isset($_GET['id'])) {
            $req = "SELECT * FROM Joueur WHERE id = :id";
            $resultat = $this->select($req, [ ':id' => $_GET['id'] ]);
            stop(true, $res, $resultat, "Joueur trouvé");
        } else {
            stop(false, $res, "Erreur", "id du joueur manquant");
        }
    }

    public function insertJoueur($res) {
        if (isset($_POST["nom"])) {
            $req = "INSERT INTO Joueur (nom) VALUES (:nom)";
            $resultat = $this->instruct($req, [':nom' => $_POST['nom']]);
            stop(true, $res, $resultat, "Joueur créé");
        } else {
            stop(false, $res, "Erreur", "Nom du joueur manquant");
        }
    }
}

// ----------------------------------------------------------------
// 3. CLASSE JEU (Gère tables: Jeu, Dialogue)
// ----------------------------------------------------------------
class Jeu extends BDHandler {

    public function selectJeux($res) {
        $req = "SELECT * FROM Jeu";
        $resultat = $this->select($req, []);
        stop(true, $res, $resultat, "Liste des jeux");
    }

    // Récupérer les dialogues d'un jeu spécifique
    public function selectDialogues($res) {
        if (isset($_GET['id_jeu'])) {
            $req = "SELECT * FROM Dialogue WHERE id_jeu = :id_jeu ORDER BY step ASC";
            $resultat = $this->select($req, [':id_jeu' => $_GET['id_jeu']]);
            stop(true, $res, $resultat, "Dialogues du jeu " . $_GET['id_jeu']);
        } else {
            stop(false, $res, "Erreur", "id_jeu manquant");
        }
    }
}

// ----------------------------------------------------------------
// 4. CLASSE ETAPE (Gère table: EtapeLvl)
// ----------------------------------------------------------------
class Etape extends BDHandler {

    public function selectEtapes($res) {
        $params = [];
        $req = "SELECT * FROM EtapeLvl";

        // Possibilité de filtrer par jeu
        if (isset($_GET['id_jeu'])) {
            $req .= " WHERE id_jeu = :id_jeu";
            $params[':id_jeu'] = $_GET['id_jeu'];
        }

        $resultat = $this->select($req, $params);
        stop(true, $res, $resultat, "Liste des étapes");
    }
}

// ----------------------------------------------------------------
// 5. CLASSE GAMEPLAY (Gère tables: Progression, validate)
// ----------------------------------------------------------------
class Gameplay extends BDHandler {

    // Mettre à jour la progression d'une équipe
    public function updatePlayerProgress($res) {
        // Selon ton schéma : id_e, id_j (Jeu ou Joueur?), id_lvl
        if (isset($_POST["id_e"]) && isset($_POST["id_j"]) && isset($_POST["id_lvl"])) {

            // On vérifie si une progression existe déjà pour update, sinon insert
            // NOTE : Cela suppose que (id_e, id_j) est unique.
            $checkReq = "SELECT * FROM Progression WHERE id_e = :id_e AND id_j = :id_j";
            $check = $this->select($checkReq, [':id_e' => $_POST['id_e'], ':id_j' => $_POST['id_j']]);
            
            // current_step n'est pas dans la table Progression selon la demande, donc on l'ignore ici
            // La table Progression a : id, id_e, id_j, id_lvl

            if (empty($check)) {
                $req = "INSERT INTO Progression (id_e, id_j, id_lvl) VALUES (:id_e, :id_j, :id_lvl)";
            } else {
                $req = "UPDATE Progression SET id_lvl = :id_lvl WHERE id_e = :id_e AND id_j = :id_j";
            }

            $params = [
                ':id_e' => $_POST['id_e'],
                ':id_j' => $_POST['id_j'],
                ':id_lvl' => $_POST['id_lvl']
            ];

            $resultat = $this->instruct($req, $params);
            stop(true, $res, $resultat, "Progression sauvegardée");
        } else {
            stop(false, $res, "Erreur", "Données de progression manquantes");
        }
    }
    public function getPlayerProgress($res) {
        if (isset($_GET["id_e"]) && isset($_GET["id_j"])) {
            $req = "SELECT p.*, e.nom as nom_etape 
                    FROM Progression p
                    JOIN EtapeLvl e ON p.id_lvl = e.id
                    WHERE p.id_e = :id_e AND p.id_j = :id_j";

            $resultat = $this->select($req, [':id_e' => $_GET['id_e'], ':id_j' => $_GET['id_j']]);

            // Si l'équipe n'a pas encore commencé
            if (empty($resultat)) {
                stop(false, $res, null, "Aucune progression trouvée pour cette équipe");
            }

            stop(true, $res, $resultat[0], "Niveau actuel de l'équipe");
        } else {
            stop(false, $res, "Erreur", "id_e manquant ou id_j manquant");
        }
    }


    // Progression d'équipe
    // Progression d'équipe
    public function saveTeamProgress($res) {
        // On a besoin au minimum de l'ID équipe
        if (isset($_POST["id_e"])) {
            $id_e = $_POST['id_e'];
            $id_lvl = $_POST['id_lvl'] ?? null;
            $current_step = $_POST['current_step'] ?? null;

            // 1. Vérifier si l'équipe a déjà une sauvegarde
            $checkReq = "SELECT id FROM TeamProgression WHERE id_e = :id_e";
            $check = $this->select($checkReq, [':id_e' => $id_e]);

            if (empty($check)) {
                // Création : L'équipe commence le jeu
                $lvl = $id_lvl ?: 1;
                $step = $current_step ?: '01_RebusSecretariat';
                $req = "INSERT INTO TeamProgression (id_e, id_lvl, current_step) VALUES (:id_e, :lvl, :step)";
                $params = [':id_e' => $id_e, ':lvl' => $lvl, ':step' => $step];
            } else {
                // Mise à jour partielle
                $updates = [];
                $params = [':id_e' => $id_e];

                if ($id_lvl !== null) {
                    $updates[] = "id_lvl = :id_lvl";
                    $params[':id_lvl'] = $id_lvl;
                }
                if ($current_step !== null) {
                    $updates[] = "current_step = :current_step";
                    $params[':current_step'] = $current_step;
                }

                if (empty($updates)) {
                    stop(true, $res, null, "Aucune modification demandée");
                }

                $req = "UPDATE TeamProgression SET " . implode(', ', $updates) . " WHERE id_e = :id_e";
            }

            try {
                $resultat = $this->instruct($req, $params);
                stop(true, $res, $resultat, "Progression de l'équipe sauvegardée");
            } catch (PDOException $e) {
                stop(false, $res, "Erreur SQL", $e->getMessage());
            }

        } else {
            stop(false, $res, "Erreur", "Paramètre id_e manquant");
        }
    }

    // Récupérer le niveau actuel de l'équipe
    public function getTeamProgress($res) {
        if (isset($_GET["id_e"])) {
            $req = "SELECT tp.*, e.nom as nom_etape 
                    FROM TeamProgression tp
                    JOIN EtapeLvl e ON tp.id_lvl = e.id
                    WHERE tp.id_e = :id_e";

            $resultat = $this->select($req, [':id_e' => $_GET['id_e']]);

            // Si l'équipe n'a pas encore commencé
            if (empty($resultat)) {
                stop(false, $res, null, "Aucune progression trouvée pour cette équipe");
            }

            stop(true, $res, $resultat[0], "Niveau actuel de l'équipe");
        } else {
            stop(false, $res, "Erreur", "id_e manquant");
        }
    }

    // Valider une étape (Score) - Table 'validate'
    public function validateStep($res) {
        if (isset($_POST["id_j"]) && isset($_POST["id_lvl"]) && isset($_POST["score"]) && isset($_POST["step"])) {
            $req = "INSERT INTO validate (id_j, id_lvl, step, score) VALUES (:id_j, :id_lvl, :step, :score)";
            $params = [
                ':id_j' => $_POST['id_j'],
                ':id_lvl' => $_POST['id_lvl'],
                ':step' => $_POST['step'],
                ':score' => $_POST['score']
            ];
            $resultat = $this->instruct($req, $params);
            stop(true, $res, $resultat, "Étape validée et score enregistré");
        } else {
            stop(false, $res, "Erreur", "Données de validation manquantes");
        }
    }


    // Obtenir le score
    public function getScores($res) {
        $req = "SELECT v.*, j.nom as nom_joueur, e.nom as nom_etape 
                 FROM validate v 
                 JOIN Joueur j ON v.id_j = j.id 
                 JOIN EtapeLvl e ON v.id_lvl = e.id";
        $resultat = $this->select($req, []);
        stop(true, $res, $resultat, "Liste des scores");
    }

}

// ----------------------------------------------------------------
// FONCTIONS UTILITAIRES & ROUTEUR
// ----------------------------------------------------------------

function stop($status, $res, $data, $msg) {
    $res['status'] = $status;
    $res['data'] = $data;
    $res['msg'] = $msg;
    echo json_encode($res);
    exit();
}

// Analyse de l'URL
if (!isset($_SERVER['REQUEST_URI'])) { $_SERVER['REQUEST_URI'] = '/api/'; }
// Nettoyage de l'URL pour récupérer les segments
// Nettoyage de l'URL pour récupérer les segments
$request_uri = explode('?', $_SERVER['REQUEST_URI'], 2)[0];
$segments = explode('/', trim($request_uri, '/'));

// Recherche de l'index de "api" pour savoir où commence la ressource
$apiIndex = array_search('api', $segments);

if ($apiIndex !== false && isset($segments[$apiIndex + 1])) {
    $rest = array_slice($segments, $apiIndex + 1);
} else {
    $rest = [];
}

$resource = $rest[0] ?? null;
$method = $rest[1] ?? null;

$args = $_GET;
header('Content-type: application/json; charset=utf-8');
$res = array(
    'status' => false,
    'rest' => $rest,
    'args' => $args,
    'msg' => 'Nothing happened.',
    'data' => 'nothing'
);

if (!$resource || !$method) {
    stop(false, $res, 'nothing', 'Arguments manquants dans l\'URL');
}

// Instanciation des classes
$equipeObj = new Equipe();
$joueurObj = new Joueur();
$jeuObj = new Jeu();
$etapeObj = new Etape();
$gameplayObj = new Gameplay();

// ROUTEUR (Switch)
switch ($resource) {
    case 'equipe':
        switch ($method) {
            case 'list':
                $equipeObj->selectEquipes($res);
                break;
            case 'select':
                $equipeObj->selectOneEquipe($res);
                break;
            case 'find':
                $equipeObj->findEquipe($res);
                break;
            case 'add':
                $equipeObj->insertEquipe($res);
                break;
            case 'addPlayer': // Pour lier un joueur via EquipeJoueurs
                $equipeObj->addJoueurToEquipe($res);
                break;
            case 'listPlayers':
                $equipeObj->selectJoueursEquipe($res);
                break;
            case 'gamemaster':
                $equipeObj->selectGamemaster($res);
                break;
            default:
                stop(false, $res, 'Erreur', "La méthode '{$method}' n'existe pas pour equipe.");
        }
        break;

    case 'joueur':
        switch ($method) {
            case 'list':
                $joueurObj->selectAllJoueurs($res);
                break;
            case 'add':
                $joueurObj->insertJoueur($res);
                break;
            case 'select':
                $joueurObj->selectJoueur($res);
                break;
            default:
                stop(false, $res, 'Erreur', "La méthode '{$method}' n'existe pas pour joueur.");
        }
        break;

    case 'jeu':
        switch ($method) {
            case 'list':
                $jeuObj->selectJeux($res);
                break;
            case 'dialogues': // Récupère les dialogues (besoin de ?id_jeu=X)
                $jeuObj->selectDialogues($res);
                break;
            default:
                stop(false, $res, 'Erreur', "La méthode '{$method}' n'existe pas pour jeu.");
        }
        break;

    case 'etape':
        switch ($method) {
            case 'list':
                $etapeObj->selectEtapes($res); // Peut filtrer avec ?id_jeu=X
                break;
            default:
                stop(false, $res, 'Erreur', "La méthode '{$method}' n'existe pas pour etape.");
        }
        break;

    case 'gameplay':
        switch ($method) {
            case 'playerProgress': // Récupère la progress': // Met à jour la table Progression
                $gameplayObj->getPlayerProgress($res);
                break;
            case 'updatePlayerProgress':
                $gameplayObj->updatePlayerProgress($res);
                break;
            case 'teamProgress': // Récupère la progress': // Met à jour la table Progression
                $gameplayObj->getTeamProgress($res);
                break;
            case 'updateTeamProgress':
                $gameplayObj->saveTeamProgress($res);
                break;    
            case 'validate': // Insert dans la table validate
                $gameplayObj->validateStep($res);
                break;
            case 'scores':
                $gameplayObj->getScores($res);
                break;
            default:
                stop(false, $res, 'Erreur', "La méthode '{$method}' n'existe pas pour gameplay.");
        }
        break;

    default:
        stop(false, $res, 'Erreur', "La ressource '{$resource}' n'existe pas.");
}
?>