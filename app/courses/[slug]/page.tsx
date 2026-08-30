import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { enrollInCourse } from "@/app/actions/enrollment";

export default async function CourseDetailPage(
  props: PageProps<"/courses/[slug]">,
) {
  const { slug } = await props.params;
  const course = await prisma.course.findUnique({
    where: { slug },
    include: { modules: { orderBy: { order: "asc" }, include: { lessons: true } } },
  });

  if (!course || !course.published) notFound();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-2xl font-bold">{course.title}</h1>
        <p className="mt-2 text-brand-muted">{course.description}</p>

        <ul className="mt-8 space-y-2">
          {course.modules.map((module) => (
            <li key={module.id}>
              <p className="font-semibold">{module.title}</p>
              <p className="text-sm text-brand-muted">
                {module.lessons.length} lesson
                {module.lessons.length === 1 ? "" : "s"}
              </p>
            </li>
          ))}
        </ul>

        <form action={enrollInCourse.bind(null, course.id)} className="mt-8">
          <Button type="submit">Enroll</Button>
        </form>
      </main>
    </>
  );
}
