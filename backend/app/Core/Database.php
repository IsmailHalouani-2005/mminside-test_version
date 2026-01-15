<?php

class Database
{
    private static $instance = null;
    private $conn;

    private $host = '23.gremmi.fr';
    private $db_name = 'bs5d';
    private $username = 'bs5d';
    private $password = 'eeL4Eithohningoo3eez';
    private $port = 3306;

    private function __construct()
    {
        // Environnement override (Similaire à votre connect.php existant)
        if (getenv('DBHOST')) {
            $this->host = getenv('DBHOST');
            $this->db_name = getenv('DBNAME');
            $this->username = getenv('REDIRECT_DBUSER') ?: 'bs5d';
            $this->password = getenv('DBPASS');
            $this->port = getenv('DBPORT') ?: 3306;
        }

        // Localhost override
        if (isset($_SERVER['SERVER_NAME']) && ($_SERVER['SERVER_NAME'] === 'localhost' || $_SERVER['SERVER_NAME'] === '127.0.0.1')) {
            $this->host = '127.0.0.1';
            $this->port = 3308;
        }

        try {
            $dsn = "mysql:host=" . $this->host . ";port=" . $this->port . ";dbname=" . $this->db_name . ";charset=utf8";
            $this->conn = new PDO($dsn, $this->username, $this->password);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            // En prod, on loguerait l'erreur plutôt que de l'afficher
            die("Connection Error: " . $e->getMessage());
        }
    }

    public static function getInstance()
    {
        if (self::$instance == null) {
            self::$instance = new Database();
        }
        return self::$instance;
    }

    public function getConnection()
    {
        return $this->conn;
    }
}
