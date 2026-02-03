import TodoCard from "@/components/TodoCard";
import { getTodosData } from "@/lib/api/todos";

export default async function TodoPage() {
  const todos = await getTodosData();
  //console.log("todos#####", todos);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <header className="mb-10">
        <h1 className="text-4xl font-bold text-slate-200 mb-2">
          Community Todos
        </h1>
        <p className="text-slate-400">
          Direkt vom Server gerendert via JSONPlaceholder
        </p>
        <div className="flex gap-4 mt-2">
          <p className="text-slate-500 text-sm">Status: Online</p>
          <p className="text-emerald-600 text-sm font-bold">
            {todos.filter((t) => t.completed).length} Erledigt
          </p>
        </div>
      </header>

      {/* Grid-Layout für die Aufgaben */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {todos.slice(0, 18).map((todo) => (
          <TodoCard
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
