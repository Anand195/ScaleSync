import { notFound, redirect } from "next/navigation";
import { FileText, File, Presentation } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const contentIcon = {
  TEXT: FileText,
  PDF: File,
  SLIDES: Presentation,
} as const;

export default async function LearnPage(props: PageProps<"/learn/[slug]">) {
  const { slug } = await props.params;
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } },
      },
    },
  });

  if (!course) notFound();

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  });
  if (!enrollment) redirect(`/courses/${slug}`);

  const firstLesson = course.modules[0]?.lessons[0];

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 md:grid-cols-[260px_1fr]">
      <aside className="md:sticky md:top-20 md:self-start">
        <p className="px-1 text-xs font-semibold tracking-wide text-brand-muted uppercase">
          {course.title}
        </p>
        <nav className="mt-3 space-y-5">
          {course.modules.map((module) => (
            <div key={module.id}>
              <p className="px-1 text-sm font-semibold">{module.title}</p>
              <ul className="mt-1.5 space-y-0.5">
                {module.lessons.map((lesson) => {
                  const Icon = contentIcon[lesson.contentType];
                  const isActive = lesson.id === firstLesson?.id;
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-brand-orange/10 text-brand-orange"
                            : "text-brand-muted hover:bg-brand-navy-raised hover:text-brand-ink"
                        }`}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden="true" />
                        {lesson.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <section className="min-w-0 rounded-2xl border border-brand-border bg-brand-navy-raised p-8">
        {firstLesson ? (
          <>
            <h1 className="text-2xl font-bold">{firstLesson.title}</h1>
            <p className="mt-6 max-w-[65ch] leading-relaxed text-brand-muted">
              {firstLesson.body ?? "Lesson content goes here."}
            </p>
          </>
        ) : (
          <p className="text-brand-muted">
            This course doesn&apos;t have any lessons yet.
          </p>
        )}
      </section>
    </div>
  );
}
