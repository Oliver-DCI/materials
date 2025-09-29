## Namenskonvention in der Programmierung

Die folgenden Namen sind allesamt gültige Variablennamen in fast jeder Programmiersprache:

- dogName
- dog_name
- DOG_NAME
- dog-name

- **Snake Case**

```php
user_id    // PHP, PYTHON
```

- **Camel Case**

```js
userID; // JS-, TS-Variablen
```

- **Kebab Case**
  - CSS
  ```css
  header-main    /*  css-Selektoren */
  ```
  - HTML
  ```html
  header-main
  <!--- HTML Dateien--->
  ```

```bash
mkdir orddnername         # touch html.index
```

## Terminal Befehle

- **Ordner erstellen**

```bash
mkdir orddnername         # touch html.index
```

- **Datei erstellen**

```bash
touch dateiname         # touch html.index
```

- **Programm schließen**

```bash
pkill code         # vscode schließen
sudo killall code  #  vscode schließen
```

## vscode einrichten

**Erweiterungen für VScode installieren**

Durch die Erweiterungen kann unser Code besser aussehen und wir können ihn mit anderen Entwicklern austauschen

- Liveserver
- Prettier - code formatter
- GitHub copilot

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
