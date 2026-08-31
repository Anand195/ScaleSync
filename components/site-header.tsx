import Link from "next/link";
import { auth, signOut } from "@/auth";
import { LogoMark } from "@/components/logo-mark";
import { HeaderNav } from "@/components/header-nav";

export async function SiteHeader() {
  const session = await auth();

  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <header className="sticky top-0 z-10 border-b border-brand-border bg-brand-navy-deep/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <LogoMark className="size-6" />
          <span className="text-base font-bold tracking-tight">ScaleSync</span>
        </Link>

        <HeaderNav session={session} signOutAction={signOutAction} />
      </div>
    </header>
  );
}
