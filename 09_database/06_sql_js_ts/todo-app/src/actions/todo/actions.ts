"use server";

import { revalidatePath } from "next/cache";
import {
  createTodoDB,
  toggleTodoDB,
  deleteTodoDB,
} from "@/lib/todo/repository";

export async function createTodo(formData: FormData) {
  const title = formData.get("title") as string;
  if (!title) return;

  await createTodoDB(title);
  revalidatePath("/");
}

export async function toggleTodo(id: number) {
  await toggleTodoDB(id);
  revalidatePath("/");
}

export async function deleteTodo(id: number) {
  await deleteTodoDB(id);
  revalidatePath("/");
}
