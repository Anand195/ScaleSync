import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl font-black text-brand-orange">⚡ ScaleSync</h1>
        <p className="mt-4 text-brand-muted">
          Practical AI skills for engineering students and working
          professionals — self-paced courses with live cohort sessions.
        </p>
        <Link href="/courses">
          <Button className="mt-8">Browse courses</Button>
        </Link>
      </main>
    </>
  );
}
