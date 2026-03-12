"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/app/api/auth/[...nextauth]/route"; // Pfad prüfen
import { Todo } from "@/models";
import { connectDB } from "@/lib/db";

// 1. Hol dir die Session direkt auf dem Server
//const session = await auth(); // Beispiel für NextAuth v5

export async function getValidUserId() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    throw new Error("Nicht autorisiert");
  }

  return Number(userId);
}
//==================================================
/**
 * Erstellt ein neues Todo in der PostgreSQL-Datenbank.
 * @param formData - Die Daten aus dem HTML-Formular.
 */
//================================================
export async function createTodo(formData: FormData) {
  const session = await auth();
  const userId = await getValidUserId();

  try {
    await connectDB();

    // ### 1. & 2. & 3. Session und User-ID zentral abrufen & validieren
    // Deine Hilfsfunktion wirft bereits einen Error, wenn die Session fehlt.

    // ### 4. Rollen-Check (Direkt aus der Session)
    const role = (session?.user as any)?.role;
    if (role === "viewer") {
      return { error: "Viewer dürfen keine Aufgaben erstellen!" };
    }

    // ### 5. Daten aus FormData extrahieren
    const title = formData.get("title") as string;

    // Einfache Validierung vor dem DB-Zugriff
    if (!title || title.trim().length < 3) {
      return { error: "Der Titel muss mindestens 3 Zeichen lang sein." };
    }

    //console.log("Erstelle Todo für User-ID:", userId);

    // ### 6. In DB speichern
    const newTodo = await Todo.create({
      title: title.trim(),
      completed: false,
      user_id: userId, // userId ist durch getValidUserId bereits ein Number
    });

    console.log("Todo erfolgreich gespeichert, ID:", newTodo.id);

    // 7. Cache aktualisieren
    revalidatePath("/");

    return { success: true };
  } catch (error: any) {
    // ## 8. Spezifische Sequelize-Validierungsfehler abfangen
    if (error.name === "SequelizeValidationError") {
      return { error: error.errors[0].message };
    }

    console.error("Fehler beim Speichern des Todos:", error);
    return { error: "Ein unerwarteter Fehler ist aufgetreten." };
  }
}

//======================================================
/**
 * Wechselt den Erledigungsstatus (completed) eines Todos.
 * @param id - Die numerische ID des Todos (Primärschlüssel).
 * @param currentStatus - Der aktuelle Status aus der UI.
 * Schaltet den Erledigt-Status eines Todos um (Toggle).
 *
 */
//========================================================
export async function toggleTodo(
  id: number,
  currentStatus: boolean,
  userId: number,
) {
  try {
    // ## 1. Update-Befehl an die Datenbank senden
    // Wir invertieren den Status mit !currentStatus.
    // Die where-Klausel stellt sicher, dass nur das eigene Todo geändert wird.
    const [affectedRows] = await Todo.update(
      { completed: !currentStatus },
      { where: { id, user_id: userId } },
    );

    // ## 2. Überprüfen, ob die Datenbank-Operation erfolgreich war
    // Falls affectedRows 0 ist, existiert die ID nicht oder gehört einem anderen User.
    if (affectedRows === 0) {
      return { error: "Todo nicht gefunden oder keine Berechtigung" };
    }

    // ## 3. Next.js Cache für die aktuelle Seite löschen
    // Dadurch werden die Daten sofort neu vom Server geladen.
    revalidatePath("/");

    // ## 4. Erfolgsmeldung an das Frontend zurückgeben
    return { success: true };
  } catch (error) {
    // ## 5. Fehlerbehandlung bei Datenbank- oder Netzwerkproblemen
    console.error("Fehler beim Umschalten des Todos:", error);
    return { error: "Status konnte nicht aktualisiert werden" };
  }
}
//=================================================
/**
 * Aktualisiert den Text eines vorhandenen Todos.
 * * @param id - Die ID des Todos.
 * @param newTitle - Der neue Text.
 * @param userId - Die ID des rechtmäßigen Besitzers.
 */
//====================================================
export async function updateTodo(id: number, newTitle: string, userId: number) {
  try {
    // ## 1. Update-Befehl ausführen
    // Wir übergeben das Daten-Objekt { title } und das Filter-Objekt { where }.
    // Die where-Klausel prüft sowohl die Todo-ID als auch die User-ID (Sicherheit).
    const [affectedRows] = await Todo.update(
      { title: newTitle },
      { where: { id, user_id: userId } },
    );

    // ## 2. Prüfung der betroffenen Zeilen
    // Sequelize gibt ein Array zurück. Das erste Element [0] ist die Anzahl der geänderten Zeilen.
    // Wenn 0, existiert das Todo nicht oder der User hat keine Berechtigung.
    if (affectedRows === 0) {
      return { error: "Todo nicht gefunden oder keine Berechtigung" };
    }

    // ## 3. Cache der Benutzeroberfläche aktualisieren
    // Next.js sorgt dafür, dass die Liste auf dem Client neu geladen wird.
    revalidatePath("/");

    // ## 4. Erfolgsantwort für das Frontend
    // Gibt eine Bestätigung zurück, damit der Bearbeitungsmodus geschlossen werden kann.
    return { success: true };
  } catch (error: any) {
    // ## 5. Fehlerbehandlung
    // Fängt Datenbankfehler oder Validierungsfehler (z.B. Titel zu kurz) ab.
    console.error("Update fehlgeschlagen:", error);
    return { error: "Update fehlgeschlagen oder Validierung misslungen" };
  }
}
//==================================================
/**
 * Löscht ein spezifisches Todo aus der Datenbank anhand seiner ID.
 * @param id - Die ID der zu löschenden Zeile.
 * @param userId - Die ID des Besitzers zur Sicherheitsprüfung.
 */
//==========================================================
export async function deleteTodo(id: number, userId: number) {
  try {
    // ## 1. Den Datensatz in der Tabelle suchen und entfernen
    // Die where-Klausel stellt sicher, dass man nur eigene Todos löschen kann.
    // .destroy() gibt die Anzahl der tatsächlich gelöschten Zeilen zurück.
    const deletedCount = await Todo.destroy({
      where: {
        id: id,
        user_id: userId,
      },
    });

    // ## 2. Überprüfung, ob das Todo gelöscht wurde
    // Falls deletedCount 0 ist, wurde kein passender Eintrag für diese ID + User gefunden.
    if (deletedCount === 0) {
      return { error: "Aufgabe existiert nicht oder keine Berechtigung." };
    }

    // ## 3. Cache für die Benutzeroberfläche aktualisieren
    // Veranlasst Next.js, die Seite neu zu validieren, damit das Todo verschwindet.
    revalidatePath("/");

    // ## 4. Erfolgsmeldung zurückgeben
    return { success: true };
  } catch (error) {
    // ## 5. Fehlerbehandlung bei Datenbankproblemen
    console.error("Fehler beim Löschen des Todos:", error);
    return { error: "Löschen fehlgeschlagen." };
  }
}
