<?php
class BDHandler
{

    // Par défaut, on met les infos LOCALE (XAMPP/WAMP)
    // Par défaut, on met les infos LOCALE (XAMPP/WAMP)
    public $DB_HOST = 'localhost';
    public $DB_NAME = 'bs5d';
    public $DB_USER = 'root';
    public $DB_PASS = '';

    public $conn;

    public function __construct()
    {
        // Si on détecte les variables de l'iut, on les utilise
        // Sinon, on garde les infos locales définies au-dessus
        if (getenv('DBHOST')) {
            $this->DB_HOST = getenv('DBHOST');
            $this->DB_NAME = getenv('DBNAME');
            $this->DB_USER = getenv('REDIRECT_DBUSER') ?: 'bs5d'; // Parfois le user n'est pas en SetEnv
            $this->DB_PASS = getenv('DBPASS');
        }

        $this->conn = NULL;
    }

    public function connect()
    {
        $this->disconnect();
        try {
            // Création de la chaîne de connexion (DSN)
            $host = $this->DB_HOST;
            if ($host === 'localhost') {
                $host .= ":3306";
            }
            $dsn = "mysql:host=" . $host . ";dbname=" . $this->DB_NAME . ";charset=utf8";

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