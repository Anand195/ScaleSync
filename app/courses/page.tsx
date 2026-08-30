import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";

const audienceLabel: Record<string, string> = {
  STUDENT: "Students",
  PROFESSIONAL: "Professionals",
  BOTH: "Students & professionals",
};

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { modules: true, enrollments: true } } },
  });

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-2xl font-bold">Courses</h1>
        <p className="mt-2 text-sm text-brand-muted">
          {courses.length} published course{courses.length === 1 ? "" : "s"}.
        </p>

        <div className="mt-10 divide-y divide-brand-border border-y border-brand-border">
          {courses.length === 0 && (
            <p className="py-10 text-center text-brand-muted">
              Nothing published yet — add a course from the admin dashboard.
            </p>
          )}
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
              className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-brand-navy-raised/40"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-lg font-semibold">{course.title}</h2>
                  <Badge>{audienceLabel[course.audience]}</Badge>
                </div>
                <p className="mt-1.5 max-w-xl text-sm text-brand-muted">
                  {course.description}
                </p>
                <p className="mt-2 text-xs text-brand-muted">
                  {course._count.modules} module
                  {course._count.modules === 1 ? "" : "s"} ·{" "}
                  {course._count.enrollments} enrolled
                </p>
              </div>
              <ArrowUpRight
                className="size-5 shrink-0 text-brand-muted transition-colors group-hover:text-brand-orange"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
