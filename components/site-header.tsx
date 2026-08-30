import Link from "next/link";
import { auth, signOut } from "@/auth";

export async function SiteHeader() {
  const session = await auth();

  return (
    <header className="flex items-center justify-between border-b-2 border-brand-orange bg-brand-navy-dark px-8 py-4">
      <Link href="/" className="text-lg font-extrabold text-brand-orange">
        ⚡ ScaleSync
      </Link>
      <nav className="flex items-center gap-6 text-sm">
        <Link href="/courses">Courses</Link>
        {session?.user ? (
          <>
            <Link href="/dashboard">Dashboard</Link>
            {session.user.role === "ADMIN" && <Link href="/admin">Admin</Link>}
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button type="submit" className="text-brand-muted hover:text-white">
                Sign out
              </button>
            </form>
          </>
        ) : (
          <Link href="/login">Sign in</Link>
        )}
      </nav>
    </header>
  );
}
