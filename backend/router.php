<?php
// router.php pour le serveur de développement local

// Récupère l'URI demandée
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Si le fichier existe physiquement (images, css, etc.), on le sert directement
if (file_exists(__DIR__ . '/' . $uri)) {
    return false; 
}

// Sinon, on redirige tout vers l'API
// On simule le comportement du .htaccess qui redirige vers api/index.php
// Note: Le script api/index.php s'attend à "api" dans l'URL pour parser
require_once __DIR__ . '/api/index.php';
?>
