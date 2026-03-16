<!-- Ficher de connexion à notre base de données -->

<?php 

    // class Test {
    //     public $a = "Public";      // accessible partout
    //     protected $b = "Protected"; // accessible dans Test + classes enfants
    //     private $c = "Private";     // accessible seulement dans Test
    // }


    class Database
    {
        // déclaration d'une propriété
        private static $dbHost = "localhost";
        private static $dbName = "burger_code";
        private static $dbUser = "root";
        private static $dbPassword ="root";

        private static $connexion = null;
        public static function connect()
        {
            try
            {
                self::$connexion = new PDO(
                    "mysql:host=" .self::$dbHost . ";dbname=" . self::$dbName, 
                    self::$dbUser, 
                    self::$dbPassword, 
                    array(PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION)
                );
            }
            catch(Exception $e)
            {
                die("ERROR: " .$e->getMessage());
            }
            return self::$connexion;
        }
        
        public static function disconnect()
        {
            self::$connexion = null;
        }
    }

    // Connexion à notre base de donnée avec une fontion public et une variable static d'ou le ::
    // Database::connect();
?>