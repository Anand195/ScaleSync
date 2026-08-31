"use client";

import { useActionState } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { loginWithCredentials } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthShell } from "@/components/auth-shell";

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginWithCredentials, undefined);

  return (
    <AuthShell title="Sign in">
      <form action={action} className="mt-8 space-y-4">
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        {state?.error && (
          <p className="flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            {state.error}
          </p>
        )}
        <Button type="submit" pending={pending} className="w-full">
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-sm text-brand-muted">
        No account?{" "}
        <Link href="/register" className="font-medium text-brand-orange">
          Register
        </Link>
      </p>
    </AuthShell>
  );
}
