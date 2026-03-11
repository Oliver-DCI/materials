# Coffeeshop

Ein modernes Webprojekt zur Verwaltung eines Coffeeshops.
Die Anwendung ermöglicht die Verwaltung von **Benutzern, Produkten, Bestellungen und Rechnungen**.
Das Projekt basiert auf einem modernen JavaScript/TypeScript-Stack und verwendet eine relationale Datenbank.

---

# Überblick

Dieses Projekt ist eine einfache Shop-Verwaltung für einen Coffeeshop.
Es konzentriert sich auf die grundlegenden Funktionen eines kleinen Shops:

* Benutzer verwalten
* Produkte verwalten
* Bestellungen verwalten
* Rechnungen anzeigen

Die aktuelle Struktur stellt die **Verwaltungslogik des Shops** dar.
Authentifizierung und Autorisierung werden später mit einem Auth-System integriert.

---

# Technologie-Stack

Das Projekt verwendet folgende Technologien:

* **Bun** – JavaScript Runtime und Paketmanager
* **TypeScript** – Typsichere Entwicklung
* **Next.js** – React Framework für moderne Webanwendungen
* **Sequelize** – ORM für Datenbankzugriff
* **PostgreSQL** – Relationale Datenbank
* **pg / pg-hstore** – PostgreSQL Treiber für Sequelize
* **bcrypt** – Verschlüsselung von Benutzerpasswörtern
* **NextAuth** – Authentifizierungssystem für Benutzer

---

# Projektstruktur

Die folgende Struktur organisiert die Anwendung in klar getrennte Bereiche.

## Root

* `.env`
  Enthält Umgebungsvariablen wie Datenbankzugang oder Secrets.

---

## src/app

Dieser Bereich enthält die **API-Routen und App-Logik**.

* `users`
  Funktionen zur Verwaltung von Benutzern.

* `orders`
  Logik für Bestellungen.

* `products`
  Verwaltung der Shop-Produkte.

* `invoice/[id]/route.ts`
  Dynamische Route zum Abrufen einer Rechnung anhand der ID.

---

## src/models

Hier befinden sich die **Sequelize-Modelle**, die die Datenbanktabellen definieren.

* `index.ts`
  Initialisiert und verbindet alle Modelle.

* `Order.ts`
  Modell für Bestellungen.

* `Product.ts`
  Modell für Produkte.

* `User.ts`
  Modell für Benutzer.

---

## src/components

Wiederverwendbare UI-Komponenten.

* `Button`
  Eine einfache Button-Komponente für die Benutzeroberfläche.

---

## src/serviceDb

In diesem Bereich befinden sich **Service-Funktionen**, die mit der Datenbank arbeiten.

Beispiele:

* `getAllUsers()` – lädt alle Benutzer
* `getAllProducts()` – lädt alle Produkte
* `getOrders()` – lädt Bestellungen

Diese Services kapseln den direkten Zugriff auf die Datenbank.

---

## src/config

Konfigurationsdateien der Anwendung.

* `sequelize`
  Konfiguration der Datenbankverbindung.

---

## src/db

Datenbankbezogene Skripte.

* `index.ts`
  Startet und initialisiert die Datenbankverbindung.

* `seedData.ts`
  Enthält Testdaten zum Befüllen der Datenbank.

---

# Datenbank erstellen

Bevor das Projekt gestartet wird, muss eine PostgreSQL-Datenbank erstellt werden.

1. PostgreSQL öffnen:

psql postgres

2. Datenbank erstellen:

CREATE DATABASE restaurant;

---

# Projekt Setup

## 1. Next.js Projekt erstellen

bun create next-app@latest coffeeshop

---

## 2. Abhängigkeiten installieren

bun add sequelize pg pg-hstore lucide-react

---

## 3. TypeScript Typen für PostgreSQL installieren

bun add -d @types/pg

---

## 4. Seed Script in package.json hinzufügen

Ein Script kann hinzugefügt werden, um Testdaten automatisch zu laden.

"seed": "bun run src/scripts/seedDabase"

---

# Seed Daten

Seed-Daten sind Testdaten für die Entwicklung.
Sie werden verwendet, um die Datenbank schnell mit Beispieldaten zu füllen, zum Beispiel:

* Beispielbenutzer
* Beispielprodukte
* Beispielbestellungen

---

# Ziel des Projekts

Dieses Projekt dient als Grundlage für einen vollständigen Coffeeshop-Shop mit:

* Benutzerverwaltung
* Produktverwaltung
* Bestellmanagement
* Rechnungsübersicht
* Authentifizierung
* Autorisierung



