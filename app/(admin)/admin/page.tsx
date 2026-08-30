import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";

export default async function AdminOverviewPage() {
  const [courseCount, userCount, collegeCount] = await Promise.all([
    prisma.course.count(),
    prisma.user.count(),
    prisma.college.count(),
  ]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold">Admin</h1>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-brand-muted">Courses</p>
          <p className="text-2xl font-bold">{courseCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-brand-muted">Users</p>
          <p className="text-2xl font-bold">{userCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-brand-muted">Colleges</p>
          <p className="text-2xl font-bold">{collegeCount}</p>
        </Card>
      </div>

      <p className="mt-8 text-sm text-brand-muted">
        Course, college and cohort management UI lands in the next phase.{" "}
        <Link href="/courses" className="text-brand-orange">
          View public catalog
        </Link>
        .
      </p>
    </main>
  );
}
