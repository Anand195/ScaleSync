import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Compass } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: session.user.id },
    include: { course: { include: { _count: { select: { modules: true } } } } },
    orderBy: { enrolledAt: "desc" },
  });

  if (enrollments.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        <Compass className="size-10 text-brand-orange" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold">Nothing enrolled yet</h1>
        <p className="mt-2 max-w-sm text-brand-muted">
          Pick a course from the catalog and it&apos;ll show up here with your
          progress.
        </p>
        <Link href="/courses" className="mt-6">
          <Button>Browse courses</Button>
        </Link>
      </main>
    );
  }

  const [current, ...rest] = enrollments;

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold">Welcome back{session.user.name ? `, ${session.user.name.split(" ")[0]}` : ""}</h1>

      <section className="mt-8 rounded-2xl border border-brand-border-strong bg-brand-navy-raised p-6">
        <Badge>Continue learning</Badge>
        <h2 className="mt-3 text-xl font-semibold">{current.course.title}</h2>
        <p className="mt-1 text-sm text-brand-muted">
          {current.course._count.modules} modules · enrolled{" "}
          {current.enrolledAt.toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
        </p>
        <Link href={`/learn/${current.course.slug}`} className="mt-5 inline-block">
          <Button>
            Resume course
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </Link>
      </section>

      {rest.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-semibold tracking-wide text-brand-muted uppercase">
            Also enrolled
          </h2>
          <div className="mt-4 divide-y divide-brand-border border-y border-brand-border">
            {rest.map((enrollment) => (
              <Link
                key={enrollment.id}
                href={`/learn/${enrollment.course.slug}`}
                className="flex items-center justify-between gap-4 py-4 hover:bg-brand-navy-raised/40"
              >
                <p className="font-medium">{enrollment.course.title}</p>
                <ArrowRight className="size-4 text-brand-muted" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
