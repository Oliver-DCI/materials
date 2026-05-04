<?php

/**
 * Ein minimaler, skalierbarer API-Server
 * Fokus: Handhabung von Name und Email mit Fehlerbehandlung
 */

// Header setzen: Wir kommunizieren ausschließlich über JSON
header("Content-Type: application/json; charset=UTF-8");

class ApiServer
{
   private $pdo;

   // 1. KONSTRUKTOR: Verbindung zur Datenbank herstellen
   public function __construct()
   {
      $config = [
         'host' => 'db',
         'db'   => 'studis_db',
         'user' => 'studi_user',
         'pass' => 'studi_password'
      ];

      $dsn = "mysql:host={$config['host']};dbname={$config['db']};charset=utf8mb4";

      try {
         $this->pdo = new PDO($dsn, $config['user'], $config['pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, // Fehler als Exceptions werfen
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC // Daten als Array zurückgeben
         ]);
      } catch (PDOException $e) {
         http_response_code(500);
         die(json_encode(["error" => "DB-Verbindung fehlgeschlagen: " . $e->getMessage()]));
      }
   }

   // 2. ROUTER: Verteilt die Anfragen
   public function serve()
   {
      $method = $_SERVER['REQUEST_METHOD'];

      switch ($method) {
         case 'GET':
            $this->handleRead();
            break;
         case 'POST':
            $this->handleCreate();
            break;
         default:
            http_response_code(405);
            echo json_encode(["error" => "Methode $method nicht erlaubt"]);
            break;
      }
   }

   // 3. LOGIK: Alle User auslesen
   private function handleRead()
   {
      try {
         $stmt = $this->pdo->query("SELECT * FROM users ORDER BY id DESC");
         $data = $stmt->fetchAll();
         echo json_encode($data);
      } catch (PDOException $e) {
         http_response_code(500);
         echo json_encode(["error" => "Fehler beim Lesen: " . $e->getMessage()]);
      }
   }

   // 4. LOGIK: Neuen User speichern
   private function handleCreate()
   {
      try {
         // JSON-Eingabe einlesen
         $input = json_decode(file_get_contents('php://input'), true);

         // Daten extrahieren
         $name  = $input['name'] ?? null;
         $email = $input['email'] ?? null;

         // Validierung: Sind beide Felder ausgefüllt?
         if (empty($name) || empty($email)) {
            http_response_code(400);
            echo json_encode(["error" => "Name und Email werden benötigt"]);
            return;
         }

         // Validierung: Ist die Email-Adresse formal korrekt?
         if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo json_encode(["error" => "Ungültiges Email-Format"]);
            return;
         }

         // SQL ausführen (Prepared Statement)
         $stmt = $this->pdo->prepare("INSERT INTO users (name, email) VALUES (:name, :email)");
         $stmt->execute([
            'name'  => $name,
            'email' => $email
         ]);

         // Erfolgreiche Antwort
         http_response_code(201); // 201 = Created
         echo json_encode([
            "status"  => "Erfolg",
            "message" => "User '$name' wurde mit der Email '$email' gespeichert",
            "id"      => $this->pdo->lastInsertId()
         ]);
      } catch (PDOException $e) {
         // Falls z.B. die Spalte 'email' in der DB fehlt, fangen wir das hier ab
         http_response_code(500);
         echo json_encode([
            "error" => "Datenbankfehler: " . $e->getMessage(),
            "hint"  => "Prüfe, ob die Spalte 'email' in der Tabelle 'users' existiert."
         ]);
      } catch (Exception $e) {
         http_response_code(500);
         echo json_encode(["error" => "Allgemeiner Fehler: " . $e->getMessage()]);
      }
   }
}

// Server starten
$server = new ApiServer();
$server->serve();

/*
// Zum Test
fetch('index.php', {
    method: 'POST',
    body: JSON.stringify({ name: 'Mike', email: 'test@test.de' }),
    headers: { 'Content-Type': 'application/json' }
})
.then(res => res.json())
.then(console.log);
 */