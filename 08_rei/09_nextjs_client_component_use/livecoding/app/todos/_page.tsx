import { getTodos } from "@/lib/api/todos";
import { Todo } from "@/lib/types/todo";

export default async function PostPage() {
  const todos: Todo[] = await getTodos();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-slate-100 mb-2">
          Community Todos
        </h1>
        <p className="text-slate-400">
          Direkt vom Server gerendert via JSONPlaceholder
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {todos.map((todo) => (
          <article
            key={todo.id}
            className={`flex justify-between items-center p-4 rounded-xl border transition-all ${
              todo.completed
                ? "bg-green-50/50 border-green-200 opacity-75" // Styles für erledigt
                : "bg-white border-slate-200 shadow-sm" // Styles für offen
            }`}
          >
            {todo.title}

            {/* Ein kleines Badge oder Icon für den Status */}
            {todo.completed ? (
              <span className="text-green-600 text-xs font-bold px-2 py-1 bg-green-100 rounded-full">
                Fertig
              </span>
            ) : (
              <span className="text-amber-600 text-xs font-bold px-2 py-1 bg-amber-100 rounded-full">
                Offen
              </span>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
