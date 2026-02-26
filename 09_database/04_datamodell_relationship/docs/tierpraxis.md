# Tierarztpraxis

Wir betreiben eine Tierarztpraxis und möchten unsere Daten künftig in einer Datenbank verwalten. Dazu sollen drei zentrale Bereiche erfasst werden:

**_1. Patienten (Tiere):_**
Jedes Tier gehört zu einem Besitzer. Erfasst werden Name (mind. 2 Zeichen, erforderlich), Tierart (z. B. Hund, Katze), Rasse (optional), Geburtsdatum und Gewicht (> 0).

**_2. Besitzer:_**
Ein Besitzer hat Vor- und Nachnamen (beides erforderlich), eine Telefonnummer (erforderlich) sowie optional eine eindeutige E-Mail-Adresse. Ein Besitzer kann mehrere Tiere besitzen.

**_3. Behandlungen:_**
Jede Behandlung gehört zu einem Tier und enthält Datum und Uhrzeit, eine verpflichtende Beschreibung, die Kosten (> 0) und den Namen des behandelnden Tierarztes.

Alle Daten sollen den genannten Anforderungen entsprechen und flexibel abrufbar sein.

### 1. Besitzer: Modell in JSON-Ormat

```json
{
      "id": 1,
      "vorname": "Anna",
      "nachname": "Müller",
      "telefon": "+491701234567",
      "email": "anna.mueller@email.de"
    },

```

### 2. Tier: Modell, in JSON-Format

```json
{
      "id": 1,
      "name": "Bello",
      "tierart": "Hund",
      "rasse": "Labrador",
      "geburtsdatum": "2020-05-10",
      "gewicht": 25.4,
      "owner_id": 1
    },

```

### 3. Behandlungen: Collection, Daten zum Testen in Postman

für Postman

```json
{
      "id": 1,
      "tier_id": 1,
      "datum_uhrzeit": "2025-02-01T10:30:00",
      "beschreibung": "Impfung gegen Tollwut",
      "kosten": 59.99,
      "tierarzt": "Dr. Weber"
    },

```

## Beziehungsmodell

- Ein `Besitzer` hat `mehrere Tiere` → **_One-to-Many_**

- Ein `Tier` gehört zu `einem Besitzer` → **_One-to-One_**

- Ein `Tier` hat `mehrere Behandlungen` → **_One-to-Many_**

- Eine `Behandlung` gehört zu `einem Tier` → **_One-to-One_**

- Mehrere `Doctors` können `ein Tier` behandeln → **_Many-to-One_**
