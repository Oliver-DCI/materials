import { useEffect, useState } from "react";
import { api } from "../services/api";

type TodoItem = {
  id: number;
  completed: boolean;
  title: string;
};
const Todo = () => {
  //const {user,} = useAuth()
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        // http://localhost/api/todos/me
        const res = await api.get("/todos/me");
        setTodos(res.data);
      } catch (error) {
        console.error("Fehler beim Fetchem von Todos", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  return (
    // min-h-screen füllt die Höhe, items-center & justify-center zentrieren den Inhalt perfekt
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      {/* Die Card-Box */}
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
          My Todos
        </h3>
        {/*  INput todos */}
        {/* todos  */}
        {/*  completed, bearbeiten die Todos */}
        <ul className="space-y-3">
          {todos.map((t) => (
            <li key={t.id}>{t.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
