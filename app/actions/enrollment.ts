"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function enrollInCourse(courseId: string) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: session.user.id, courseId } },
    create: { userId: session.user.id, courseId },
    update: {},
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
