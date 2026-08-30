"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginWithCredentials } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginWithCredentials, undefined);

  return (
    <main className="mx-auto max-w-sm px-6 py-20">
      <h1 className="text-2xl font-bold text-brand-orange">Sign in</h1>

      <form action={action} className="mt-6 space-y-4">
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
          className="w-full rounded-lg border border-brand-border bg-transparent px-3 py-2"
        />
        {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-brand-muted">
        No account?{" "}
        <Link href="/register" className="text-brand-orange">
          Register
        </Link>
      </p>
    </main>
  );
}
