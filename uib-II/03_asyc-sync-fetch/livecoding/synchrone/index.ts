const API_URL2 = "https://jsonplaceholder.typicode.com/photos?_limit=5";
/* 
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
🦊
✅
*/

// ## 1. wir typisieren unser Todo-Objekt ✅
interface Todo {
  userId?: number;
  id?: number;
  title?: string;
  completed?: boolean;
}
// ## 2. wir speichern die URL-Todo in einer Variable ✅
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

// ## 3. Wir erstellen unser listItem für die Todos
const parentUl = document.getElementById(
  "todo-list"
) as HTMLUListElement | null; // ul
const listItem = document.createElement("li") as HTMLLIElement; // li✅

// ## Funktion setzen
async function getTodos(): Promise<Todo[] | null> {
  if (listItem) {
    listItem.textContent = " Daten werden geladen .....";
  }
  try {
    // ## Wir fetschen unsere URL und speichern wir in der Variable res |response
    const res: Response = await fetch(API_URL);

    // ## falls es Fehler eintriit, beendet die Funktion und gibt es einen Fehler zurück
    if (!res.ok) {
      throw new Error("Daten sind nicht angekommen");
    }
    // ## wir konvertieren unser Rohr-Daten in JSON-Format
    const dataTodo: Todo[] = await res.json();
    //console.log(data);

    // ================================
    // ## Hier lassen wir unsere listItems rendern
    if (listItem) {
      dataTodo.forEach((todo: Todo) => {
        listItem.innerHTML += `<br>
        <span class ="text-xl text-green-500"> ID:</span><span class ="text-xl">${todo.id}</span> <br>
        <span class ="text-xl text-green-500"> Title:</span>  <span class ="text-xl">${todo.title}</span> <br>
        <span class ="text-xl text-green-500"> Completed:</span> <span class ="text-xl">${todo.completed}</span> <br>
        `;
      });
      parentUl?.append(listItem);
    }
    // ## Return
    return dataTodo;
  } catch (error) {
    console.error(error);
    return null;
  }
} // getTodos

getTodos();
