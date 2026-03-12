// --- In services/todo.ts ---
import { Todo as TodoModel } from "@/models";
import { Todo } from "@/types/todo";

/**
 * ## 1. Hilfsfunktion: Serialisierung
 * Wandelt ein Sequelize-Model (Database) in ein reines Daten-Objekt (API/Frontend) um.
 * Dies ist notwendig, weil Sequelize-Objekte komplexe Methoden enthalten, die nicht
 * einfach an den Client gesendet werden können.
 */
function serializeTodo(todo: any): Todo {
  // Holt die reinen Datenfelder aus dem Sequelize-Instanz-Objekt
  const data = todo.get({ plain: true });

  return {
    // ## 2. Datenfelder eins-zu-eins zuordnen
    id: data.id,
    title: data.title,

    // ## 3. Feldnamen-Konsistenz
    // Wir bleiben bei 'done', wie in deinem Model und deinem Todo-Interface definiert.
    // Der Nullish Coalescing Operator (??) stellt sicher, dass false nicht als null gewertet wird.
    done: data.done ?? false,

    // ## 4. Security-Feld hinzufügen
    // Das Feld 'user_id' ist zwingend erforderlich, damit das Frontend
    // die Berechtigung prüfen kann (behebt TS2741).
    user_id: data.user_id,

    // ## 5. Datums-Konvertierung
    // API-Clients erwarten meist Strings (ISO), keine JS-Date-Objekte.
    createdAt:
      data.createdAt instanceof Date
        ? data.createdAt.toISOString()
        : String(data.createdAt),

    updatedAt:
      data.updatedAt instanceof Date
        ? data.updatedAt.toISOString()
        : String(data.updatedAt),
  };
}

/**
 * ## 6. Datenbank-Abfrage
 * Holt alle Todos für einen bestimmten Benutzer aus der PostgreSQL-Datenbank.
 */
export async function getAllTodos(userId: number): Promise<Todo[]> {
  try {
    // ## 7. Sequelize-Abfrage mit Filter
    const rawTodos = await TodoModel.findAll({
      where: {
        user_id: userId, // Filtert in der DB: Spalte 'user_id' muss mit 'userId' übereinstimmen
      },
      order: [["createdAt", "DESC"]], // Neueste Aufgaben zuerst
    });

    // ## 8. Transformation
    // Wir wandeln jedes Datenbank-Objekt mit unserer Hilfsfunktion um.
    return rawTodos.map(serializeTodo);
  } catch (error) {
    console.error("Fehler beim Abrufen der Todos:", error);
    return []; // Im Fehlerfall leeres Array zurückgeben
  }
}
