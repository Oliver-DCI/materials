# Backend Todo

## API: Route Handler (app/api/todos/route.ts)

```ts
import { NextResponse } from "next/server";
interface ITodo {
  id: string;
  title: string;
  completed: boolean;
}

export async function GET() { ...}

export async function POST(request: Request) { ...}


```

## API: Route Handler (app/api/todos/[id]/route.ts)

**Wichtig:** params kann ein Promise sein (Next.js kann asynchron Parameter übergeben). Löse params daher defensiv mit await auf.

```ts
import { NextResponse } from "next/server";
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

export async function GET(request: Request, context:TodoRouteContext ) { ...}

export async function PUT(request: Request, context: TodoRouteContext) { }


```
