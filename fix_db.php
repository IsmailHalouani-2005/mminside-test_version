<?php
require_once "backend/config/connect.php";

$bd = new BDHandler();
$pdo = $bd->connect();

echo "<h1>Inspection de la table EquipeJoueurs</h1>";

try {
    // 1. Show Create Table
    $stmt = $pdo->query("SHOW CREATE TABLE EquipeJoueurs");
    $res = $stmt->fetch(PDO::FETCH_ASSOC);
    echo "<pre>" . print_r($res, true) . "</pre>";

    // 2. Fix the constraint if needed
    if (isset($_GET['fix']) && $_GET['fix'] == 'yes') {
        echo "<h2>Tentative de correction...</h2>";
        
        // Step 0: Remove AUTO_INCREMENT from 'ordre'
        try {
            // Adjust type if needed (e.g. INT(11))
            $pdo->exec("ALTER TABLE EquipeJoueurs MODIFY ordre INT NOT NULL");
            echo "<p>AUTO_INCREMENT supprimé de la colonne 'ordre'.</p>";
        } catch (Exception $e) {
            echo "<p>Erreur suppression AUTO_INCREMENT (peut-être déjà fait ?) : " . $e->getMessage() . "</p>";
        }

        // Drop the index 'ordre' if it exists
        try {
            $pdo->exec("ALTER TABLE EquipeJoueurs DROP INDEX ordre");
            echo "<p>Index 'ordre' supprimé.</p>";
        } catch (Exception $e) {
            echo "<p>Erreur suppression index 'ordre' (peut-être n'existe-t-il pas ?) : " . $e->getMessage() . "</p>";
        }

        // Add correct unique constraint (id_e, ordre)
        try {
            $pdo->exec("ALTER TABLE EquipeJoueurs ADD UNIQUE KEY unique_team_order (id_e, ordre)");
            echo "<p>Index 'unique_team_order' ajouté.</p>";
        } catch (Exception $e) {
             echo "<p>Erreur ajout index 'unique_team_order' : " . $e->getMessage() . "</p>";
        }
    } else {
        echo "<p><a href='?fix=yes'>Cliquer ici pour appliquer le correctif (DROP INDEX ordre)</a></p>";
    }

} catch (Exception $e) {
    echo "Erreur : " . $e->getMessage();
}
?>
