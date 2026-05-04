<?php
##### Datenbank-Basics mit PHP: Ein einfaches PDO-Beispiel
## PDO => PHP Data Object
## PDO stellt sicher, dass Befehle korrekt aus­ge­führt werden und dass Be­nut­zer­ein­ga­ben keine Si­cher­heits­lü­cken ver­ur­sa­chen.


/**
 * setup.php
 * Zweck: Initialisierung der Datenbankstruktur für das Projekt.
 * Dieses Skript sollte einmalig nach dem Start der Docker-Container aufgerufen werden.
 */

// 1. Konfiguration der Datenbank-Zugangsdaten (gemäß deiner docker-compose.yml)
$host   = 'db';             // Name des Datenbank-Services im Docker-Netzwerk
$dbname = 'studis_db';      // Name der erstellten Datenbank
$user   = 'studi_user';     // Dein definierter Datenbank-Nutzer
$pass   = 'studi_password'; // Das zugehörige Passwort

try {
   /**
    * 2. Verbindung herstellen
    * Wir fügen charset=utf8mb4 hinzu, um volle Unterstützung für Sonderzeichen zu haben.
    */
   $dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";
   $db = new PDO($dsn, $user, $pass);

   /**
    * 3. Fehler-Modus aktivieren
    * PDO::ERRMODE_EXCEPTION sorgt dafür, dass MySQL-Fehler als PHP-Fehler (Exceptions)
    * gemeldet werden, die wir im catch-Block abfangen können.
    */
   $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

   /**
    * # Datenbank und Tabelle erstellen
    * 4. SQL-Befehl zum Erstellen der Tabelle
    * IF NOT EXISTS: Verhindert Fehler, wenn die Tabelle bereits existiert.
    * AUTO_INCREMENT: Die ID wird bei jedem neuen Eintrag automatisch um 1 erhöht.
    * PRIMARY KEY: Markiert die ID als eindeutiges Kennzeichen für jeden Datensatz.
    */
   $sql = "CREATE TABLE IF NOT EXISTS users (
        id   INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL, -- Verhindert doppelte E-Mails
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Speichert automatisch das Datum
    )";

   // Befehl ausführen
   ## Daten sicher in Da­ten­ban­ken speichern: Prepared State­ments
   $db->exec($sql);

   // Erfolgsmeldung für den Browser
   echo "<h2>✅ Setup erfolgreich!</h2>";
   echo "<p>Die Tabelle <strong>users</strong> wurde in der Datenbank <strong>$dbname</strong> angelegt.</p>";
   echo "<p>Du kannst nun Daten über die <a href='index.php'>index.php</a> verarbeiten.</p>";
} catch (PDOException $e) {
   /**
    * 5. Fehlerbehandlung
    * Falls z.B. die DB noch nicht hochgefahren ist oder das Passwort falsch ist.
    */
   http_response_code(500);
   echo "<h2>❌ Fehler beim Setup</h2>";
   echo "<p>Details: " . $e->getMessage() . "</p>";
}
