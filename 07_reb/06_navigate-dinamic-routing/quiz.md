# 🎓 **Quiz: React Router (Link, NavLink, Routing)**

## **Teil 1 – Grundlagen (Multiple Choice)**

_(Eine Antwort ist richtig, außer wenn ausdrücklich mehrere erlaubt sind.)_

### **1. Was macht `<Link>` im Vergleich zu einem normalen `<a>`-Tag?**

A. Lädt die Seite neu
B. Verhindert den Page-Reload und navigiert innerhalb der SPA ✅
C. Öffnet immer eine neue Seite im neuen Tab
D. Funktioniert nur mit CSS

---

### **2. Wofür wird `<NavLink>` hauptsächlich verwendet?**

A. Für interne Navigation ohne Reload
B. Zum Einfärben von Links abhängig der aktuellen Route ✅
C. Um eine API zu laden
D. Zum Erstellen von Formularen

---

### **3. Welche Eigenschaft wird von `<NavLink>` automatisch geliefert?**

A. `props.age`
B. `props.isActive` ✅
C. `props.height`
D. `props.fileContent`

---

### **4. Der Router in einer React-App sorgt dafür, dass…**

A. HTML-Dateien vom Server neu geladen werden
B. nur CSS dynamisch geladen wird
C. verschiedene Komponenten abhängig von der URL angezeigt werden ✅
D. der Browser neu startet

---

### **5. Welche Route ist die Standardroute in diesem Beispiel?**

```tsx
{ index: true, element: <Home /> }
```

A. /home
B. /start
C. / ✅
D. Es gibt keine Standardroute

---

---

## **Teil 2 – Code-Verständnis (Richtig oder Falsch)**

### **6. `<NavLink>` kann erkennen, ob ein Benutzer gerade auf der Seite ist.**

Richtig

### **7. `<Link>` ist besser geeignet für Menüleisten als `<NavLink>`.**

Falsch

### **8. React Router lädt nur die Komponente, nicht die ganze HTML-Seite neu.**

Richtig

### **9. Ein `<Link>` kann nur innerhalb von `<BrowserRouter>` funktionieren.**

Richtig

### **10. `<NavLink>` kann mit einer Funktion CSS-Klassen abhängig von `isActive` zurückgeben.**

Richtig
