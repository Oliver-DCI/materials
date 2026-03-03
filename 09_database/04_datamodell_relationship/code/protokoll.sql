-- 1. Einfache Auswahl: Zeige alle Namen und Tierarten (species) aus der Tabelle pet an.
SELECT name, species FROM pet;
-- 2. Filterung: Liste alle Haustiere auf, die älter als 5 Jahre sind.
SELECT * FROM pet WHERE age > 5;
SELECT name FROM pet WHERE age > 5;

-- 3. Sortierung: Gib alle Behandlungen aus, sortiert nach den Kosten (die teuerste zuerst).
SELECT description, cost  FROM treatment ORDER BY  cost DESC; 

-- 4. Mustererkennung: Finde alle Besitzer, deren Name mit 'M' beginnt.
-- Klausel: LIKE  'David', LIKE '%vid', LIKE 'M%'
SELECT name FROM owner WHERE name LIKE 'David'; -- David
SELECT name FROM owner WHERE name LIKE 'M%'; -- keine Namen 
SELECT name FROM owner WHERE name LIKE '%a%' OR  name LIKE '%A%'; 
SELECT name AS Namen_mit_Endung_a FROM owner WHERE name LIKE '%a'; 



-- 5. Aggregration: Wie hoch sind die durchschnittlichen Kosten aller Behandlungen?
-- KLausel AVG := avarega
SELECT  AVG (cost) AS durchschnitt FROM treatment;
SELECT  ROUND(AVG (cost), 2) AS durchschnitt FROM treatment;

-- 6. Joins (Einfach): Zeige die Namen aller Haustiere und den Namen ihres jeweiligen Besitzers an.
/* SELECT *
FROM pet
JOIN owner ON pet.owner_id = owner.owner_id;
 */

 -- JOIN ohne Aliase
/* SELECT pet.name AS pet_name, owner.name AS owner_name
FROM pet
JOIN owner ON pet.owner_id = owner.owner_id;
 */
SELECT p.name AS pet_name, o.name AS owner_name
FROM pet p
JOIN owner o ON p.owner_id = o.owner_id;

-- 7. Joins (Komplexer): Liste alle Behandlungen auf, inklusive des Namens des Tieres, das behandelt wurde.
/* SELECT treatment.description, pet.name
FROM treatment 
JOIN pet  ON treatment.pet_id = pet.pet_id;
 */

SELECT t.description, p.name
FROM treatment t
JOIN pet p ON t.pet_id = p.pet_id;

-- 8. Gruppierung: Wie viele Tiere besitzt jeder Besitzer? (Zeige owner_id und die Anzahl der Tiere).



-- 9. Verschachtelte Filter: Zeige alle Behandlungen für Tiere der Spezies 'dog' an.
/*  
SELECT treatment.*
FROM treatment
JOIN pet ON treatment.pet_id = pet.pet_id
WHERE pet.species = 'dog';
 */ 
SELECT p.name, p.species, t.description, t.cost
FROM treatment t
JOIN pet p ON t.pet_id = p.pet_id
WHERE p.species = 'dog';
 
-- 10. Updates: Erhöhe das Alter von 'Shamte' um ein Jahr (weil sie Geburtstag hat).

UPDATE pet SET age = age +1 WHERE name = 'Shamte';
-- 11. Der "Triple Join" (Besitzer, Tier, Behandlung)
SELECT owner.name AS owner,  pet.name As pet, treatment.description 
FROM owner 
JOIN pet  ON owner.owner_id = pet.owner_id;
JOIN treatment  ON pet.pet_id = treatment.pet_id;

/* 
SELECT o.name, p.name, t.description 
FROM owner o
JOIN pet  p ON  o.owner_id = p.owner_id 
JOIN treatment t ON p.pet_id = t.pet_id; 
*/

-- 12. Umsatz-Ranking pro Besitzer

-- 13 Tiere ohne Behandlung (Identifikation von "gesunden" Tieren)

-- 14. Filter über drei Ecken

-- 15. Kosten-Analyse nach Tierart