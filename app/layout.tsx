import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScaleSync — AI Skills for Colleges & Professionals",
  description:
    "Practical AI courses for engineering students and working professionals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
