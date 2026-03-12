"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { updateTodo, toggleTodo } from "@/actions/todoActions";
import { Todo } from "@/types/todo";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import DeleteButton from "./ui/DeleteButton";
import { log } from "console";

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isPending, startTransition] = useTransition();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const handleToggle = () => {
    if (!todo.user_id) return; // Sicherheitsschranke
    startTransition(async () => {
      await toggleTodo(todo.id, todo.completd, todo.user_id!);
    });
  };

  const handleUpdate = async () => {
    if (title.trim() === "" || title === todo.title) {
      setTitle(todo.title);
      setIsEditing(false);

      return;
    }
    startTransition(async () => {
      await updateTodo(todo.id, title, todo.user_id!);
      setIsEditing(false);
    });
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
        isPending ? "opacity-50 grayscale" : "opacity-100"
      } bg-white/5 border-slate-800 hover:border-slate-700 shadow-sm`}
    >
      {/* Status Icon mit Ladeindikator */}
      <button onClick={handleToggle} disabled={isPending} className="shrink-0">
        {isPending ? (
          <Loader2 className="w-6 h-6 animate-spin text-slate-500" />
        ) : todo.completd ? (
          <CheckCircle2 className="text-emerald-500 w-6 h-6" />
        ) : (
          <Circle className="text-slate-600 w-6 h-6 hover:text-cyan-500" />
        )}
      </button>

      <div className="flex-1 min-w-0" onDoubleClick={() => setIsEditing(true)}>
        {isEditing ? (
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={(e) => e.key === "Enter" && handleUpdate()}
            className="bg-slate-800 border border-cyan-500 rounded px-2 py-1 text-sm text-white w-full outline-none"
          />
        ) : (
          <span
            className={`text-sm truncate block ${todo.completd ? "line-through text-slate-500" : "text-slate-800"}`}
          >
            {todo.title}
          </span>
        )}
      </div>

      {!isEditing && todo.user_id !== undefined && (
        <div className="transition-opacity">
          <DeleteButton id={todo.id} userId={todo.user_id} />
        </div>
      )}
    </motion.li>
  );
}
