"use server";
import TodoItem from "./TodoItem";
import { Todo } from "@/types/todo";

type TodoListProps = {
  todos: Todo[];
};

export default async function TodoList({ todos }: TodoListProps) {
  return (
    <main className="max-w-md mx-auto mt-10 p-6 bg-amber-100 rounded-md shadow-xl">
      <h1 className="text-xl font-semibold text-slate-900 mb-6 text-center">
        Meine Todos
      </h1>
      <div className="space-y-3 mt-6">
        {todos.length > 0 ? (
          todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        ) : (
          <div className="text-center py-8 border border-dashed border-slate-800 rounded-xl">
            <p className="text-slate-500 text-sm">Keine Aufgaben gefunden.</p>
          </div>
        )}
      </div>
    </main>
  );
}
