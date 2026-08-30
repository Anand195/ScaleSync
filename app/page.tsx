import Link from "next/link";
import { GraduationCap, Briefcase, Search, ClipboardCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { CurriculumPreview } from "@/components/curriculum-preview";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/logo-mark";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Browse the catalog",
    body: "See exactly what each course covers — modules, lesson count, and who it's built for — before you commit.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Enroll, solo or as a cohort",
    body: "Work through it on your own schedule, or join a batch your college has set up with fixed dates.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Finish with proof of skill",
    body: "Track lesson progress as you go and walk away with a certificate you can point to.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1.1fr_1fr] md:items-center md:py-28">
          <div className="animate-rise-in">
            <h1 className="text-4xl leading-[1.05] font-black md:text-5xl">
              AI skills, taught the way engineers actually learn.
            </h1>
            <p className="mt-5 max-w-md text-base text-brand-muted">
              Practical, hands-on courses in prompting, retrieval and applied
              AI tooling — built for engineering students and working
              professionals who need to ship with it, not just talk about it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses">
                <Button>Browse courses</Button>
              </Link>
              <Link href="/register">
                <Button variant="secondary">Create free account</Button>
              </Link>
            </div>
          </div>

          <div className="animate-rise-in [animation-delay:120ms]">
            <CurriculumPreview />
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-navy-deep/40 py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border p-8">
                <GraduationCap className="size-6 text-brand-orange" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-bold">For engineering students</h2>
                <p className="mt-2 text-sm text-brand-muted">
                  Your college sets up a cohort, you get added, and you learn
                  alongside your batch with fixed start and end dates. No
                  separate app, no extra fees — it rides on your existing
                  college relationship.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-brand-orange/60 bg-brand-orange/5 p-8">
                <Briefcase className="size-6 text-brand-orange" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-bold">For working professionals</h2>
                <p className="mt-2 text-sm text-brand-muted">
                  Create an account, enroll in whatever&apos;s relevant to your
                  role, and move at your own pace — no cohort required.
                  Same catalog, same certificate.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-2xl font-bold">How it works</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {steps.map(({ number, icon: Icon, title, body }) => (
              <div key={number}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-brand-muted">{number}</span>
                  <Icon className="size-5 text-brand-orange" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-brand-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-brand-border">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 py-10 text-sm text-brand-muted sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <LogoMark className="size-5" />
              <span className="font-semibold text-brand-ink">ScaleSync</span>
            </div>
            <p>An initiative by ScaleYukti · Ahmedabad, India</p>
          </div>
        </footer>
      </main>
    </>
  );
}
