import { prisma } from "@/lib/prisma";

export default async function AdminOverviewPage() {
  const [courseCount, userCount, collegeCount, recentEnrollments] = await Promise.all([
    prisma.course.count(),
    prisma.user.count(),
    prisma.college.count(),
    prisma.enrollment.findMany({
      orderBy: { enrolledAt: "desc" },
      take: 5,
      include: { user: true, course: true },
    }),
  ]);

  const stats = [
    { label: "Courses", value: courseCount },
    { label: "Users", value: userCount },
    { label: "Colleges", value: collegeCount },
  ];

  return (
    <main>
      <h1 className="text-2xl font-bold">Overview</h1>

      <dl className="mt-6 grid grid-cols-3 gap-6 border-y border-brand-border py-6">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="text-xs font-semibold tracking-wide text-brand-muted uppercase">
              {stat.label}
            </dt>
            <dd className="mt-1 text-3xl font-bold">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-10 text-sm font-semibold tracking-wide text-brand-muted uppercase">
        Recent enrollments
      </h2>
      <div className="mt-4 divide-y divide-brand-border border-b border-brand-border">
        {recentEnrollments.length === 0 && (
          <p className="py-6 text-brand-muted">No enrollments yet.</p>
        )}
        {recentEnrollments.map((enrollment) => (
          <div key={enrollment.id} className="flex items-center justify-between py-3 text-sm">
            <div>
              <p className="font-medium">{enrollment.user.name ?? enrollment.user.email}</p>
              <p className="text-brand-muted">{enrollment.course.title}</p>
            </div>
            <p className="text-brand-muted">
              {enrollment.enrolledAt.toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
