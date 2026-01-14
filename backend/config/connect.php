<?php
class BDHandler
{

    // Par défaut, on met les infos LOCALE (XAMPP/WAMP)
    // Par défaut, on met les infos de la BDD DISTANTE (Serveur IUT)
    public $DB_HOST = '23.gremmi.fr';
    public $DB_NAME = 'bs5d';
    public $DB_USER = 'bs5d';
    public $DB_PASS = 'eeL4Eithohningoo3eez';
    public $DB_PORT = 3306;

    public $conn;

    public function __construct()
    {
        // Si on détecte les variables de l'iut, on les utilise (redondant mais sécurité)
        if (getenv('DBHOST')) {
            $this->DB_HOST = getenv('DBHOST');
            $this->DB_NAME = getenv('DBNAME');
            $this->DB_USER = getenv('REDIRECT_DBUSER') ?: 'bs5d';
            $this->DB_PASS = getenv('DBPASS');
            $this->DB_PORT = getenv('DBPORT') ?: 3306;
        }

        // DETECTION AUTOMATIQUE DU TUNNEL SSH (Si localhost, on suppose port 3307)
        // Utile pour le dev local sans changer tout le fichier
        if (isset($_SERVER['SERVER_NAME']) && ($_SERVER['SERVER_NAME'] === 'localhost' || $_SERVER['SERVER_NAME'] === '127.0.0.1')) {
             // Decommentez ou ajustez selon votre usage. 
             // Ici, on force l'usage du tunnel si on est en local pour simplifier la vie
             $this->DB_HOST = '127.0.0.1';
             $this->DB_PORT = 3308;
        }

        $this->conn = NULL;
    }

    public function connect()
    {
        $this->disconnect();
        try {
            // Création de la chaîne de connexion (DSN)
            // Ajout du port
            $dsn = "mysql:host=" . $this->DB_HOST . ";port=" . $this->DB_PORT . ";dbname=" . $this->DB_NAME . ";charset=utf8";

            $this->conn = new PDO($dsn, $this->DB_USER, $this->DB_PASS);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            return $this->conn;
        } catch (PDOException $e) {
            // Affiche l'erreur si connexion impossible
            die ("Erreur SQL : " . $e->getMessage());
        }
    }

    public function disconnect()
    {
        if ($this->conn != NULL) {
            $this->conn = NULL;
        }
    }

    // ... Garde tes fonctions query, select, instruct ici ...
    public function query($req, $args)
    {
        if ($this->conn == NULL) {
            $this->connect();
        }
        $stmt = $this->conn->prepare($req);
        $stmt->execute($args);
        return $stmt;
    }

    public function select($req, $args)
    {
        $res = $this->query($req, $args);
        $rows = $res->fetchAll(PDO::FETCH_ASSOC);
        return $rows;
    }

    public function instruct($req, $args)
    {
        $this->query($req, $args);
        return $this->conn->lastInsertId() ?: true;
    }


    private function cleanData($data)
    {
        $cleaned_data = array();
        foreach ($data as $d) {
            $cleaned_d = array();
            foreach ($d as $key => $value) {
                if (!is_numeric($key)) {
                    $cleaned_d[$key] = $value;
                }
            }
            $cleaned_data[] = $cleaned_d;
        }
        return $cleaned_data;
    }


}
?>