import React, { useEffect, useState } from "react";

type Todo = {
  title: string;
  completed: boolean;
  id: string;
};
const todoUrl = "https://jsonplaceholder.typicode.com/todos?_limit=10";
const initialTodos: Todo[] = [
  { id: "123", title: "working", completed: false },
  { id: "124", title: "cooking", completed: true },
];

const App = () => {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  // useEffect(()=>{}, []) Minimale Definition
  useEffect(() => {
    const loadTodos = async () => {
      const res = await fetch(todoUrl);

      if (!res.ok) {
        throw new Error("Daten konnten nicht geladen werden");
      }

      const data = await res.json();

      const mappedTodos: Todo[] = data.map((t: any) => {
        return {
          id: t.id,
          title: t.title,
          completed: t.completed,
        };
      });
      setTodos(mappedTodos);
    };

    loadTodos();
  }, []);

  return (
    <div className="min-h-screen max-auto bg-gray-100 flex items-flex justify-center">
      <div className="w-full max-w-sm bg-white shadow-md rounded-xl p-6">
        <h2 className="text-3xl font-bold text-center">Todo</h2>
        <ul className="space-y-3">
          {todos.map((item) => (
            <li key={item.id} className="bg-gray-300 p-4">
              <span
                className={`text-gray-600 ${
                  item.completed
                    ? "line-through text-gray-500 italic"
                    : "font-medium"
                }`}
              >
                {item.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
