"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export async function getTasks(categoryId?: string, priority?: Priority) {
  const tasks = await prisma.task.findMany({
    where: {
      ...(categoryId ? { categoryId } : {}),
      ...(priority ? { priority } : {}),
    },
    include: { category: true },
    orderBy: [{ completed: "asc" }, { createdAt: "desc" }],
  });

  // Sort pending tasks: soonest due date first, nulls last
  return tasks.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate.getTime() - b.dueDate.getTime();
  });
}

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const dueDate = formData.get("dueDate") as string | null;
  const priority = (formData.get("priority") as Priority) ?? "MEDIUM";
  const categoryId = formData.get("categoryId") as string | null;

  if (!title?.trim()) return;

  await prisma.task.create({
    data: {
      title: title.trim(),
      dueDate: dueDate ? new Date(dueDate) : null,
      priority,
      categoryId: categoryId || null,
    },
  });

  revalidatePath("/");
}

export async function toggleTask(id: string) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return;

  await prisma.task.update({
    where: { id },
    data: { completed: !task.completed },
  });

  revalidatePath("/");
}

export async function deleteTask(id: string) {
  await prisma.task.delete({ where: { id } });
  revalidatePath("/");
}

export async function createCategory(formData: FormData) {
  const name = formData.get("name") as string;
  if (!name?.trim()) return;

  await prisma.category.upsert({
    where: { name: name.trim() },
    update: {},
    create: { name: name.trim() },
  });

  revalidatePath("/");
}
