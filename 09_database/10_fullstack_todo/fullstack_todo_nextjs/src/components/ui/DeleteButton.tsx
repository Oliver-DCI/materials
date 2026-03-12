"use client"; // Wichtig für Interaktion!

import { Trash2 } from "lucide-react";
import { deleteTodo } from "@/actions/todoActions";

// ## 1. Interface für die Props definieren
// Wir brauchen die ID des Todos UND die ID des Users
interface DeleteButtonProps {
  id: number | string;
  userId: number; // ## Hinzugefügt: Die User-ID muss übergeben werden
}

export default function DeleteButton({ id, userId }: DeleteButtonProps) {
  const handleClick = async () => {
    const confirmed = window.confirm(
      "Möchtest du dieses Todo wirklich löschen?",
    );
    if (confirmed) {
      try {
        // ## 3. Server Action aufrufen
        // Wir übergeben jetzt beide IDs an die deleteTodo Funktion
        const result = await deleteTodo(Number(id), userId);

        // ## 4. Fehlerbehandlung vom Server
        if (result?.error) {
          alert(result.error);
        }
      } catch (error) {
        console.error("Fehler beim Löschen:", error);
        alert("Ein unerwarteter Fehler ist aufgetreten.");
      }
    }
  };
  return (
    <button
      onClick={handleClick}
      type="button"
      className="text-red-500 hover:text-amber-400 transition-colors p-2 rounded-lg hover:bg-red-500/10"
    >
      <Trash2 size={18} />
    </button>
  );
}
