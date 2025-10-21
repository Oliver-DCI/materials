//console.log("hallo");
import express from "express";
import type { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import { loadTodo, saveTodo, type Todo } from "./fs/read-write.ts";

let todos: Todo[] = loadTodo();

const app = express();
const port: number = 4000;

// ## Das ist wichtig für die Post-Methode
app.use(express.json());

//## ********************
//## GET/ Read
//## Alle Daten abrufen
//## ******************

app.get("/todos", (req: Request, res: Response) => {
  return res.status(200).json(todos);
});

//## ********************
//## GET/: ID Read✅
//## Ein Objekt abrufen
//## ******************

app.get("/todos/:id", (req: Request, res: Response) => {
  //## 1. Params aus der URL
  const todoId = req.params.id;

  // ### 2. 400 BAd Request
  if (!todoId) {
    return res.status(400).json({ message: "Ungültige-Format" });
  }

  // ### 3. wir suchen in unserer DB nach dem Todo mit der todo:
  const todo: Todo | undefined = todos.find((item) => item.id === todoId);
  if (!todo) {
    return res
      .status(404)
      .json({ message: `Das Todo mit der Id: ${todoId} wurde nicht gefunden` });
  }

  return res.status(200).json({ message: "Successfully", todo });
});

//## ********************
//## POST/: Create ✅
//## Ein neues Objekt erstellen
//## ******************
app.post("/todos", (req: Request, res: Response) => {
  // ## 1. Wir hollen uns die Daten aus dem req.body, um ein neues Objekt zu erstellen.
  const { title, description } = req.body;
  //const title = req.body.title

  // ## 2. Eingabe aus dem req.body  validieren
  if (!title || !description) {
    return res
      .status(400)
      .json({ message: "Title und Description sind erforderlich" });
  }

  // ## 3. wir erstellen unser neues Objekt
  const newTodo: Todo = {
    title: title,
    description: description,
    id: uuidv4(),
  };

  // ## 4. Das neues Objekt pushgn wir in das Array Todo, und dann speichern
  todos.push(newTodo);

  saveTodo(todos);

  return res
    .status(201)
    .json({ message: "Ein neues Objekt wurde erstellt", newTodo });
});

/*## *****************************************
 ## PUT/: UPDATE ✅
 ## PUT/:id
 ## Ein vorhandes Objekt wird  aktualisiert
 ## ******************************************/
app.put("/todos/:id", (req: Request, res: Response) => {
  // ## Id aus URL holen
  //const {id} = req.params
  const todoId = req.params.id;
  const { title, description } = req.body;

  if (!todoId) {
    return res.status(404).json({ message: "Diese Id ist uns nicht bekannt" });
  }

  // ## Daten vom dem Body validieren
  if (!title || !description) {
    return res
      .status(400)
      .json({ message: " Title und Description sind erforderlich" });
  }

  const todoIndex = todos.findIndex((item) => item.id === todoId); // bei OK, [1], ansonst -1

  if (todoIndex === -1) {
    return res
      .status(404)
      .json({ message: `Das Todo mit der ID ${todoId} wurde nicht gefunden` });
  }

  //. ## Jetzt können wir unser Objekt update(aktualisieren), also wieder aus dem Body einlesen
  const updateTodo: Todo = {
    title,
    description,
    id: todoId,
  };
  todos[todoIndex] = updateTodo;

  // ## update und speichern
  saveTodo(todos);
  // ## Rückgabe nicht vergessen !!
  return res
    .status(201)
    .json({ message: "Das Objekt wurde aktualisiert", updateTodo });
});

//## **********************************************
//## DELETE/: Delete
// ## DELETE/:id
//## Ein vorhandes Objekt wird  aus der Datenbank gelöscht
//## ***********************************************
app.delete("/todos/:id", (req: Request, res: Response) => {
  // ## 1. Wir müssen uns die Id des Todos aus dem URL holen
  const { id } = req.params;

  // ## 2. Id prüfen
  if (!id) {
    return res
      .status(404)
      .json({ message: `Das Todo mit der ID ${id} ist uns nicht bekannt` });
  }

  // ## 3. Länge des Arrays Speichern
  const lengthOfArray = todos.length;

  // ## 4. Wir können das Array filtern, in dme wir uns alle Objekte, bis auf die
  // ### 6, 5
  todos = todos.filter((item) => item.id !== id);

  // ## 5. Vergleichen wir das Array(Ob es Änderungen gab)

  if (todos.length === lengthOfArray) {
    return res.status(404).json({ message: `Das Todo wurde nicht gefunden` });
  }
  // ## die wir löschen möchten, zurückgeben lassen
  saveTodo(todos);
  // ## 6. Speichern und Rückgabe nicht vergessen
  return res.status(200).send();
  //return res.status(200).json({message: "ein Objekt wurde gelöscht"});
});

// ### Server starten
app.listen(port, () =>
  console.log(`Im running in port http://localhost: ${port}`)
);
