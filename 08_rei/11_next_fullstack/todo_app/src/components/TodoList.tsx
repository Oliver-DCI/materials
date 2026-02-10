"use server";
import { Todo, TodoLean } from "@/models/Todo";
import { connect } from "@/lib/mongodb";
import TodoItem from "./TodoItem";
import { SerializedTodo } from "@/types/todo";

export default async function TodoList() {
  await connect();
  // 1. Daten laden mit lean()
  const rawTodos = await Todo.find().sort({ createdAt: -1 }).lean<TodoLean[]>();

  const todos: SerializedTodo[] = rawTodos.map((todo) => ({
    ...todo,
    _id: todo._id.toString(),
    createdAt: todo.createdAt?.toISOString(),
    updatedAt: todo.updatedAt?.toISOString(),
  }));
  return (
    <main className="max-w-md mx-auto mt-10 p-6 bg-amber-100 rounded-md shadow-xl">
      <h1 className="text-xl font-semibold text-slate-900 mb-6 text-center">
        Meine Todos
      </h1>
      <div className="space-y-3 mt-6">
        {todos.length > 0 ? (
          todos.map((todo) => <TodoItem key={todo._id} todo={todo} />)
        ) : (
          <div className="text-center py-8 border border-dashed border-slate-800 rounded-xl">
            <p className="text-slate-500 text-sm">Keine Aufgaben gefunden.</p>
          </div>
        )}
      </div>
    </main>
  );
}
