import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-2xl font-bold">Courses</h1>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.length === 0 && (
            <p className="text-brand-muted">
              No published courses yet — add one from the admin dashboard.
            </p>
          )}
          {courses.map((course) => (
            <Link key={course.id} href={`/courses/${course.slug}`}>
              <Card>
                <h3 className="font-semibold">{course.title}</h3>
                <p className="mt-2 text-sm text-brand-muted">
                  {course.description}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
