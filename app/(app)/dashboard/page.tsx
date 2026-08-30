import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: session.user.id },
    include: { course: true },
  });

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold">Your courses</h1>

      <div className="mt-6 space-y-3">
        {enrollments.length === 0 && (
          <p className="text-brand-muted">
            You haven&apos;t enrolled in any courses yet.{" "}
            <Link href="/courses" className="text-brand-orange">
              Browse courses
            </Link>
            .
          </p>
        )}
        {enrollments.map((enrollment) => (
          <Link key={enrollment.id} href={`/learn/${enrollment.course.slug}`}>
            <Card>
              <h3 className="font-semibold">{enrollment.course.title}</h3>
              <p className="mt-1 text-sm text-brand-muted">
                Status: {enrollment.status}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
