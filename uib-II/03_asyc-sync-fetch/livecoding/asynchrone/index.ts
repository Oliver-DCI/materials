console.log("Hello via Bun!");
/* 
      <ul id="todo-list" class="">
        <li> title </>
        <li> ... </>

      </ul>

      {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },

*/

// ## 1. wir typisieren unser Todo-Objekt
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
// ## 2. wir speichern die URL-Todo in einer Variable
const API_URL = "https://jsonplaceholder.typicode.com/todos";

// ## 3. Wir erstellen unser listItem für die Todos
const parentUl = document.getElementById(
  "todo-list"
) as HTMLUListElement | null; // ul
const listItem = document.createElement("li") as HTMLLIElement | null; // li

const data: Todo[] = [];
//===========================================
// ## 4. rendernList Funktion implementieren
function renderList(data: Todo[]): void {
  // aus Zeile 32
  if (listItem) {
    data.forEach((todo: Todo) => {
      listItem.innerHTML = `
        <span class ="text-2xl"> ID:</span><span class ="text-xl">${todo.id}</span> <br>
        <span class ="text-2xl"> Title:</span>  <span class ="text-xl">${todo.title}</span> <br>
        <span class ="text-2xl"> Completed:</span> <span class ="text-xl">${todo.completed}</span> <br>

        `;
    });
  }
}

// ### Fetch
