import TodoCard from "@/components/TodoCard";
import { getTodosData } from "@/lib/api/todos";

export default async function TodoPage() {
  const todos = await getTodosData();
  //console.log("todos#####", todos);

  return (
    <div className="min-h-screen bg-gray-100 ">
      <div>
        <p className="text-2xl text-center font-bold p-4">
          Todos total: {todos.length}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {todos.slice(0, 20).map((todo) => (
            /*<article key={todo.id} className="p-2 ">
              <h2>{todo.title}</h2>
            </article>*/
            <TodoCard
              key={todo.id}
              id={todo.id}
              title={todo.title}
              completed={todo.completed}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
