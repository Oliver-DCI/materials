## HTML-Grundstruktur

### 1. Erstelle deine erste `index.html`

```html
<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <title>Meine erste Seite</title>
  </head>
  <body>
    <h1>Willkommen auf meiner Seite!</h1>
    <p>Dieser Text ist ein Absatz.</p>
    <p>
      Besuche <a href="https://example.com">meine Webseite</a> und sieh dir
      meine Bilder an:
    </p>
    <img src="myProfilBild.png" alt="mein Profile Bild" />
  </body>
</html>
```

**Beschreibung**

- **Aufbau** Jede Webseite hat ihr Grundgerüst die mindestens aus folgenden HTML-Elemente besteht:
  - `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`
- **Basis-Tags** `<h1>`-`<h6>`, `<p>`, `<a>`, `<img>`

### 2. Semantisches HTML- Elemente

Den Inhalt nicht nur anzeigen, sondern ihm auch eine **Bedeutung (Semantik)** geben, was für **Suchmaschinen (SEO)** und **Barrierefreiheit** essenziell ist.

- **Semantik:** Verwendung von Tags, die ihren Inhalt beschreiben (z.B. `<nav>` ist eine Navigation, nicht nur ein `<div>`).
- **Layout-Elemente:** Nutzung von modernen HTML5-Tags zur Strukturierung des Seitenlayouts. (**`<header>`**, **`<nav>`**, **`<main>`**, **`<section>`**, **`<footer>`**)

- **Non-Semantik:** Das neutrale Element, das nur als Container dient, wenn kein passenderes Tag existiert.(z.B.: `div`, `span`)

**Beispiel**

```html
<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <title>Meine erste Seite</title>
  </head>
  <body>
    <header>
      <nav>
        <a href="/">Home</a>
        <a href="/about">Über uns</a>
      </nav>
    </header>
    <main>
      <h1>Willkommen auf meiner Seite!</h1>
      <p>Dieser Text ist ein Absatz .</p>

      <p>
        Besuche <a href="https://example.com">meine Webseite</a> und sieh dir
        meine Bilder an:
      </p>
      <img src="myProfilBild.png" alt="my Profile" />
      <section>
        <h2>Aktuelle News</h2>
        <p>Dieser Abschnitt gruppiert verwandte Inhalte.</p>
      </section>
      <div class="info-box">Weitere Informationen</div>
    </main>

    <footer>
      <p>&copy; 2025 -Loco poco-</p>
    </footer>
  </body>
</html>
```

[🔙](../README.md)
