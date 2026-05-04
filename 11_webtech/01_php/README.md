# 📘 PHP Grundlagen mit Docker Entwicklungsumgebung

![alt text](./assesst/container_example.png)

## 1. Entwicklungsumgebung

- **Docker**, erstellt und startet den Container
- **PHP** (Programmiersprache), verarbeiete deine Programmierung
- **Apache** HTTP Server (Webserver), zeigt deine Webseite im Browser
- **MariaDB** (Datenbank), speichert Daten

**Vorteil:**
Alle arbeiten in einer konsistenten, reproduzierbaren Umgebung ohne Installationsprobleme.

---

![alt text](./assesst/php.png)

_Schaubild über die Funktionsweise von PHP im Browser_

## 2. Was ist PHP?

PHP ist eine **serverseitige Skriptsprache** für die Webentwicklung. Seit 1997 steht PHP nicht mehr als Abkürzug für _Personal Home Page Tools_, sondern als rekursives Akronym für **"Hypertext Preprocessor"**

**Das bedeutet:**

- Der Code wird auf dem Server ausgeführt.
- Der Server generiert HTML als Ausgabe.
- Der Browser erhält nur das fertige Ergebnis.

👉 PHP ermöglicht die Erstellung **dynamischer Webseiten**

### 2.1 Vergleich mit JavaScript

- **PHP**: läuft auf dem Server (Backend)
- **JavaScript**: läuft primär im Browser (Frontend)

Beispiel:

**PHP:** Syntax und `echo`:

```php
<?php
echo "Hallo Welt!";
?>
```

**JavaScript:**

```javascript
console.log("Hallo Welt!");
```

👉 Unterschied: PHP erzeugt Inhalte vor dem Laden der Seite, JavaScript verändert Inhalte nach dem Laden im Browser.

---

## 3. Wo wird PHP verwendet?

PHP ist eine vielseitige Programmiersprache, die vor allem im Bereich der Webentwicklung zum Einsatz kommt. Typische Einsatzgebiete sind:

- Dynamische Webseiten & Webanwendungen
- Content-Management-Systeme (z. B. _WordPress_)
- Online-Shops (_E-Commerce-Plattformen_)
- APIs (_REST-Schnittstellen_)
- Authentifizierungs- und Benutzersysteme

## 4. PHP Programmieren lernen

- Definition und Zweck von _Variablen_: `$example = 12 `
- Dynamische Typisierung in _PHP_
- Skalare Datentypen: `String`, `Integer`, `Boolean`, `Float`
- Zusammengesetzte Datentypen: `Array`, `Object`
- Spezielle Datentypen: `Null`und `Resource`

### 4.1 Variablen und Datentypen

**Beispiel:**

```php

// ## Mit Dollarzeichen kann man Variablen anlegen
  $name = "Anja";
  $age = 18;                 // Integer
  $preis = 19.99;            // Float
  $ist_aktiv = true;         // Boolean
  $farben = ["rot", "blau"]; // Array
  $leer = NULL;              // NULL

// ## Mit echo kann man Werte der Variablen ausgeben lassen.
echo $name . " ". $age;


```

**JavaScript Vergleich:**

```javascript
let name = "Anja";
let age = 18;
console.log(name, age);
```

👉 Unterschied: PHP verwendet `$` zur Kennzeichnung von Variablen.

---

### 4.2 Arrays

- Indexed Arrays (numerische Indizes) : `$months = ['January', 'February'];`
- Associative Arrays (Schlüssel-Wert-Paare): `$user = [ "name" => "Anja"]`
- Zugriff und Manipulation:
  - `$months[] = 'May';` // Fügt "May" am Ende hinzugefügt
  - `array_pop($months);` – Löscht den letzten Monat (February).
  - `sort($months);` // Sortiert von A bis Z

**Beispiel:**

```php
// ## einfaches Array

$months = ['January', 'February'];
$oddNumbers = [1, 3, 5, 7 ]

// ## Ein assoziatives Array erstellen (Schlüssel => Wert)
        $user = [
            "name" => "Anja",
            "age" => 18,
            "city" => "Hamburg" // Ich habe mal noch einen Wert hinzugefügt
        ];

        // ## 1. Gezielte Ausgabe eines einzelnen Wertes über den Schlüssel
        echo "Mein Name ist {$user["name"]} und wohne in {$user["city"]}";
        echo "<br>";
       // Text und Variable werden mit dem Punkt verbunden
        echo "Mein Name ist: " . $user["name"] . " und ich wohne in " . $user["city"] . ".";

        // ## 2. Den gesamten Inhalt des Arrays ausgeben
        // Das ist super hilfreich beim Programmieren, um zu sehen, was in der Variable steckt.
        echo "Komplette Struktur:";
        echo "<br>";

        // ## Pre für die Ausgabe verwenden.
        echo "<pre>";
        print_r($user);
        echo "<pre>"

```

**JavaScript Vergleich:**

```javascript
let user = { name: "Anja", age: 18 };
console.log(user.name);
```

👉 Unterschied: PHP nutzt Arrays auch als zentrale Datenstruktur für Objekte (assoziative Arrays).

---

### 4.3 Bedingungen (`if` / `else`)

- Kontrollstrukturen zur Entscheidungsfindung
- Vergleichsoperatoren (`==`, `===`)
  - `==` **(Gleich):** Prüft nur den **Wert**. PHP versucht, die Datentypen passend zu machen (Typ-Umwandlung).

  - `===` **(Identisch):** Prüft den **Wert UND den Datentyp**.

- Logische Operatoren (`&&`, `||`)

**Beispiel:**

```php
<?php
$age = 18;
if ($age >= 18) {
    echo "Volljährig";
} else {
    echo "Minderjährig";
}
?>
```

**JavaScript Vergleich:**

```javascript
let age = 18;
if (age >= 18) {
  console.log("Volljährig");
} else {
  console.log("Minderjährig");
}
```

👉 Unterschied: Syntax ist ähnlich, aber PHP läuft serverseitig.

---

### 4.4 Schleifen (foreach)

- Iteration über Arrays
- Verarbeitung von Datenstrukturen

**PHP Beispiel:**

```php
<?php
$months = ['January', 'February', 'March', 'April'];
foreach ($months as $month) {
    echo $month;
}

// ## for-Schleife
  $anzahl = count($months); // Ergibt 4
    // ## $i ist unser Zähler (Index)
      for ($i = 0; $i < $anzahl; $i++) {
      // ## Wir greifen über die Nummer auf das Array zu
          echo "<li>Index $i: " . $months[$i] . "</li>";
      }
?>
```

**JavaScript Vergleich:**

```javascript
// ## foreach-Schleife
let months = ["January", "February", "March", "April"];
months.forEach((month) => console.log(month));
```

👉 Unterschied: PHP nutzt `foreach`, JavaScript häufig `forEach` oder `for...of`.

### 4.5 Operatoren im PHP

| Operator | Bedeutung              | Beispiel            |
| :------- | :--------------------- | :------------------ |
| `==`     | Gleich (Wert)          | `5 == "5"` (true)   |
| `===`    | Identisch (Wert & Typ) | `5 === "5"` (false) |
| `!=`     | Ungleich               | `$a != $b`          |
| `>`      | Größer als             | `$alter > 18`       |
| `<`      | Kleiner als            | `$alter < 18`       |
| `>=`     | Größer oder gleich     | `$alter >= 18`      |

---

### 4.6 Funktionen

- Definition eigener Funktionen
- Parameter und Rückgabewerte
- Modularisierung von Code

**Beispiel:**

```php
<?php
// ## Greet function
function greet($name ) {
    return "Hallo " . $name;
}
echo greet("Anja");

// ## Check  even numbers
function isEven($number) {
    return $number % 2 === 0;
}
?>
```

**JavaScript Vergleich:**

```javascript
function greet(name) {
  return "Hallo " + name;
}
console.log(greet("Anja"));
```

👉 Unterschied: PHP verwendet `.` zur String-Verkettung, JavaScript `+`.

---

### 4.7 Kommentzar im PHP

#### 4.7.1 Einzeilige Kommentare

Diese nutzt du für kurze Erklärungen direkt über oder neben dem Code.

- **Mit Doppelslash:** `// Das ist ein Kommentar`
- **Mit Raute:** `# Das ist auch ein Kommentar (seltener genutzt)`

---

#### 4.7.2 Mehrzeilige Kommentare (Block-Kommentare)

Wenn du eine längere Erklärung hast oder einen ganzen Code-Abschnitt vorübergehend "stummschalten" willst.

- Beginnt mit `/*` und endet mit `*/`.

#### Zeilenumbruch im PHP

| Ziel der Ausgabe            | Methode              | Beispiel                       |
| :-------------------------- | :------------------- | :----------------------------- |
| **Browser (Sichtbar)**      | `<br>` oder `<br />` | `echo "Hallo<br>Welt";`        |
| **Quelltext / Log-Dateien** | `\n` oder `PHP_EOL`  | `echo "Log-Eintrag\n";`        |
| **Vorformatierter Text**    | `<pre>` Tag + `\n`   | `<pre>Text\nmit Umbruch</pre>` |

---

## 5. Anwendung im Server-Umfeld

In der modernen Webentwicklung fungiert PHP als Bindeglied zwischen deinem Dateisystem, der Datenbank und dem Browser des Nutzers.

- **Integration von PHP in HTML:** PHP-Code wird serverseitig ausgeführt und das Ergebnis als reines HTML an den Client gesendet.
- **Verarbeitung von HTTP-Anfragen:** PHP nutzt Superglobale wie `$_GET` (Daten aus der URL) und `$_POST` (Daten aus Formularen oder Fetch-Anfragen), um auf Nutzerinteraktionen zu reagieren.
- **Zusammenarbeit mit Apache/Nginx:** Der Webserver erkennt die `.php`-Endung und leitet die Datei an den PHP-Interpreter weiter, bevor sie ausgeliefert wird.
- **Datenbankzugriffe (MariaDB/MySQL):** Über die **PDO-Klasse** (PHP Data Objects) stellt PHP eine sichere Verbindung her, um Daten persistent zu speichern.

**PHP Beispiel (Serverseitige Generierung):**

```php
<?php
$name = "Anja";
// Der Server verarbeitet dies und schickt NUR den Text an den Browser
?>
<h1>Hallo <?php echo $name; ?></h1>
```

**JavaScript Vergleich (Clientseitige Manipulation):**

```javascript
// Der Browser hat die Seite schon geladen und ändert sie nachträglich
document.body.innerHTML = "<h1>Hallo Max</h1>";
```

> **Der entscheidende Unterschied:** PHP bereitet das "Paket" (HTML) im Lager (Server) vor. JavaScript packt das Paket erst beim Kunden (Browser) aus und strukturiert den Inhalt um.

---

## 6. PHP-Frameworks:

Sobald Projekte komplexer werden (z. B. Login-Systeme, Warenkörbe, API-Schnittstellen), schreibt man den Code nicht mehr "Raw" (Plain PHP), sondern nutzt Frameworks. Sie bieten fertige Bausteine für Sicherheit und Struktur.

| Framework          | Fokus / Einsatzgebiet            | Besonderheit                                                                             |
| ------------------ | -------------------------------- | ---------------------------------------------------------------------------------------- |
| **Laravel**        | Moderne Web-Apps, SaaS, Backends | Sehr beliebt, elegante Syntax, riesiges Ökosystem (Eloquent ORM).                        |
| **Symfony**        | Große Unternehmens-Anwendungen   | Extrem stabil, modular aufgebaut; wird oft für sehr skalierbare Projekte genutzt.        |
| **Laminas (Zend)** | Enterprise-Lösungen              | Fokus auf Sicherheit und Standards im Firmenumfeld.                                      |
| **Slim / Lumen**   | Microservices & REST-APIs        | Sehr leichtgewichtig; ideal, wenn man nur eine reine Daten-Schnittstelle (JSON) braucht. |

## 7. 🚀 Ausblick auf morgen

### 📌 Thema: WordPress & PHP

- Was ist ein CMS?
- Architektur von WordPress
- Rolle von PHP im CMS
- Aufbau eines Themes

👉 Ziel:
Verstehen, wie PHP in realen, produktiven Systemen eingesetzt wird

---

## 🧾 Zusammenfassung

Heute haben wir gelernt:

- Erste Schritte in einer containerisierten Entwicklungsumgebung ✅
- Zentrale Programmierkonzepte (Variablen, Arrays, Kontrollstrukturen, Funktionen) ✅
- Unterschiede zwischen PHP und JavaScript ✅
- Grundlagen von PHP als serverseitige Sprache ✅

---

### Referenz

- [PHP-Handbuch ](https://www.php.net/manual/de/)
- [PHP lernen: Tutorial für Ein­stei­ge­rin­nen und Ein­stei­ger](https://www.ionos.de/digitalguide/websites/webseiten-erstellen/php-lernen-leicht-gemacht-das-grosse-einsteiger-tutorial/)
- [Ich habe 24 Websites in 24 Stunden erstellt.](https://www.youtube.com/watch?v=2VvWM6gdDlk)
- [Lerne PHP in 10 Stunden // PHP Tutorial Deutsch // Kompletter Kurs](https://www.youtube.com/watch?v=NH8Nx-ZWWAA)

### Aufgabe

- [260504- PHP-Table](https://github.com/dci-fw-tz-025-d01/webtech_php_table)
- [260504-PHP-if/else](https://github.com/dci-fw-tz-025-d01/webtech_php_if_else)
