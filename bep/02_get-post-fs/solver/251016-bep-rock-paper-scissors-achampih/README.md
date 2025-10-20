# 🎮 POST-Aufgabe: **Papier – Schere – Stein (Rock-Paper-Scissors)**

## 🎯 Ziel der Aufgabe

- Einen **Express-Server** mit **TypeScript** aufsetzen.
- JSON-Daten per **POST** empfangen und verarbeiten.
- Spiel-Logik korrekt auswerten (**Gewonnen**, **Verloren**, **Unentschieden**).
- Ergebnis als JSON zurückliefern und mit Tools wie Postman testen.

---

## 📋 Aufgabe — Schritt für Schritt

### 1. Projekt anlegen & Server starten 🏗️

- Lege ein neues Projekt an und installiere die nötigen Abhängigkeiten für Express + TypeScript.
- Richte ein Skript ein, mit dem der Server im Entwicklungsmodus startet.
- Vergewissere dich, dass der Server erreichbar ist (z. B. ein einfacher GET-Request `/` ).

---

### 2. JSON-Parsing aktivieren 📦

- Stelle sicher, dass der Server JSON-Bodies in POST-Requests korrekt parsen kann.
- Teste das mit einem simplen POST-Request und beobachte, ob der Body am Server ankommt.

---

### 3. Endpoint `/api/play` anlegen 🎯

- Lege einen POST-Endpoint mit Pfad `/api/play` an, der die Spielanfrage entgegennimmt.
- Der Request-Body soll ein Objekt mit dem Zug des Spielers enthalten (z. B. `{ "spieler": "papier" }`).

---

### 4. Eingabevalidierung 🔎

- Prüfe, ob der Request-Body das notwendige Feld enthält und ob dessen Wert einer gültigen Spieloption entspricht: `"stein"`, `"papier"`, `"schere"`.
- Wenn die Eingabe ungültig ist, antworte mit einem passenden HTTP-Status und einer erklärenden Fehlermeldung.

**Tipp:** Beschreibe in der Fehlermeldung genau, warum die Anfrage abgelehnt wurde (z. B. fehlendes Feld, ungültiger Wert).

---

### 5. Server-Zug bestimmen (Zufall) 🎲

- Lasse den Server eine seiner drei Optionen zufällig wählen (`stein`, `papier`, `schere`).

**Tipp:** Diese Optionen kannst du in einem Array speichern, so dass der Server zufällig sie
ausgeben kann.

---

### 6. Spielauswertung & Ergebnis bestimmen 🧠

- Vergleiche Spieler-Zug und Server-Zug und bestimme eines der Ergebnisse: `gewonnen`, `verloren`, `unentschieden`.
- Achte darauf, dass die Spielregeln korrekt abgebildet sind:

  - **Stein** schlägt **Schere**
  - **Schere** schlägt **Papier**
  - **Papier** schlägt **Stein**

---

### 7. Antwort als JSON zurückgeben 📤

- Antworte auf die POST-Anfrage mit einem JSON-Objekt, das mindestens folgende Felder enthält:

  - `serverZug`: (z. B. `"stein"`)
  - `result`: einer der Werte `"gewonnen"`, `"verloren"`, `"unentschieden"`

- Verwende passende HTTP-Statuscodes (z. B. `200` bei erfolgreichem Spiel, `400` bei fehlerhafter Anfrage).

**Tipp:** Ergänze optional ein Feld `message` für menschenlesbare Hinweise (z. B. `"Du hast gewonnen — gut gespielt!"`).

---

### 8. Testen mit Postman

- Erstelle Test-Requests in Postman: eine Sammlung mit Beispielen für gültige und ungültige Bodies.
- Prüfe alle drei Fälle (**gewonnen**, **verloren**, **unentschieden**) mehrfach, um Zufallsverhalten zu beobachten.

## Viel Erfolg & Spaß! 🎉
