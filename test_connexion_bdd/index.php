<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Connexion BDD</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f0f2f5; display: flex; justify-content: center; padding-top: 50px; }
        .card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); max-width: 600px; width: 100%; }
        h1 { margin-top: 0; color: #333; }
        .status { padding: 15px; border-radius: 4px; margin: 20px 0; font-weight: bold; }
        .success { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        .error { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
        .info { background-color: #e2e3e5; color: #383d41; border: 1px solid #d6d8db; padding: 10px; border-radius: 4px; margin-bottom: 20px; }
        pre { background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; }
    </style>
</head>
<body>

<div class="card">
    <h1>Test de Connexion MySQL</h1>

    <?php
    require_once 'connect.php';

    $db = new BDHandler();
    
    echo "<div class='info'>";
    echo "<strong>Configuration utilisée :</strong><br>";
    echo "Hôte : " . htmlspecialchars($db->DB_HOST) . "<br>";
    echo "Base : " . htmlspecialchars($db->DB_NAME) . "<br>";
    echo "Utilisateur : " . htmlspecialchars($db->DB_USER) . "<br>";
    // echo "Pass : " . $db->DB_PASS . "<br>"; // Mieux vaut ne pas afficher le mdp
    echo "</div>";

    try {
        $startTime = microtime(true);
        $conn = $db->connect();
        $endTime = microtime(true);
        $duration = round(($endTime - $startTime) * 1000, 2);

        echo "<div class='status success'>";
        echo "✅ Connexion réussie ! (en " . $duration . " ms)";
        echo "</div>";

        // Petit test de requête pour être sûr
        echo "<h3>Test de requête (SELECT 1)</h3>";
        $stmt = $conn->query("SELECT 1 as val");
        $res = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($res && $res['val'] == 1) {
             echo "<p>Requête SQL de test fonctionnelle.</p>";
        } else {
             echo "<p style='color:orange'>La connexion est bonne mais le test SQL résultat est étrange.</p>";
        }

    } catch (Exception $e) {
        echo "<div class='status error'>";
        echo "❌ Échec de la connexion.<br><br>";
        echo "<strong>Message d'erreur :</strong><br>";
        echo $e->getMessage();
        echo "</div>";
    }
    ?>
    
    <p style="text-align: center; margin-top: 30px; color: #666; font-size: 0.9em;">
        Généré par Antigravity Assistant
    </p>
</div>

</body>
</html>
