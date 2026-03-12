"use client";

import { createTodo } from "@/actions/todoActions";
import { PlusCircle } from "lucide-react";
import { useRef } from "react";

export default function TodoForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <main className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-2xl border border-slate-800 shadow-xl ">
      <h1 className="text-xl font-semibold text-slate-900 mb-6 text-center">
        Meine Todos
      </h1>

      <form
        ref={formRef}
        action={async (formData: FormData) => {
          await createTodo(formData);
          formRef.current?.reset(); // Leert das Feld nach dem Hinzufügen
        }}
        className="flex flex-col gap-3 mb-8"
      >
        <input
          name="title"
          placeholder="Was steht an?"
          className="w-full bg-slate-100 border border-slate-700 rounded-xl p-3 text-slate-600 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
          required
        />
        <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-red-700 text-white font-medium py-3 rounded-xl transition-all active:scale-[0.98]">
          <PlusCircle size={18} />
          Hinzufügen
        </button>
      </form>
    </main>
  );
}
/* import { createTodo } from "@/actions/todoActions";
import { PlusCircle } from "lucide-react";
export default function TodoForm() {

  return (
    <main className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-2xl border border-slate-800 shadow-xl ">
      <h1 className="text-xl font-semibold text-slate-900 mb-6 text-center">
        Meine Todos
      </h1>

      <form action={createTodo} className="flex flex-col gap-3 mb-8">
        <input
          name="title"
          placeholder="Was steht an?"
          className="w-full bg-slate-100 border border-slate-700 rounded-xl p-3 text-slate-600 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
          required
        />
        <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-red-700 text-white font-medium py-3 rounded-xl transition-all active:scale-[0.98]">
          <PlusCircle size={18} />
          Hinzufügen
        </button>
      </form>
    </main>
  );
}
 */
