# Schleifen (engl. loops)

**Unsere Ziele**.

- Zu verstehen, warum Schleifen nützlich sind.
- Den Unterschied zwischen while und for-Schleifen zu erkennen.

![js loops](https://cdn.dribbble.com/users/566817/screenshots/11080555/media/4e7fd72a4785d29fda17a7074b16c228.gif)

Eine Schleife (auch „Wiederholung“ oder englisch loop) ist eine Kontrollstruktur in Programmiersprachen. Sie wiederholt einen Anweisungs-Block, solange die Schleifenbedingung als Laufbedingung gültig ist. Schleifen, deren Schleifenbedingung immer zur Fortsetzung führt oder die keine Schleifenbedingung haben, sind Endlosschleifen.

## for-loop

**Was ist eine Schleife?**
Stell dir vor, du sollst "Guten Morgen" 10-mal aufschreiben. Würdest du jede Zeile einzeln tippen oder eine Anweisung geben, die das 10-mal wiederholt?

Eine Schleife ist genau das: eine Anweisung, die einen Codeblock so lange wiederholt, bis eine bestimmte Bedingung nicht mehr erfüllt ist. Das spart Zeit und vermeidet Fehler!

**Syntax**
Der Schleifenkopf einer for-Schleife enthält eine **_Zählvariable_**, eine **_Fortführungsbedingung_** sowie eine **Anweisung** zur Änderung der Zählvariable.

1.  **Initialisierung:** `let i = 0`; - Startwert für den Zähler.
2.  **Bedingung:** `i < 10`; - Die Schleife läuft, solange die Bedingung wahr ist.
3.  **Inkrement/Dekrement:** `i++` - Was nach jedem Durchlauf passiert (hier: Zähler um 1 erhöhen).

```js
for (let i = 0; i < 10; i++) {
  console.log("Durchlauf:" + i); //Durchlauf 0,...,Durchlauf 9
}
```

<img src="https://www.programiz.com/sites/tutorial2program/files/javascript-for-loop_0.png" width="65%">

---

## While Loop

- Die whileSchleife führt einen Codeblock wiederholt aus, solange eine angegebene Bedingung erfüllt ist `true`.
  **Syntax**

1. **Bedingung:** `i < 10`; - Die While-Schleife prüft asl Erstes die Bedingung.
2. **Ausführung:** Nur wenn die Auswertung `true` ist, wird der Code im Schleifenkörper ausgeführt ( Zähler wird um 1 erhöht).
3. **Wiederholung**, Nach jedem Durchlauf wird diese Vorgang geprüft. Dieser Prozess wird **so lange** fortgesetzt, bis die Bedingung `false` wird.

```js
let i = 0; // Startposition
while (i < 10) {
  // Das its die Regel
  // body of loop
  console.log("Durchlauf:  " + i); // Durchlauf: 0,..., Durchlauf: 9
  i++; // erhöhe deine Zahl um 1
}
```

#

<img src="https://www.programiz.com/sites/tutorial2program/files/javascript-while-loop_0.png" alt="for-loop2" width="65%">

**mehr Lesematerial**

:point_right:[freecodecamp loops](https://www.freecodecamp.org/news/javascript-loops-explained-for-loop-for/)\
:point_right:[javascripttutorial break](https://www.javascripttutorial.net/javascript-break/)\
:point_right:[javascripttutorial continue](https://www.javascripttutorial.net/javascript-continue/)\
:point_right:[When-do-I-use-a-for-loop-and-when-do-I-use-a-while-loop](https://support.khanacademy.org/hc/en-us/articles/203327020-When-do-I-use-a-for-loop-and-when-do-I-use-a-while-loop-in-the-JavaScript-challenges-)

:point_right:[Interactive For Loop](https://maththebeautiful.com/for-loop/)

:point_right:[for loop - while loop](https://sabe.io/classes/javascript/loops/)
