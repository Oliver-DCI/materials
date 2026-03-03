Die ersten 3 normaliesierungs Regeln:

1. Normalform (1NF): "Atomarität & Keine Listen"
   Regel: Jedes Feld darf nur einen einzigen Wert enthalten (atomar sein), und es darf keine Wiederholungsgruppen (Listen) geben.

Problem: In einer Spalte "Hobbys" steht Fußball, Lesen, Kochen.

Lösung: Jeder Wert bekommt eine eigene Zeile oder wird in eine eigene Tabelle ausgelagert. Außerdem braucht jede Tabelle einen Primärschlüssel.

2. Normalform (2NF): "Vollständige Abhängigkeit"
   Voraussetzung: Die Tabelle ist bereits in der 1NF.
   Regel: Jedes Nicht-Primärschlüssel-Feld muss vom gesamten Primärschlüssel abhängen, nicht nur von einem Teil davon.

Problem: Du hast einen zusammengesetzten Primärschlüssel aus RechnungsNr und ArtikelID. Wenn in dieser Tabelle auch der Kundenname steht, ist das falsch, denn der Name hängt nur von der RechnungsNr ab, nicht vom speziellen Artikel.

Lösung: Erstelle separate Tabellen. Eine für die Rechnung (mit Kundendaten) und eine für die Rechnungs-Positionen (welcher Artikel ist in welcher Rechnung).

3. Normalform (3NF): "Keine Umwege (Transitivität)"
   Voraussetzung: Die Tabelle ist bereits in der 2NF.
   Regel: Felder, die keine Primärschlüssel sind, dürfen nicht von anderen Feldern abhängen, die ebenfalls keine Primärschlüssel sind. (Keine "Abhängigkeit über Bande").

Problem: In einer Tabelle Mitarbeiter hast du die Spalten MitarbeiterID, Name und PLZ sowie Stadt.

Die Stadt hängt direkt von der PLZ ab.

Die PLZ hängt von der MitarbeiterID ab.

Damit hängt die Stadt indirekt (transitiv) von der MitarbeiterID ab.

Lösung: Die Stadt fliegt raus und kommt in eine eigene PLZ-Tabelle. In der Mitarbeiter-Tabelle bleibt nur die PLZ als Fremdschlüssel stehen.

Zusammenfassung als Merksatz
In der Datenbank-Welt gibt es einen berühmten Spruch, um sich die 3NF zu merken (eine Anlehnung an den US-Gerichtseid):

"The fields must provide the truth, the whole truth (2NF), and nothing but the truth (3NF), so help me Codd (der Erfinder der Normalisierung)."

Was bedeutet das?

The whole truth: Alles muss vom ganzen Schlüssel abhängen (2NF).

Nothing but the truth: Es dürfen keine Infos drin sein, die eigentlich zu einem anderen Feld gehören (3NF).
