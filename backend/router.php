<?php
// router.php pour le serveur de développement local

// Récupère l'URI demandée
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Debug log
error_log("URI: " . $uri . " | Path: " . __DIR__ . $uri . " | Exists: " . (file_exists(__DIR__ . $uri) ? 'YES' : 'NO'));

// Si le fichier existe physiquement (images, css, etc.), on le sert directement
// Sauf si c'est api_v2.php avec des paramtres (PATH_INFO), auquel cas file_exists retourne false
if (file_exists(__DIR__ . $uri) && !is_dir(__DIR__ . $uri)) {
    return false;
}

// Si on cible la nouvelle API (v2)
if (strpos($uri, '/api_v2.php') === 0) {
    // Hack pour le serveur interne: on force le script_name
    $_SERVER['SCRIPT_NAME'] = '/api_v2.php';
    require __DIR__ . '/api_v2.php';
    return;
}

// Sinon, on redirige tout vers l'ancienne API (fallback)
// On simule le comportement du .htaccess qui redirige vers api/index.php
// Note: Le script api/index.php s'attend à "api" dans l'URL pour parser
require_once __DIR__ . '/api/index.php';
?>