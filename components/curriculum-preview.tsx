import { BookOpen, FileCheck2, MessageSquareText, Award } from "lucide-react";

const steps = [
  { icon: BookOpen, title: "Prompting for engineers", meta: "Module 1 · 4 lessons" },
  { icon: MessageSquareText, title: "Retrieval-augmented workflows", meta: "Module 2 · 5 lessons" },
  { icon: FileCheck2, title: "Applied project + quiz", meta: "Module 3 · 3 lessons" },
  { icon: Award, title: "Certificate of completion", meta: "On finishing all modules" },
];

export function CurriculumPreview() {
  return (
    <div className="rounded-2xl border border-brand-border bg-brand-navy-raised p-6">
      <p className="mb-5 text-xs font-semibold tracking-wide text-brand-muted uppercase">
        AI Tools for Engineers · sample path
      </p>
      <ol className="relative space-y-5 border-l border-brand-border pl-6">
        {steps.map(({ icon: Icon, title, meta }) => (
          <li key={title} className="relative">
            <span className="absolute top-0.5 -left-[calc(1.5rem+9px)] flex size-[18px] items-center justify-center rounded-full border-2 border-brand-orange bg-brand-navy-raised">
              <span className="size-1.5 rounded-full bg-brand-orange" />
            </span>
            <div className="flex items-center gap-2.5">
              <Icon className="size-4 shrink-0 text-brand-orange" aria-hidden="true" />
              <p className="font-semibold text-brand-ink">{title}</p>
            </div>
            <p className="mt-0.5 pl-[26px] text-sm text-brand-muted">{meta}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
