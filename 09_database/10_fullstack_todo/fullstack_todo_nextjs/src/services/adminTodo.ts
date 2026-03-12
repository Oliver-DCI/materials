import { AdminTodo, AdminTodoDB } from "@/types/admin";
import { Todo as TodoModel, User as UserModel } from "@/models";

// --- In services/adminTodo.ts (Für dein Admin Panel) ---
export async function getAllTodosForAdmin(): Promise<AdminTodo[]> {
  const rawTodos = await TodoModel.findAll({
    include: [
      {
        model: UserModel,
        as: "user",
        attributes: ["id", "email", "username", "role"],
      },
    ],
    order: [["createdAt", "DESC"]],
    // KEIN where-Filter! Der Admin sieht alles.
  });

  return rawTodos.map((todo) => {
    const plain = todo.get({ plain: true }) as unknown as AdminTodoDB;

    return {
      id: plain.id,
      title: plain.title,
      completed: plain.completed,
      createdAt: new Date(plain.createdAt).toISOString(),
      updatedAt: new Date(plain.updatedAt).toISOString(),
      user: {
        id: plain.user.id,
        email: plain.user.email,
        username: plain.user.username,
        role: plain.user.role, // Jetzt ist 'role' vorhanden und TS ist glücklich
      },
    };
  });
}
