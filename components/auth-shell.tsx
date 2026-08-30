import { ReactNode } from "react";
import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { CurriculumPreview } from "@/components/curriculum-preview";

export function AuthShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-brand-navy-deep p-10 md:flex">
        <Link href="/" className="flex items-center gap-2">
          <LogoMark className="size-6" />
          <span className="text-base font-bold">ScaleSync</span>
        </Link>
        <div>
          <p className="max-w-sm text-2xl leading-snug font-bold">
            Practical AI skills, one structured path at a time.
          </p>
          <div className="mt-8 max-w-sm">
            <CurriculumPreview />
          </div>
        </div>
        <p className="text-sm text-brand-muted">
          An initiative by ScaleYukti · Ahmedabad, India
        </p>
      </div>

      <div className="flex flex-col justify-center px-6 py-16 sm:px-16 md:px-12">
        <Link href="/" className="mb-10 flex items-center gap-2 md:hidden">
          <LogoMark className="size-6" />
          <span className="text-base font-bold">ScaleSync</span>
        </Link>
        <div className="mx-auto w-full max-w-sm">
          <h1 className="text-2xl font-bold">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
