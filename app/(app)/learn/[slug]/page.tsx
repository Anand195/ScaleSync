import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default async function LearnPage(props: PageProps<"/learn/[slug]">) {
  const { slug } = await props.params;
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const course = await prisma.course.findUnique({
    where: { slug },
    include: { modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" } } } } },
  });

  if (!course) notFound();

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  });
  if (!enrollment) redirect(`/courses/${slug}`);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold">{course.title}</h1>

      <div className="mt-8 space-y-6">
        {course.modules.map((module) => (
          <div key={module.id}>
            <h2 className="font-semibold text-brand-orange">{module.title}</h2>
            <ul className="mt-2 space-y-1">
              {module.lessons.map((lesson) => (
                <li key={lesson.id} className="text-sm text-brand-muted">
                  {lesson.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}
