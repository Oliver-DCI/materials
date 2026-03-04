//import { sql } from "@/db/client";
import { createTodo } from "@/actions/todo/actions";
import TodoList from "@/components/TodoList";
//import { getTodos } from "@/lib/todo/repository";
import { Todo } from "@/lib/types";

export default async function Home() {
  let todos: Todo[] = [{ id: 1, title: "hallo", done: false }];
  //cosnt todos = getTodos....
  //const todos = await getTodos();

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Meine Aufgaben</h1>
          <p className="text-slate-500">Fullstack Next.js + Postgres + Bun</p>
        </header>

        {/* Eingabebereich 
        ########
        */}

        <form action={createTodo} className="flex gap-2 mb-8">
          <input
            name="title"
            type="text"
            placeholder="Neue Aufgabe hinzufügen..."
            required
            className="flex-1 px-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
          <button
            /* ######### */
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
          >
            Hinzufügen
          </button>
        </form>

        <TodoList todos={todos} />

        <footer className="mt-8 text-center text-xs text-slate-400 uppercase tracking-widest">
          {todos.length} {todos.length === 1 ? "Aufgabe" : "Aufgaben"} insgesamt
        </footer>
      </div>
    </div>
  );
}
