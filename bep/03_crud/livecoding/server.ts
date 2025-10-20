//console.log("hallo");
import express from "express";
import type { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import { loadTodo, saveTodo, type Todo } from "./fs/read-write.ts";

let todos: Todo[] = loadTodo();

const app = express();
const port: number = 4000;

//## ********************
//## GET/ Read
//## Alle Daten abrufen
//## ******************

app.get("/todos", (req: Request, res: Response) => {
  return res.status(200).json(todos);
});

app.listen(port, () =>
  console.log(`Im running in port http://localhost: ${port}`)
);

/* 
app.get("/todos", (req: Request, res: Response)=>{

})
*/
