# Content-Management-Systeme (CMS) & Wordpress mit PHP

![alt text](https://www.seobility.net/wp-content/uploads/2022/01/cms-seo-vergleich-header.jpg)

### Lernziele

Am Ende des Tages sollen die Teilnehmenden:

- verstehen, was ein CMS ist
- den Aufbau von WordPress kennen
- **WordPress** lokal mit Docker starten
- Inhalte erstellen und verwalten
- Benutzerrollen verstehen
- Plugins installieren
- erste PHP-Anpassungen durchführen

## 1. Was ist ein CMS?

Ein **Content-Management-System** ist eine Software, die es ermöglicht, Website-Inhalte (_Texte_, _Bilder_, _Videos_) zu erstellen, zu bearbeiten und zu organisieren, ohne dass dafür direkt im Quellcode gearbeitet werden muss.

### **Kernvorteil:**

Kunden können ihre Website selbstständig pflegen (z. B. News schreiben, Teammitglieder aktualisieren).

#### **Wichtige Funktionen:**

- **Benutzerverwaltung:**
  - Verschiedene Rollen (Admin, Redakteur, Autor) mit unterschiedlichen Rechten.
- **WYSIWYG-Editor:** "
  - What You See Is What You Get"
    – Bearbeitung wie in Word.
- **Medienverwaltung:**
  - Zentraler Ort für Bilder und Dokumente.
  - Wiederverwendbare Inhalte
- **Versionierung:**
  - Änderungen können rückgängig gemacht werden.
  - Sicherheiet bei Fehlern

**Vergleich:**

| **Ohne CMS**     | **Mit CMS**               |
| ---------------- | ------------------------- |
| Manuelles HTML   | Inhalte per Oberfläche    |
| Entwickler nötig | Kunde kann selbst pflegen |
| Aufwendig        | Schnell                   |

## 2. CMS am Beispiel WordPress (WP)

WordPress ist das meistgenutzte CMS der Welt (ca. 40 % Marktanteil).

- **Vorteile:** Riesiges Ökosystem an **Themes** (Design) und **Plugins** (Funktionen), große Community.
- **Einrichtung:** In der modernen Entwicklung oft via **Docker** (getrennte Container für die PHP-Anwendung und die MySQL-Datenbank), um eine saubere lokale Entwicklungsumgebung zu haben.
- **Zahlreiche Tutorials:** Dokumentationen und Foren, die dir bei Problemen helfen
  **Content → Theme → Plugin → PHP**

### Was ist ein CMS Sinnvoll?

**Beispiele:**

- Firmenwebsite ✅
- Blog ✅
- Online-Shop ✅
- Kleine Landingpage ❌ manchmal Overkill

### Technische Systemvoraussetzung

- **Webserver:** Apache oder NGINX
- **Middleware:** PHP
- **Datenbank:** MySQL, MariaDB

## 3. Project mit Docker starten

## Installation

- Docker
- MySQL
- Wordpress

**Projekt starten:**

```bash
docker compose up -d
```

## 4. PHP in Wordpress untersuchen

- WordPress basiert auf:
  - PHP
  - MySQL
  - HTML/CSS/JS

### 4.1 Modul: PHP in WordPress verstehen (Deep Dive)

In diesem Abschnitt untersuchen wir, wie ein modernes CMS (WordPress) PHP nutzt, um dynamische Inhalte aus einer Datenbank zu generieren. Dank unserer **Docker-Umgebung** haben wir direkten Zugriff auf den Server-Code.

---

#### Den Code untersuchen: Drei Wege zum Verständnis

#### 1. Der Blick "unter die Haube" (Dateisystem)

Öffne den Ordner `./wordpress_files` in **VS Code**. WordPress ist kein magisches Programm, sondern eine strukturierte Sammlung von PHP-Skripten. Die wichtigsten Anlaufstellen sind:

- **`wp-config.php` (Root-Verzeichnis):** Die Schaltzentrale. Hier sieht man, wie WordPress die Umgebungsvariablen (DB-User, Passwort) aus unserer `docker-compose.yml` verarbeitet.
- **`wp-content/themes/`:** Hier lebt das Design. Jedes Theme besteht aus PHP-Templates (z. B. `header.php`, `footer.php`, `index.php`).
- **`wp-content/plugins/`:** Hier wird die funktionale Logik gekapselt. Wenn ihr wissen wollt, wie Erweiterungen programmiert sind, schaut hier rein.

#### 2. Server-Side vs. Client-Side (Die wichtigste Unterscheidung)

Es ist entscheidend zu verstehen, wo welcher Code verarbeitet wird:

- **Browser (Rechtsklick -> Untersuchen):** Ihr seht das Ergebnis. Das ist reines **HTML/CSS**, das bereits vom Server "fertiggebacken" wurde.
- **Editor (VS Code):** Ihr seht das Rezept. Der **PHP-Code** wird auf dem Server (unserem Docker-Container) ausgeführt, holt Daten aus der MySQL-Datenbank und baut daraus erst das HTML.

---

#### 3. Experiment: Live-Code Manipulation

Um zu beweisen, dass WordPress nur eine editierbare PHP-Anwendung ist, führen wir eine "Live-Operation" am Theme durch:

1. Sucht im Ordner `wordpress_files/wp-content/themes/[dein-aktives-theme]/` die Datei `header.php`.
2. Fügt ganz oben (direkt nach dem öffnenden `<body>`-Tag) folgendes Snippet ein:

```php
<!-- PHP Experiment Start -->
<?php
  echo "<div style='background: #ffeb3b; padding: 20px; text-align: center; border: 2px solid #000;'>";
  echo "<h1>🚀 Hallo von der PHP-Lernumgebung!</h1>";
  echo "<p>Aktuelle Server-Zeit: " . date('H:i:s') . "</p>";
  echo "</div>";
?>
<!-- PHP Experiment Ende -->
```

---

## Hilfreiche Links & Ressourcen

### Dokumentation & Einstieg

- **[Offizielle WordPress Dokumentation (Learn WP)](https://learn.wordpress.org/):** Tutorials für Anfänger bis Fortgeschrittene.
- **[WordPress User Roles explained](https://wordpress.org/documentation/article/roles-and-capabilities/):** Wichtig für die Aufgabe mit "Maxine Mustermann".

### Docker & Setup

- **[Docker Hub: WordPress](https://hub.docker.com/_/wordpress):** Die offizielle Image-Beschreibung (hilfreich für `docker-compose.yml` Parameter).
- **[Docker Compose V2 Guide](https://docs.docker.com/compose/):** Alles über den Befehl `docker compose`.

### Plugins & Themes (Recherche-Hilfe)

- **[Contact Form 7](https://de.wordpress.org/plugins/contact-form-7/):** Der Klassiker für Kontaktformulare.
- **[WP Statistics](https://de.wordpress.org/plugins/wp-statistics/):** Für die geforderten Besucher-Statistiken.
- **[The Events Calendar](https://de.wordpress.org/plugins/the-events-calendar/):** Ein mächtiges Plugin für Event-Management.

---

## Tipps für die Praxis (Übung)

1.  **Container-Check:** Nutze `docker compose up -d`
2.  **Geduld beim Start:** Wenn beim ersten Aufruf von `localhost:8090` ein Datenbankfehler erscheint, braucht die Datenbank meist noch 30 Sekunden zum Initialisieren.
3.  **Plugins sparsam einsetzen:** Jedes Plugin kann die Seite langsamer machen oder Sicherheitslücken öffnen. Wähle weise!
4.  **Rollen-Test:** Logge dich im Inkognito-Modus deines Browsers mit dem Account von _Maxine_ ein, um zu prüfen, ob sie wirklich nur das sieht, was sie sehen soll.

**Viel Erfolg beim Bauen der Alligator-Events Seite! 🐊**

### Links

- [https://de.wix.com/blog/beitrag/die-besten-content-management-systeme](https://de.wix.com/blog/beitrag/die-besten-content-management-systeme)
- [Getestet: Welches CMS ist am besten für SEO geeignet? (2024)](https://www.seobility.net/de/blog/cms-seo-vergleich/)

#### Videos !1234aB4!1Ba

- [WordPress Website erstellen: Ultimativer Einsteiger-Kurs 2026](https://www.youtube.com/watch?v=jQKjY1d9UvY)
- [Docker Tutorial #26 - Wordpress mit Docker installieren](https://www.youtube.com/watch?v=c_OEr4c8kmc)
