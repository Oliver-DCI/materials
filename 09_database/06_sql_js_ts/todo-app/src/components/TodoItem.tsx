"use client";

import { toggleTodo, deleteTodo } from "@/actions/todo/actions";
import { Todo } from "@/lib/types";

type TodoItemProps = {
  todo: Todo;
};

export default function TodoItem({ todo }: TodoItemProps) {
  return (
    <li className="flex items-center justify-between p-4 mb-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={async () => await toggleTodo(todo.id)}
          className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        />
        <span
          className={`text-lg ${todo.done ? "line-through text-slate-400" : "text-slate-700"}`}
        >
          {todo.title}
        </span>
      </div>

      <button
        onClick={async () => await deleteTodo(todo.id)}
        className="px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
      >
        Löschen
      </button>
    </li>
  );
}
