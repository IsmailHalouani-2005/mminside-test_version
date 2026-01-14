<?php
// Script de test de connexion locale
$host = 'localhost:3307';
$db   = 'bs5d';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

echo "<h1>Test de connexion MySQL (Port 3307)</h1>";

try {
    $dsn = "mysql:host=$host;dbname=$db;charset=$charset";
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];
    
    echo "Tentative de connexion à <strong>$dsn</strong>...<br>";
    $pdo = new PDO($dsn, $user, $pass, $options);
    echo "<p style='color: green;'>✅ Succès ! La connexion à la base de données '$db' fonctionne.</p>";
    
    $stmt = $pdo->query("SHOW TABLES");
    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    if (count($tables) > 0) {
        echo "Tables trouvées : " . implode(', ', $tables);
    } else {
        echo "Aucune table trouvée (pense à importer le fichier SQL).";
    }

} catch (\PDOException $e) {
    echo "<p style='color: red;'>❌ Échec : " . $e->getMessage() . "</p>";
    echo "<h3>Conseils :</h3>";
    echo "1. Vérifie que MySQL est bien lancé sur le port 3307 dans XAMPP.<br>";
    echo "2. Vérifie que tu as créé la base de données nommée '<strong>$db</strong>' dans phpMyAdmin.";
}
?>
