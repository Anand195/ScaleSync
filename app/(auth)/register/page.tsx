"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerUser } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const [state, action, pending] = useActionState(registerUser, undefined);

  return (
    <main className="mx-auto max-w-sm px-6 py-20">
      <h1 className="text-2xl font-bold text-brand-orange">Create account</h1>

      <form action={action} className="mt-6 space-y-4">
        <input
          name="name"
          placeholder="Full name"
          required
          className="w-full rounded-lg border border-brand-border bg-transparent px-3 py-2"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full rounded-lg border border-brand-border bg-transparent px-3 py-2"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          minLength={8}
          className="w-full rounded-lg border border-brand-border bg-transparent px-3 py-2"
        />
        {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Creating…" : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-brand-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-brand-orange">
          Sign in
        </Link>
      </p>
    </main>
  );
}
