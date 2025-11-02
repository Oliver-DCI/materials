# 🔒 Verschlüsselung vs Hashing 🔑

## 🎯Lernziele

- Die konzeptionellen Unterschiede zwischen **Verschlüsselung** **(Umkehrbarkeit**) und **Hashing** (**Unumkehrbarkeit**) klar benennen können.

- Die korrekte Anwendung dieser Verfahren in der Webentwicklung begründen können (z.B. **Hashing für Passwörter**, **Verschlüsselung für Übertragung**).

- Die Wichtigkeit von **Salting**(**salt**) im Kontext der Passwortsicherheit erklären können.

- Moderne, empfohlene Algorithmen (wie **bcrypt**) korrekt anwenden können.

## Hashing und Verschlüsselung sind beides kryptografische Verfahren, aber sie dienen unterschiedlichen Zwecken und funktionieren auf unterschiedliche Weise.

## 1. Verschlüsselung vs Hashing

Verschlüsselung und Hashing gehören zu den grundlegenden Konzepten im Bereich der Datensicherheit. Beide Verfahren dienen dem Schutz von Informationen, verfolgen jedoch unterschiedliche Ziele und Funktionsweisen.  
In der folgenden Grafik wird der Unterschied zwischen diesen beiden Methoden veranschaulicht.

![Encryption vs. Hashing](https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2023_01_MicrosoftTeams-image-253.jpg)

---

### 1\.2 Verschlüsselung

Die Verschlüsselung von Daten findet mithilfe von Algorithmen, so dass sie für jeden außer dem Empfänger unlesbar sind. Der Empfänger verfügt über den erfoglichen Schlüssel, um den Entschlüsselungsprozess rückgängig zu machen.

- Die ursprünglichen Daten nennt man **Klartext** (z. B. eine normale Nachricht).
- Die verschlüsselten unlesbaren Daten heißen **Chiffretext** oder **Geheimtext**.

Ziel der **Verschlüsselung und Entschlüsselung** besteht darin, den Klartext **sicher zu übertragen**
und anschlißend beim Empfänger **korrekt wiederherstellen**.

> 🔐 Verschlüsselung ist **umkehrbar** – sie ist also ein **bidirektionaler Prozess**.

**Beispiel** **HTTPS (Hypertext Transfer Protocol Secure)** ist eine sichere Version von HTTP.
Die Verbindung zwischen deinem Browser und der Webseite wird **verschlüsselt**, sodass Dritte
den Datenverkehr nicht **mitlesen oder** **manipulieren** können.
Damit das funktioniert, verwendet die Webseite ein **SSL-/TLS-Zertifikat**, das:

- ihre Identität bestätigt, und
- die **verschlüsselte Kommunikation** ermöglicht

**Beispiele**:

- **_Einfache Verschlüsselung_**
  > H => all, a => tet, l => cat, o => fus, n =>sos  
  > **"Hallo Hana"** => **"alltetcatacatfus" "alltetsostet"** => "Hallo Hana".

---

- **_Einfache Verschlüsselung mit_**: [ROT13](https://rot13.com/)
  Jeder Buchstabe wird um 13 Stellen verschoben:

  > **"Hallo"** => **unyyb**

---

- **_Cäsar-Verschlüsselung_**
  Verschieben jeden Buchstaben um **5 Positionen** im Alphabet

  > a **_b_** c d e f **_g_** h i j k l m n o p q r s t u v w x y z
  > **"bahnhof"** => **"gfmsmtk"**

---

- **_Verschlüsseln mit JavaScript:_**(`crypto` Modul)
  In Node.js können Daten mit dem integrierten Modul crypto verschlüsselt werden. Moduls

---

- **_Symmetrische Verschlüsselung_**
  Verwendet **den gleichen Schlüssel** zum Ver- und Entschlüsseln
  Beispiel: **AES**, **Blowfish**

- **_Asymmetrische Verschlüsselung_**
  Nutzt ein **Schlüsselpaar** – einen **öffentlichen** und einen **privaten** Schlüssel.
  Beispiel: **RSA**

## ![Symmetrische Verschlüsselung](https://www.myrasecurity.com/assets/79302/1673878628-seo_verschluesselung_symmetrisches-verfahren_de_transparent_desktop.png?auto=compress%2Cformat&w=531)

---

### 1\.2 Hashing

**Hashing** bietet in vielen Fällen **mehr Sicherheit als Verschlüsselung**, da **Hashwerte nicht zurückgerechnet** werden können.
Es wird häufig in der **Datenbanksicherheit**, bei der **Verwaltung von Nutzerdaten**,
der **Passwortspeicherung** und der **Zugriffsauthentifizierung** eingesetzt.

> Hashing ist **nicht umkehrbar** (**_einseitig_**), also ein **unidirektionaler Prozess**.

![Hashing](https://www.thesslstore.com/blog/wp-content/uploads/2018/12/Hashing-Example-1024x492.png)

**Beispiel:**

"Bahnhof" => "0ccc8fa79afa07c4d6419b7130fae813241630ce9573c83c9d40c851776c5dfd"

#### **Eigenschaften von Hashing**

- Ein Hashing-Algorithmus erstellt einen String aus einem beliebigen Eingabedaten einen **eindeutigen Zeichenstring**
  der **nicht** in den ursrünglichen Text zurückverwandelt werden kann.
- Für **dieselbe Eingabe** wird **IMMER derselber Hashwert** erzeugt.
- **Kleinste Änderungen** in der Eingabe führen zu **stark unterschiedlichen Hashwerten**.

#### 1\.2\.1 Anwendung: Hashen für Passwörter

In jeder modernen Webanwendung müssen Benutzer **Passwörter** angeben, um sich zu registrieren oder anzumelden. Diese **Passwörter sind besonders sensible Daten** und dürfen niemals im **Klartext** (Originalform) in der Datenbank gespeichert werden.

- Die Passwörter sollten nicht im Originalzustand (Klartext) auf der Datenbank gespeichert werden.
- Durch Hashing wird ein Password in eine lange Zeichenkette umgewandelt, die nicht mehr zurückgerechnet werden kann.
- Für sensible Daten wie Passwörter ist Hashing ein Standard-Sicherheitsverfahren in der SoftwareEntwicklung.
- Hashing ist ein einseitiger Prozess, d.h., das ursprüngliche Passwort nicht mehr wieder zurückgerechnet wird.

**Vorteile**:

- Erhöhung der Privatsphäre
- Erhöht die Sicherheit, falls die Daten gestohlen werden

#### 🧮 Typischer Datenfluss (Registrierung):

1. `User` registriert sich
2. Backend speichert die Nutzerdaten und speichert den gehashten Wert des Passwortes in der Datenbank.

   ```js
   {
        "username": "max.mustermann",
        "password": "mustermann12345"
   }
   // In der Datenbank wird folgendes gespeichert:
   {
        "username": "max.mustermann",
        "password": "7afdf432cbe9dfec8f17a321a228653a28703115561813c07005c2d655271a00"
   }
   ```

### 🔐 Typischer Datenfluss (Login):

1. `User` möchten sich einloggen und verschickt Nutzername und Passwort
2. Backend **hasht** das übergebene **Passwort** und vergleicht mit dem Eintrag in der Datenbank

#### Bekannte Hash-Algorithmen

- Secure Hashing Algorith (SHA)
- MD5-Hashing-Algorithmus (MD5)

**1. SHA-1** : Hash-Wert besteht aus **_160 Bit_**

**2. SHA-256** : Hash-Wert besteht aus **_256 Bit_**, Bsp: Zertifikaten (HTTPS), digitale Signaturen

**3. bcryptjs** ist ein moderner und sicherer Ansatz zur Hash-Erzeugung in Webanwendungen ist die Verwendung der bcryptjs-Bibliothek. `bcryptjs` ist eine reine JavaScript-Implementierung von bcrypt – ideal für Lernzwecke und CLI-Anwendungen.

## 2 bcryptjs

**_Bcryptjs_** ist eine reine JavaScript-Implementation des **_bcrypt-Algorithmus_**. Sie wurde entwickelt, um Passwörter sicher zu speichern. Der Algorithmus ist langsam und nutzt einen zufälligen Zusatzwert (Salt), der jeden Hash einzigartig macht – selbst bei dem gleichen Passwort.

Es gibt sowohl eine synchrone Hash-Funktion `bcrypt.hashSync()` als auch eine asynchrone `bcrypt.hash()`. Die asynchrone Variante unterstützt Callback-Funktionen und Promises zur Behandlung des Ergebnisses.

**Vorteile**.

- Einfacher zu lesen und verstehen
- Unterstützt die **_Salt-Generierung_** (Salt) und Hashin-Schritten automatisch
- Schütz besser gegen Brute-Force-Angriffe (**_Schwer nzu knaken_**)
- Weniger Code und einfacher in Node.js integrierbar

---

![File-Bcrypt](https://upload.wikimedia.org/wikipedia/commons/3/32/Bcrypt.png)

**⚙️ Vorbereitung**

```bash
bun add bcryptjs && bun add -D @types/bcryptjs


```

---

**Zusammenfassung**
Referenz: [Hashing vs. Verschlüsselung: Was ist der Unterschied?](https://nordvpn.com/de/blog/hashing-vs-encryption/)

|                                                           | Hashing | Verschlüsselung |
| --------------------------------------------------------- | ------- | --------------- |
| Ein **einseitiger Prozess** (nicht umkehrbar)             | ✅      | ❌              |
| Gewährleistet **Datenintegrität**                         | ✅      | ❌              |
| Schütz **Daten während der Übertragung**                  | ❌      | ✅              |
| Wird häufig in **Unternehmen und Websystemen** eingesetzt | ✅      | ✅              |
| Nützlich für **Privatanwender und Unternehmen**           | ❌      | ✅              |

#### **Anwendung: Hashing vs. Verschlüsselung(ChatGPT)**.

**Hashing in der Praxis**

- **_Passwörtspeicherung_** in Datenbanken
- **_Passwortprüfung beim Login_** durch Vergleich von Hashwerten
- **_Integritätsprüfung_** von Dateien oder Downloads (z. B. mit SHA-256 oder SHA-512)
- **_Digitale Signaturen_** zur Überprüfung der Echtzeit und Unverändernbarkeit von Dokumenten (z. B. PDF, E-Mails)

**Verschlüsselung in der Praxis**.

- **_WLAN-Sicherheit_** mit WPA2/WPA3 (AES-Verschlüsselung)
- **_E-Mail-Verschlüsselung_** mit PGP oder S/MIME
- **_Ende-zu-Ende verschlüsselte_** Chats (z. B. bei WhatsApp, Signal)
- **HTTPS-Verbindungen** (über **_TLS/SSL_** im Webbrowser)
- **_Schutz sensibler Daten_** in verschlüsselten Datenbanken (z. B. medizinische Daten)

### Tools :

➤ [10015.io](https://10015.io/tools/md5-encrypt-decrypt)\
➤ [rot13](https://rot13.com/)

### Aufgabe

[251103-bep-encryption-hashing](https://classroom.github.com/a/N8jIHO48)

### Referenz

➤ [Hash a password](https://bun.com/docs/guides/util/hash-a-password)

- [Generate a UUID](https://bun.com/docs/guides/util/javascript-uuid)
- [Hashfunktion](https://de.wikipedia.org/wiki/Hashfunktion)
- [Hashtabelle](https://de.wikipedia.org/wiki/Hashtabelle)
- [How to Auto-Hash Passwords in Mongoose](https://www.slingacademy.com/article/how-to-auto-hash-passwords-in-mongoose/)
- [[10] - Was ist Hashing? So funktioniert das Hashverfahren ](https://www.ionos.de/digitalguide/websites/web-entwicklung/hashing/)
- [Wikipedia Bcrypt](https://de.wikipedia.org/wiki/Bcrypt)
- [bcrypt.js](https://www.npmjs.com/package/bcryptjs)
