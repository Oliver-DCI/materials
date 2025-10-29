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
      throw new Error("Die Daten konnten nicht geladen werden");
    }
    const data = await response.json();
    //console.log(data.todos[0]);

    // ## Data ist ein Objekt, deswegen müssen wir ins Objekt gehen
    // ## Damit wir die Todos ansprechen können.
    return data.todos;
  } catch (error) {
    console.error("Fehler beim Hochladen", error);
    return [];
  }
}
// ## Neues Todo erstellen
// ## wir simulieren hier die Post-Methode
// localhost:4000/todos/todo
async function createTodo(title: string): Promise<void> {
  try {
    // ## Todo wird gefetcht
    const response = await fetch("/api/todos/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });
    // wir müssen prüfen, ob das Todo angekommen
    if (!response.ok) {
      throw new Error("Das Todo konnte nicht erstellt werden");
    }
    //## Dann, wir müssen das Todo erstellen
    const newTodo = (await response.json()) as Todo;
    console.log("newTodo", newTodo);

    //## speichern und schicken
    renderTodo(newTodo);
    todoInput.value = "";
  } catch (error) {
    console.error("Fehler beim Todo erstellen", error);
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

// ## GET-Methode in Frontend
async function renderLoadTodos(): Promise<void> {
  todoList.innerHTML = "";
  const todos = await fetchTodos();

  todos.forEach(renderTodo);
}

//### wir müssen hier mithilfe des Formulars bzw. des Inputs zu unsere Todos hinzufügen
todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const newTodoTitle = todoInput.value.trim();
  if (newTodoTitle) {
    console.log(newTodoTitle);

    createTodo(newTodoTitle);
  }
});

renderLoadTodos();
