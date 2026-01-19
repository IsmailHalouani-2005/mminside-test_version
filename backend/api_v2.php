<?php
// backend/api_v2.php

// ----------------------------------------------------------------
// 1. CONFIGURATION & HEADERS
// ----------------------------------------------------------------

// Affichage des erreurs pour le développement
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Headers CORS (Cross-Origin Resource Sharing)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Gestion des pré-requêtes OPTIONS (CORS)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ----------------------------------------------------------------
// 2. CHARGEMENT DU COEUR (CORE)
// ----------------------------------------------------------------

require_once __DIR__ . '/app/Core/Router.php';

// ----------------------------------------------------------------
// 3. DÉFINITION DES ROUTES
// ----------------------------------------------------------------

$router = new Router();

// --- Routes EQUIPE ---
$router->add('GET', '/equipe/list', 'EquipeController', 'list');
$router->add('GET', '/equipe/select', 'EquipeController', 'select');     // ?id=...
$router->add('GET', '/equipe/find', 'EquipeController', 'find');       // ?code=...
$router->add('POST', '/equipe/add', 'EquipeController', 'add');
$router->add('POST', '/equipe/addPlayer', 'EquipeController', 'addPlayer');
$router->add('GET', '/equipe/listPlayers', 'EquipeController', 'listPlayers'); // ?id_e=...
$router->add('GET', '/equipe/gamemaster', 'EquipeController', 'gamemaster');  // ?id_e=...
$router->add('GET', '/equipe/dashboard', 'EquipeController', 'dashboard');


// --- Routes JOUEUR ---
$router->add('GET', '/joueur/list', 'JoueurController', 'list');
$router->add('GET', '/joueur/select', 'JoueurController', 'select');     // ?id=...
$router->add('POST', '/joueur/add', 'JoueurController', 'add');

// --- Routes JEU ---
$router->add('GET', '/jeu/list', 'JeuController', 'list');
$router->add('GET', '/jeu/dialogues', 'JeuController', 'dialogues');     // ?id_jeu=...

// --- Routes TEST CONNEXION BDD---
$router->add('GET', '/test/db', 'TestController', 'db');

// --- Routes ETAPE ---
$router->add('GET', '/etape/list', 'EtapeController', 'list');        // ?id_jeu=... (optionnel)

// --- Routes GAMEPLAY ---
$router->add('GET', '/gameplay/teamProgress', 'GameplayController', 'teamProgress');       // ?id_e=...
$router->add('POST', '/gameplay/updateTeamProgress', 'GameplayController', 'updateTeamProgress');
$router->add('POST', '/gameplay/updatePlayerProgress', 'GameplayController', 'updatePlayerProgress');
$router->add('POST', '/gameplay/validate', 'GameplayController', 'validate');
$router->add('POST', '/gameplay/validateAndProgress', 'GameplayController', 'validateAndProgress');
$router->add('GET', '/gameplay/scores', 'GameplayController', 'scores');
$router->add('GET', '/gameplay/checkCompletion', 'GameplayController', 'checkCompletion');
$router->add('GET', '/gameplay/checkStepCompletion', 'GameplayController', 'checkStepCompletion');
// ?id_e=...&id_lvl=...
$router->add('POST', '/gameplay/checkLevel', 'GameplayController', 'checkLevel');

// Note: Les routes 'validate' et 'scores' (présentes dans l'ancienne API) 
// ne sont pas encore implémentées dans GameplayController.

// ----------------------------------------------------------------
// 4. DISPATCH (Lancement du routeur)
// ----------------------------------------------------------------

// On passe l'URI et la méthode HTTP au routeur
// Le routeur se charge d'instancier le bon contrôleur
$router->dispatch($_SERVER['REQUEST_URI'], $_SERVER['REQUEST_METHOD']);
