// app/todos/page.tsx
import { getTodos } from "../../lib /api/todos";
import TodoList from "@/components/TodoList";
import { Todo } from "@/lib /types/todo";

export default async function TodoPage() {
  const todos: Todo[] = await getTodos();

  console.log(todos);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          System <span className="text-emerald-600">Tasks</span>
        </h1>
        <div className="flex gap-4 mt-2">
          <p className="text-slate-500 text-sm">Status: Online</p>
          <p className="text-emerald-600 text-sm font-bold">
            • {todos.filter((t) => t.completed).length} Erledigt
          </p>
        </div>
      </header>

      {/* Grid-Layout für die Aufgaben */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {todos.slice(0, 18).map((todo) => (
          <TodoList
            key={todo.id}
            id={todo.id}
            title={todo.title}
            completed={todo.completed}
          />
        ))}
      </div>
    </div>
  );
}
