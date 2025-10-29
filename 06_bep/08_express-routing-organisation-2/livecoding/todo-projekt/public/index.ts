interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const todoList = document.getElementById("todo-list") as HTMLUListElement;
const todoForm = document.getElementById("todo-form") as HTMLFormElement;
const todoInput = document.getElementById("todo-input") as HTMLInputElement;

// ## wir möchten unser Todos fetchen
async function fetchTodos(): Promise<Todo[]> {
  try {
    const response = await fetch("/api/todos");

    // ## Prüf, ob die Daten angekommen sind
    if (!response.ok) {
      throw new Error("Di Daten konnten nicht geladen werden");
    }
    const data = await response.json();
    console.log(data);

    return data;
  } catch (error) {
    console.error("Fehler beim Hochladen", error);
    return [];
  }
}
// ## Erstellt das HTML-Element für ein einzelnes Todo.
function renderTodo(todo: Todo): void {
  const li = document.createElement("li");
  li.className = `flex items-center justify-between p-3 rounded-lg border ${
    todo.completed
      ? "bg-green-100 border-green-300"
      : "bg-gray-50 border-gray-200"
  }`;

  // ## Todo Title hinzufügen
  const titleSpan = document.createElement("span");
  titleSpan.textContent = todo.title;
  titleSpan.className = `flex-grow ${
    todo.completed ? "line-through text-gray-500" : "text-gray-700"
  }`;

  // ## titleSpan zur List hinzufügen
  li.appendChild(titleSpan);
  todoList.appendChild(li);
}

/* const renderLoadTodos = async (): Promise<void> => {
  const todos = await fetchTodos();
  todos.forEach(renderTodo);
}; */
async function renderLoadTodos(): Promise<void> {
  todoList.innerHTML = "";
  const todos = await fetchTodos();
  todos.forEach(renderTodo);
}
renderLoadTodos();
