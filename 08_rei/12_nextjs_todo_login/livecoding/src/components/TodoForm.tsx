"use client";
import { useActionState } from "react";
import { createTodo } from "@/actions/todoActions";
import { PlusCircle } from "lucide-react";

export default function TodoForm() {
  // ### null ist der initiale Zustand (initialState)
  const [state, formAction, isPending] = useActionState(createTodo, null);
  return (
    <main className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-2xl border border-slate-800 shadow-xl">
      <h1 className="text-xl font-semibold text-slate-900 mb-6 text-center">
        Meine Todos
      </h1>

      <form action={formAction} className="flex flex-col gap-3 mb-8">
        <input
          name="title"
          placeholder="Was steht an heute?"
          className="w-full bg-slate-100 border border-slate-700 rounded-xl p-3 text-slate-600 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
          required
        />
        <button
          disabled={isPending}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-red-700 text-white font-medium py-3 rounded-xl transition-all active:scale-[0.98]"
        >
          <PlusCircle size={18} />
          {isPending ? "Wird gespeichert..." : "Hinzufügen"}
        </button>
      </form>
      {/* Feedback für den User */}
      {state?.error && (
        <p className="text-red-500 text-sm mt-2 bg-red-50 p-2 rounded border border-red-200">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="text-green-500 text-sm mt-2 bg-green-50 p-2 rounded border border-green-200">
          Aufgabe erfolgreich hinzugefügt!
        </p>
      )}
    </main>
  );
}
