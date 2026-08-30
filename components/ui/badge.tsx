import { HTMLAttributes } from "react";

export function Badge({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-brand-border-strong px-2 py-0.5 text-xs font-medium tracking-wide text-brand-muted uppercase ${className}`}
      {...props}
    />
  );
}
