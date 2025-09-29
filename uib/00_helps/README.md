# Helps

## ✨ Namenskonventionen in der Programmierung: Der Stil-Guide für Deinen Code 🖋️

Der Name einer Variable oder Funktion ist ihre Visitenkarte! Fast jede Programmiersprache erlaubt verschiedene Schreibweisen, aber die Wahl der richtigen Konvention ist entscheidend für die Lesbarkeit und die Einhaltung von Sprachstandards (Style Guides).

- `dogName` (empfohlen in JS/Java)

- `dog_name` (empfohlen in Python/SQL)

- `DOG_NAME` (oft für Konstanten)

- `dog-name` (empfohlen in CSS/HTML/URLs)

**🐍 Snake Case**

Bei **Snake Case** (`snake_case`) werden Wörter durch einen Unterstrich (`_`) getrennt.

```php
user_id    // PHP, PYTHON
```

**🐫 Camel Case**
Camel Case (`camelCase`) zeichnet sich dadurch aus, dass das erste Wort klein geschrieben wird und jedes folgende Wort mit einem Großbuchstaben beginnt.

```js
userID; // JavaScript/TypeScript (Variablen, Funktionen),
```

**Kebab Case**
Beim Kebab Case (`kebab-case`) werden alle Wörter klein geschrieben und mit einem Bindestrich (`-`) getrennt.

```css

.header-main {
background: gray;
}
/*CSS-Selektoren, HTML-Attribute, URLs (im Webdesign)/*

```

## Wichtige Terminal-Befehle

Das Terminal ist Ihr mächtigstes Werkzeug, um das Betriebssystem direkt zu steuern. Eine saubere Arbeitsweise beginnt hier!

**Dateisystem-Navigation und -Erstellung**
| Aufgabe | Befehl (korrigiert/ergänzt) | Erklärung und wichtige Tipps |
| ------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 📂 Ordner erstellen | `mkdir projekt-name` | **Make Directory**: Erstellt einen neuen Ordner. Verwenden Sie Kebab Case (`-`) oder Snake Case (`_`), um Leerzeichen zu vermeiden. |
| 🔄 Ordner wechseln | `cd projekt-name` | **Change Directory**: Wechselt in den angegebenen Ordner. Mit `cd ..` geht man einen Ordner nach oben. |
| 📄 Datei erstellen | `touch index.html` | Erstellt eine **leere Datei** (z. B. `index.html` oder `styles.css`). Praktisch für den schnellen Start eines Projekts. |
| 📋 Inhalt auflisten | `ls` oder `ls -la` | Zeigt Dateien und Ordner im aktuellen Verzeichnis. `-la` zeigt auch **versteckte Dateien** und Details. |
| 📝 Datei bearbeiten | `nano datei.html` | Öffnet eine Datei im **einfachen Texteditor** direkt im Terminal. Mit `CTRL + O` speichern, mit `CTRL + X` beenden. |
| 🚮 Datei löschen | `rm datei.html` | **Remove**: Löscht eine Datei. ⚠️ Vorsicht: Der Befehl hat **keinen Papierkorb**! Gelöschtes ist endgültig weg. |
| 🗑️ Ordner löschen | `rm -r ordner-name` | Löscht einen Ordner und **alle Inhalte** darin. Verwenden Sie mit Bedacht, da dieser Vorgang nicht rückgängig gemacht werden kann. |
| 📦 Node-Projekt starten | `npm init -y` | Erstellt eine `package.json` mit Standardwerten – ein schneller Start für JavaScript/Node.js-Projekte. |

## vscode einrichten

**Erweiterungen für VScode installieren**

Durch die Erweiterungen kann unser Code besser aussehen und wir können ihn mit anderen Entwicklern austauschen

- Liveserver
- Prettier - code formatter

## Shortcuts for html

Vscode bietet eine Grundlage zum Schreiben von HTML

- `str + !` oder `html:5` erstellt ein Grundgerüst

- `section` oder `section.my-class`: Erstellt ein \<section> Element, optional mit einer Klasse.
- `p`: Erstellt ein \<p> Element.
- `ul` oder `ol`: Erstellt ein ungeordnetes oder geordnetes Listen-Element (\<ul> oder \<ol>).
- `li`: Erstellt ein Listenelement (\<li>).
- `img`: Erstellt ein Bild-Element (\<img>).
- `a`: Erstellt ein Anchor-Element (\<a>).

## shortcuts für Vscode

- `Str + Shift + A`: markierte Text kommentieren
- `Strg + B`: Blendet die Seitenleiste ein oder aus.
- `Strg + J`: Öffnet oder schließt das Terminalfenster.
- `Strg + D`: Wählt das nächste Vorkommen des ausgewählten Textes aus.
- `Strg + F`: Öffnet das Suchfeld, um Text im aktuellen Dokument zu suchen.
- `Strg + Shift + F`: Öffnet das Suchfeld, um Text in allen Dateien im Arbeitsbereich zu suchen.
- `Strg + Alt + Pfeiltaste nach oben/unten`: Dupliziert die aktuelle Zeile oder Auswahl.

- `Alt + Shift + Pfeiltaste nach oben/unten`: Bewegt die aktuelle Zeile nach oben oder unten.
- `Strg + Leertaste`: Öffnet den Vorschlag für IntelliSense.

- `Strg + Shift + P`: Öffnet das Befehlspalette, mit der Sie verschiedene Aktionen und Befehle schnell finden können.

- `Strg + Shift + I`: Formatieren des ausgewählten Codes.

## Emmet in Visual Studio Code

Emmet ist eine großartige Funktion in Visual Studio Code, die uns ermöglicht, schneller und effizienter HTML und CSS zu schreiben.

Mit Emmet können Sie Ihren Workflow beschleunigen und schnelleren HTML- und CSS-Code schreiben. Experimentieren Sie mit verschiedenen Abkürzungen, um zu sehen, wie Sie sie am effektivsten nutzen können!

- `!` und dann die Tab-Taste: Erzeugt ein grundlegendes HTML-Dokument.
- `html:5` und dann die Tab-Taste: Erzeugt das Grundgerüst für ein HTML5-Dokument.
- `div` und dann die Tab-Taste: Erzeugt ein \<div> Element.

**_Class_**

- `div.my-class` und dann die Tab-Taste: Erzeugt
  ein \<div> Element mit der Klasse "my-class".

  ```html
  <div class="my-class">...</div>
  ```

**_id_**

- `section#my-id` und dann die Tab-Taste: Erzeugt
  ein \<section> Element mit der `id` `my-id`.

  ```html
  <section id="my-id">...</section>
  ```

**_listen_**

- `ul>li*3` und dann die Tab-Taste: Erzeugt eine ungeordnete Liste mit drei Listenelementen.
- `ol>li*3{list}` und dann die Tab-Taste: Erzeugt eine geordnete Liste mit drei Listenelementen und mit `class` eingetragen.

**_Default text erstellen_**

- `lorem 50` erzeugt 50 wörter

- `img[src="bild.jpg"]` und dann die Tab-Taste: Erzeugt ein Bild-Element mit der Quelle "bild.jpg".

## Referenz

- [Emmet in Visual Studio Code](https://code.visualstudio.com/docs/languages/emmet)
- [Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
