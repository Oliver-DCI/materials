"use server";
import { Todo } from "@/models/Todo";
import { revalidatePath } from "next/cache";
import { connect } from "@/lib/mongodb";

/*******************************
 * Erstellt ein neues Todo in der Datenbank.
 * @param formData - Die Daten aus dem HTML-Formular.
 */
export async function createTodo(formData: FormData) {
  try {
    // 1. Verbindung zur MongoDB herstellen
    await connect();

    // 2. Daten aus dem FormData-Objekt extrahieren
    const title = formData.get("title") as string;

    // 3. Validierung: Sicherstellen, dass der Titel nicht leer ist oder nur aus Leerzeichen besteht
    if (!title || title.trim() === "")
      return { error: "Der Titel darf nicht leer sein." };

    // 4. Neues Todo-Dokument in der Datenbank erstellen
    // Standardmäßig ist 'completed' meist auf 'false' im Schema gesetzt
    await Todo.create({
      title: title.trim(),
      completed: false,
    });

    // 5. Den Cache für die Todo-Seite aktualisieren, damit das neue Todo sofort erscheint
    revalidatePath("/todo");

    return { success: true };
  } catch (error) {
    // 6. Fehlerbehandlung bei Datenbank- oder Netzwerkproblemen
    console.error("Fehler beim Erstellen des Todos:", error);
    return { error: "Fehler beim Speichern der Aufgabe." };
  }
}

//##### Erledigte Todo beiem KLiclen auf den Title
/**
 * Wechselt den Erledigungsstatus (completed) eines Todos.
 * @param id - Die MongoDB ID des Todos.
 */
export async function toggleTodo(id: string) {
  try {
    // 1. Verbindung zur Datenbank herstellen
    await connect();

    // 2. Todo suchen
    const todo = await Todo.findById(id);

    // 3. Falls kein Todo gefunden wurde, abbrechen
    if (!todo) return { error: "Todo nicht gefunden" };

    // 4. Status umkehren (true -> false / false -> true)
    todo.completed = !todo.completed;

    // 5. Änderungen in der DB speichern
    await todo.save();

    // 6. Cache aktualisieren, damit die UI sofort die Änderung zeigt
    // Nutze den Pfad, auf dem die Liste angezeigt wird (z.B. "/")
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Fehler beim Umschalten des Todos:", error);
    return { error: "Fehler beim Aktualisieren des Status" };
  }
}
//#################### UpdateTodo
/**
 * Aktualisiert den Text eines vorhandenen Todos.
 */
export async function updateTodo(id: string, newTitle: string) {
  try {
    await connect();
    const updated = await Todo.findByIdAndUpdate(id, { title: newTitle });
    if (!updated) return { error: "Nicht gefunden" };
    revalidatePath("/todo");
    return { success: true };
  } catch (error) {
    return { error: "Update fehlgeschlagen" };
  }
}

// ############# Delete
/**
 * Löscht ein spezifisches Todo aus der Datenbank anhand seiner ID.
 * @param id - Die eindeutige MongoDB-ID des zu löschenden Dokuments.
 */
export async function deleteTodo(id: string) {
  try {
    // 1. Datenbankverbindung sicherstellen
    await connect();

    // 2. Das Dokument in der MongoDB suchen und entfernen
    const deletedTodo = await Todo.findByIdAndDelete(id);

    // 3. Überprüfung, ob das Todo überhaupt existierte
    if (!deletedTodo) return { error: "Aufgabe existiert nicht mehr." };

    // 4. Den Cache für die Todo-Seite aktualisieren, damit das Item sofort aus der Liste verschwindet
    // Es ist Best Practice, den spezifischen Pfad "/todo" zu nutzen, wenn die Liste dort liegt.
    revalidatePath("/todo");

    return { success: true };
  } catch (error) {
    // 5. Fehler abfangen (z.B. Verbindungsfehler oder ungültige ID-Formate)
    console.error("Fehler beim Löschen des Todos:", error);
    return { error: "Fehler beim Löschen der Aufgabe." };
  }
}
