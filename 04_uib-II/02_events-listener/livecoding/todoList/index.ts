console.log("Hello via Bun!");
/* 
<ul id="todo-list">
        <li class="todo-item">
          <span>running 🏃‍➡️</span>
        </li>
        <li class="todo-item"><span>meet friends 👭🏽</span></li>
        <!-- list.... -->
      </ul>
  id="text-input"    
  id="add-btn" 
*/

// ## 1. Elementen, die wir brauchen, müssen wir ansprechen.
const todoList = document.getElementById(
  "todo-list"
) as HTMLUListElement | null;
const form = document.querySelector("form") as HTMLFormElement | null;
const inputFeld = document.getElementById(
  "text-input"
) as HTMLInputElement | null;

// ================== logik ============
// ## Funktion
function addTodo(e: Event): void {
  // ### damit verhindrn wir , dass dies sich wiederlädt
  e.preventDefault();

  // ## Wir möchten unser Inputfeld ablesen.
  const todoInput = inputFeld?.value.trim() ?? "";
  //console.log(todoInput);
  if (todoInput === "") {
    alert("Füge dein Todo bitte");
    return;
  }
  // ## Jetzt müssen wir unsere li erstellen
  const listItem = document.createElement("li");
  const listSpan = document.createElement("span");
  listSpan.textContent = todoInput;

  // ## Elementen anhängen
  listItem.append(listSpan);
  todoList?.append(listItem);

  inputFeld!.value = "";
}

// ##
form?.addEventListener("submit", addTodo);
