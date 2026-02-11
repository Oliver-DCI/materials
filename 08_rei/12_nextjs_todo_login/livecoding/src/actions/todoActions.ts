"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Todo } from "@/models/Todo";
import { connect } from "@/lib/mongodb";
import { revalidatePath } from "next/cache";

// Definiere einen Typ für den Status
export type FormState = {
  success?: boolean;
  error?: string;
} | null;

/**************************
 * CREATE todo
 * @param prev
 * @param formData
 * @returns
 */
export async function createTodo(
  prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // ### 1. Session abrufen
  const session = await getServerSession(authOptions);

  // #### 2. Sicherheits-Check: Nur wenn eingeloggt, darf erstellt werden
  if (!session || !session.user?.id) {
    return { error: "Du musst eingeloggt sein, um Aufgaben zu erstellen." };
  }

  try {
    await connect();

    const title = formData.get("title") as string;

    if (!title || title.trim() === "") {
      return { error: "Der Titel darf nicht leer sein." };
    }

    // ### 3. Todo mit Verknüpfung zum User erstellen
    await Todo.create({
      title: title.trim(),
      completed: false,
      userId: session.user.id, // <--- WICHTIG: Die ID aus der Session nutzen
    });

    // ### 4. Cache aktualisieren
    // Da deine Todo-App auf der Startseite liegt, revalidieren wir "/"
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Fehler beim Erstellen des Todos:", error);
    return { error: "Fehler beim Speichern der Aufgabe." };
  }
}
/**************************
 * DELETE Todo
 * @param todoId 
 * @returns 
 */
export async function deleteTodo(todoId: string) {
  const session = await getServerSession(authOptions); // Hier wird authOptions benötigt!

  if (!session || !session.user?.id) {
    return { error: "Nicht autorisiert" };
  }

  try {
    await connect();

    // ### WICHTIG: Wir löschen nur, wenn ID UND userId übereinstimmen
    const result = await Todo.findOneAndDelete({
      _id: todoId,
      userId: session.user.id,
    });

    if (!result) {
      return { error: "Aufgabe nicht gefunden oder keine Berechtigung." };
    }

    revalidatePath("/");
    return { success: true };
  } catch (e) {
    return { error: "Fehler beim Löschen." };
  }
}
/***************************
 * UPDATE tood
 * @param id
 * @param newTitle
 * @returns
 */
export async function updateTodo(id: string, newTitle: string) {
  // ###1. Session abrufen
  const session = await getServerSession(authOptions);

  // 2. Sicherheits-Check
  if (!session || !session.user?.id) {
    return { error: "Nicht autorisiert" };
  }

  try {
    await connect();

    // 3. Validierung des Titels
    if (!newTitle || newTitle.trim() === "") {
      return { error: "Der Titel darf nicht leer sein." };
    }

    // 4. Update nur ausführen, wenn die ID UND die userId übereinstimmen
    const updated = await Todo.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      { title: newTitle.trim() },
      { new: true }, // Gibt das aktualisierte Dokument zurück
    );

    if (!updated) {
      return { error: "Aufgabe nicht gefunden oder keine Berechtigung." };
    }

    // 5. Cache aktualisieren (Pfad "/" da dort deine App liegt)
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Update Fehler:", error);
    return { error: "Update fehlgeschlagen" };
  }
}

/**************************
 * 
 * Check Todo to completed or not completed
 * @param id 
 * @returns 
 * 
 */
export async function toggleTodo(id: string) {
  // 1. Session abrufen, um den aktuellen User zu identifizieren
  const session = await getServerSession(authOptions);

  // 2. Sicherheits-Check: Nur eingeloggte User dürfen togglen
  if (!session || !session.user?.id) {
    return { error: "Nicht autorisiert" };
  }

  try {
    await connect();

    // 3. Todo suchen UND gleichzeitig prüfen, ob es dem User gehört
    const todo = await Todo.findOne({ _id: id, userId: session.user.id });

    // 4. Falls kein Todo gefunden wurde oder die userId nicht matcht
    if (!todo) {
      return { error: "Aufgabe nicht gefunden oder keine Berechtigung." };
    }

    // 5. Status umkehren
    todo.completed = !todo.completed;

    // 6. Änderungen speichern
    await todo.save();

    // 7. Cache aktualisieren (Pfad "/" da dort deine App liegt)
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Fehler beim Umschalten des Todos:", error);
    return { error: "Fehler beim Aktualisieren des Status" };
  }
}
