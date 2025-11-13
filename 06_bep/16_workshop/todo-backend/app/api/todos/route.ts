import { NextResponse } from "next/server";
import dbTodos from "../../db/todos.json";
import { randomUUID } from "crypto";

interface ITodo {
  id: string;
  title: string;
  completed: boolean;
}

// ###############
// ##
// ## GET/logik für alle Todos
// ##
// ###########################

export async function GET() {
  try {
    const todos: ITodo[] = await dbTodos;
    return NextResponse.json(todos, { status: 200 });
  } catch (err) {
    console.error("Error in der Endpoint GET/", err);
    return NextResponse.json({ error: "Server error/ GET" }, { status: 500 });
  }
}

// #######################################
// ##
// ## POST/logik, um ein neues Todo zu erstellen
// ##
// ######################################

export async function POST(request: Request) {
  try {
    // ## Title lesen wir aus dem Body ein
    const { title } = await request.json();
    const todos: ITodo[] = await dbTodos;

    // ## title wird validiert
    if (!title || typeof title !== "string") {
      return NextResponse.json({ error: "xxx" }, { status: 400 });
    }

    // ## Neues Todo erstellen
    const newTodo: ITodo = {
      title: title,
      id: randomUUID(),
      completed: false,
    };

    todos.push(newTodo);

    //## Alles ok, jetzt senden wir eine Rückmeldung
    return NextResponse.json(newTodo, { status: 201 });
  } catch (err) {
    console.error("Fehler beim Todoerstellen/POST", err);
    return NextResponse.json({ error: "Server error/ Post" }, { status: 500 });
  }
}
