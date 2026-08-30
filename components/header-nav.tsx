"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, Menu, ShieldCheck, X } from "lucide-react";

type Session = {
  user?: { role: "STUDENT" | "PROFESSIONAL" | "ADMIN" } | null;
};

export function HeaderNav({
  session,
  signOutAction,
}: {
  session: Session | null;
  signOutAction: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);

  const links = session?.user ? (
    <>
      <Link href="/dashboard" className="flex items-center gap-1.5 hover:text-brand-ink">
        <LayoutDashboard className="size-4" />
        Dashboard
      </Link>
      {session.user.role === "ADMIN" && (
        <Link href="/admin" className="flex items-center gap-1.5 hover:text-brand-ink">
          <ShieldCheck className="size-4" />
          Admin
        </Link>
      )}
      <form action={signOutAction}>
        <button type="submit" className="hover:text-brand-ink">
          Sign out
        </button>
      </form>
    </>
  ) : (
    <>
      <Link href="/login" className="hover:text-brand-ink">
        Sign in
      </Link>
      <Link
        href="/register"
        className="whitespace-nowrap rounded-lg bg-brand-orange px-3 py-1.5 font-semibold text-brand-navy-deep hover:brightness-90"
      >
        Get started
      </Link>
    </>
  );

  return (
    <>
      <nav className="hidden items-center gap-5 text-sm text-brand-muted sm:flex">
        <Link href="/courses" className="hover:text-brand-ink">
          Courses
        </Link>
        {links}
      </nav>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-brand-muted hover:text-brand-ink sm:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full flex flex-col gap-4 border-b border-brand-border bg-brand-navy-deep px-6 py-5 text-sm text-brand-muted sm:hidden">
          <Link href="/courses" className="hover:text-brand-ink" onClick={() => setOpen(false)}>
            Courses
          </Link>
          {links}
        </nav>
      )}
    </>
  );
}
