import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { LayoutGrid, GraduationCap, Building2 } from "lucide-react";
import { auth } from "@/auth";
import { SiteHeader } from "@/components/site-header";

const navItems = [
  { label: "Overview", icon: LayoutGrid, enabled: true },
  { label: "Courses", icon: GraduationCap, enabled: false },
  { label: "Colleges", icon: Building2, enabled: false },
];

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <>
      <SiteHeader />
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 md:grid-cols-[200px_1fr]">
        <aside>
          <nav className="space-y-0.5">
            {navItems.map(({ label, icon: Icon, enabled }) => (
              <span
                key={label}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium ${
                  enabled
                    ? "bg-brand-orange/10 text-brand-orange"
                    : "cursor-not-allowed text-brand-muted/50"
                }`}
                aria-disabled={!enabled}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
                {!enabled && <span className="ml-auto text-[10px] uppercase">soon</span>}
              </span>
            ))}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </>
  );
}
