## Projektz Todo

### Backend
###  Zentrale Routen

Server: `http://localhost:4000`


```ts
app.use("/api/todos", todoRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
```

### Todos Routen
```ts
todoRouter.post("/", authMiddleware, createTodo); // Todo erstellen
todoRouter.get("/me", authMiddleware, getMyTodos); // Todos anzeigen____
todoRouter.get(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  getAllTodosAdmin,
);

todoRouter.put("/:id", authMiddleware, updateTodo); // Todo aktualisieren
todoRouter.delete("/:id", authMiddleware, deleteTodo); // Todos löschen
```

## Frontend oder Client

### Users Router
```ts
http://localhost:4000/api/users

```

### Authentifizierung Router
```ts
http://localhost:4000/api/auth

```
- Register: `http://localhost:4000/api/auth/register`, POST
- einloggen: `http://localhost:4000/api/auth/login`, POST  

### Todos Router
- Todos erstellen: `http://localhost:4000/api/todos`, POST
- Todos anzeigen(user): `http://localhost:4000/api/todos/me`, GET
- Todos anzeigen(admin): `http://localhost:4000/api/todos/`, GET
