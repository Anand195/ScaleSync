"use client";

import { useActionState } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { registerUser } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { AuthShell } from "@/components/auth-shell";

export default function RegisterPage() {
  const [state, action, pending] = useActionState(registerUser, undefined);

  return (
    <AuthShell title="Create your account">
      <form action={action} className="mt-8 space-y-4">
        <Field label="Full name" name="name" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
        {state?.error && (
          <p className="flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            {state.error}
          </p>
        )}
        <Button type="submit" pending={pending} className="w-full">
          Create account
        </Button>
      </form>

      <p className="mt-6 text-sm text-brand-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand-orange">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
