"use client"; // Wichtig für Interaktion!

import { Trash2 } from "lucide-react";
import { deleteTodo } from "@/actions/todoActions";

export default function DeleteButton({ id }: { id: number | string }) {
  const handleClick = async () => {
    const confirmed = window.confirm(
      "Möchtest du dieses Todo wirklich löschen?",
    );
    if (confirmed) {
      await deleteTodo(Number(id));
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
