import { NextResponse } from "next/server";
import dbTodos from "../../../db/todos.json";

interface ITodo {
  id: string;
  title: string;
  completed: boolean;
}

// 1. Der korrekte Kontext-Typ für dynamische Routen
type TodoRouteContext = {
  // Das params-Objekt ist ein Promise in Next.js (Version 14+)
  params: Promise<{ id: string }>;
};

//###############
// ## GET/:ID
//##############
const todos: ITodo[] = await dbTodos;
export async function GET(request: Request, context: TodoRouteContext) {
  try {
    // ## Wir holen die ID aus dem URL(params)
    const { id } = await context.params;

    const todo = todos.find((t) => t.id === id);

    if (!todo) {
      return NextResponse.json(
        { error: "Das Todo wude nicht gefunden" },
        { status: 404 }
      );
    }

    return NextResponse.json(todo, { status: 200 });
  } catch (err) {
    console.error("Fehler beim GET/:ID", err);
    return NextResponse.json(
      { error: `Server Fehler/GET:id` },
      { status: 500 }
    );
  }
}

// #######################
// ## DELETE/:ID
//######################

export async function DELETE(request: Request, context: TodoRouteContext) {
  try {
    const { id } = await context.params;

    const indexTodo = todos.findIndex((t) => t.id === id);

    if (indexTodo === -1) {
      return NextResponse.json(
        { error: "Index des Todos wurde nicht gefunden" },
        { status: 404 }
      );
    }
    todos.splice(indexTodo, 1); // [0,1,]

    return NextResponse.json({ sucessfull: true }, { status: 200 });
  } catch (err) {
    console.error("Fehler beim DELETE/:ID", err);
    return NextResponse.json(
      { error: `Server Fehler/DELETE:id` },
      { status: 500 }
    );
  }
}
