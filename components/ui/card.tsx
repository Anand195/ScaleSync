import { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl border border-brand-border bg-brand-navy-raised p-6 ${className}`}
      {...props}
    />
  );
}
