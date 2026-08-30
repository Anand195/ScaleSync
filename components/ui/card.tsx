import { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-brand-border bg-[#243447] p-6 ${className}`}
      {...props}
    />
  );
}
