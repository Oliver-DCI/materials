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
//## GET/: ID Read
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
//## POST/: CREATE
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

app.listen(port, () =>
  console.log(`Im running in port http://localhost: ${port}`)
);

/* 
app.get("/todos", (req: Request, res: Response)=>{

})
*/
