import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { enrollInCourse } from "@/app/actions/enrollment";

const audienceLabel: Record<string, string> = {
  STUDENT: "Students",
  PROFESSIONAL: "Professionals",
  BOTH: "Students & professionals",
};

export default async function CourseDetailPage(
  props: PageProps<"/courses/[slug]">,
) {
  const { slug } = await props.params;
  const [course, session] = await Promise.all([
    prisma.course.findUnique({
      where: { slug },
      include: {
        modules: { orderBy: { order: "asc" }, include: { lessons: true } },
      },
    }),
    auth(),
  ]);

  if (!course || !course.published) notFound();

  const enrollment = session?.user
    ? await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
      })
    : null;

  const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <Badge>{audienceLabel[course.audience]}</Badge>
        <h1 className="mt-3 text-3xl font-bold">{course.title}</h1>
        <p className="mt-3 max-w-xl text-brand-muted">{course.description}</p>
        <p className="mt-2 text-sm text-brand-muted">
          {course.modules.length} modules · {totalLessons} lessons
        </p>

        <div className="mt-8">
          {enrollment ? (
            <Link href={`/learn/${course.slug}`}>
              <Button>
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Continue in your dashboard
              </Button>
            </Link>
          ) : (
            <form action={enrollInCourse.bind(null, course.id)}>
              <Button type="submit">Enroll — free</Button>
            </form>
          )}
        </div>

        <h2 className="mt-14 text-sm font-semibold tracking-wide text-brand-muted uppercase">
          Syllabus
        </h2>
        <ol className="mt-4 space-y-4 border-t border-brand-border">
          {course.modules.map((module, index) => (
            <li key={module.id} className="flex items-start gap-4 border-b border-brand-border py-4">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-border-strong text-sm font-semibold text-brand-muted">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold">{module.title}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-brand-muted">
                  <BookOpen className="size-4" aria-hidden="true" />
                  {module.lessons.length} lesson{module.lessons.length === 1 ? "" : "s"}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
