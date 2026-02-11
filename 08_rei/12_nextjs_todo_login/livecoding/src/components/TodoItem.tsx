"use client";

import { useState, useRef, useEffect } from "react";
import { updateTodo, toggleTodo } from "@/actions/todoActions"; // toggleTodo importieren
import DeleteButton from "./ui/DeleteButton";
import { SerializedTodo } from "@/types/todo";
import { CheckCircle2, Circle } from "lucide-react"; // Icons für den Status

export default function TodoItem({ todo }: { todo: SerializedTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  // ## Fokus auf das Input-Feld setzen, sobald Doppelklick erfolgt
  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  // ## Funktion zum Ändern des Erledigt-Status
  const handleToggle = async () => {
    try {
      await toggleTodo(todo._id);
    } catch (error) {
      console.error("Fehler beim Umschalten:", error);
    }
  };

  // ### Funktion zum Speichern des Titels nach Bearbeitung
  const handleUpdate = async () => {
    if (title.trim() === "") {
      setTitle(todo.title); // Reset auf alten Wert, falls leer
      setIsEditing(false);
      return;
    }

    if (title !== todo.title) {
      await updateTodo(todo._id, title);
    }
    setIsEditing(false);
  };

  return (
    <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 p-4 rounded-xl hover:border-slate-700 transition-all group">
      {/* ### 1. Toggle Button (Status erledigt/offen) */}
      {!isEditing && (
        <button
          onClick={handleToggle}
          className="transition-transform active:scale-90 shrink-0"
        >
          {todo.completed ? (
            <CheckCircle2 className="text-cyan-500 w-6 h-6" />
          ) : (
            <Circle className="text-slate-600 w-6 h-6 hover:text-slate-400" />
          )}
        </button>
      )}

      {/* ### 2. Text-Bereich oder Input-Feld */}
      <div
        className="flex-1 cursor-pointer min-w-0"
        onDoubleClick={() => setIsEditing(true)}
      >
        {isEditing ? (
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={(e) => e.key === "Enter" && handleUpdate()}
            className="bg-slate-800 border border-cyan-500 rounded px-2 py-1 text-sm text-white outline-none w-full shadow-[0_0_10px_rgba(6,182,212,0.2)]"
          />
        ) : (
          <span
            className={`text-sm block truncate ${
              todo.completed ? "line-through text-slate-500" : "text-slate-200"
            }`}
          >
            {todo.title}
          </span>
        )}
      </div>

      {/* ### 3. Löschen Button (nur sichtbar, wenn nicht im Edit-Modus) */}
      {!isEditing && (
        <div className="transition-opacity">
          <DeleteButton id={todo._id} />
        </div>
      )}
    </div>
  );
}
