<?php
require_once "backend/config/connect.php";

$bd = new BDHandler();
$pdo = $bd->connect();

echo "<h1>Mise à jour Schema : Ajout current_step</h1>";

try {
    if (isset($_GET['run']) && $_GET['run'] == 'yes') {
        echo "<h2>Tentative de modification...</h2>";
        
        try {
            // Add column if not exists (MariaDB/MySQL supports IF NOT EXISTS for ADD COLUMN in newer versions, 
            // but standard way is try/catch or check existence)
            
            // We'll just try to add it. If it fails, it might exist.
            $pdo->exec("ALTER TABLE TeamProgression ADD COLUMN current_step VARCHAR(255) DEFAULT '01_RebusSecretariat'");
            echo "<p>Colonne 'current_step' ajoutée avec succès.</p>";
            
            // Update existing rows to default
            $pdo->exec("UPDATE TeamProgression SET current_step = '01_RebusSecretariat' WHERE current_step IS NULL");
             echo "<p>Valeurs par défaut appliquées.</p>";

        } catch (Exception $e) {
            echo "<p>Erreur (ou colonne déjà présente ?) : " . $e->getMessage() . "</p>";
        }
        
    } else {
        echo "<p><a href='?run=yes'>Cliquer ici pour ajouter la colonne 'current_step' à TeamProgression</a></p>";
    }

    // Show table structure
    $stmt = $pdo->query("DESCRIBE TeamProgression");
    $res = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo "<pre>" . print_r($res, true) . "</pre>";

} catch (Exception $e) {
    echo "Erreur : " . $e->getMessage();
}
?>
