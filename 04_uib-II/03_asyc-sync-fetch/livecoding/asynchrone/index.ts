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
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

// ## 3. Wir erstellen unser listItem für die Todos
const parentUl = document.getElementById(
  "todo-list"
) as HTMLUListElement | null; // ul
const listItem = document.createElement("li") as HTMLLIElement; // li

// zwischen Test
/* const data: Todo[] = [
  {
    userId: 1,
    id: 1,
    title: "delectus aut autem",
    completed: false,
  },
]; */
//===========================================
// ## 4. rendernList Funktion implementieren
function renderList(data: Todo[]): void {
  // aus Zeile 32
  if (listItem) {
    data.forEach((todo: Todo) => {
      listItem.innerHTML += `<br>
        <span class ="text-xl text-green-500"> ID:</span><span class ="text-xl">${todo.id}</span> <br>
        <span class ="text-xl text-green-500"> Title:</span>  <span class ="text-xl">${todo.title}</span> <br>
        <span class ="text-xl text-green-500"> Completed:</span> <span class ="text-xl">${todo.completed}</span> <br>
        `;
    });
  }
  parentUl?.append(listItem);
}
//renderList(data);

// ###  Todos Fetchen aus der URL
function fetchTodo(): Promise<Todo[] | null> {
  if (parentUl) {
    console.log(" daten werden geladen .......");
  }
  // ## Logik für Fetch implmentieren:=> fetch(url)
  return (
    fetch(API_URL)
      .then((res: Response) => {
        console.log("Daten sind angekommen");
        if (!res.ok) {
          // ## gibt uns den Fehler zurück und den HTML-Code
          throw new Error("Ein Fehler ist eingetreten");
        }
        // ## Unsere Daten müssen wir zum Typ Josn konvertieren
        return res.json();
      })
      // ## Wir haben die Daten bereist gefetcht, nun jetz müssen wir
      // '' an unsere Funktion renderlist übergeben.
      .then((data: Todo[]) => {
        // renderFunktion wird aufgerufen
        renderList(data);
        // ## daten werden zurückgeben
        return data;
      })
      .catch((error: Error) => {
        // ## besser mit console.error()
        console.error("Ein Fehler ist eingetreten", error);
        return null;
      })
  );
}

fetchTodo();
