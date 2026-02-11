"use server";
import { Todo, TodoLean } from "@/models/Todo";
import { connect } from "@/lib/mongodb";
import TodoItem from "./TodoItem";
import { SerializedTodo } from "@/types/todo";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function TodoList() {
  await connect();

  // ### Beispiel für deine TodoList Komponente oder Server Action
  const session = await getServerSession(authOptions);

  if (!session) {
    // ### Finde nur Todos, die dem aktuell eingeloggten User gehören
    //const todos = await Todo.find({ userId: session.user.id });
    return "Du bist nicht berechtigt";
  }
  //const todos = await Todo.find({ userId: session.user.id });

  // ### 1. Row-Daten laden mit lean() und auch sortieren
  //const todosUser = await Todo.find({ userId: session.user.id });

  //const rawTodos = await Todo.find().sort({ createdAt: -1 }).lean<TodoLean[]>();
  const rawTodos = await Todo.find({ userId: session.user.id })
    .sort({ createdAt: -1 })
    .lean<TodoLean[]>();

  // ### Daten konvertiren/bereiten zur Bearbeitung
  const newTodos: SerializedTodo[] = rawTodos.map((todo) => ({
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
        {newTodos.length > 0 ? (
          newTodos.map((todo) => <TodoItem key={todo._id} todo={todo} />)
        ) : (
          <div className="text-center py-8 border border-dashed border-slate-800 rounded-xl">
            <p className="text-slate-500 text-sm">Keine Aufgaben gefunden.</p>
          </div>
        )}
      </div>
    </main>
  );
}
