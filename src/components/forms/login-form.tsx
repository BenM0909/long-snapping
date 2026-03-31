"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useFirebaseAuth } from "@/components/providers/firebase-auth-provider";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/field";

export function LoginForm() {
  const router = useRouter();
  const { register, signIn } = useFirebaseAuth();
  const [mode, setMode] = useState<"sign-in" | "register">("sign-in");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "").trim();

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    setPending(true);
    setError(null);

    try {
      if (mode === "register") {
        await register(email, password);
      } else {
        await signIn(email, password);
      }

      router.replace("/");
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Authentication failed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <InputField
        autoComplete="email"
        label="Email"
        name="email"
        placeholder="you@example.com"
        type="email"
      />
      <InputField
        autoComplete={mode === "register" ? "new-password" : "current-password"}
        label="Password"
        minLength={6}
        name="password"
        placeholder="At least 6 characters"
        type="password"
      />
      {error ? <p className="text-sm text-secondary">{error}</p> : null}
      <div className="flex flex-wrap gap-3">
        <Button className="flex-1" disabled={pending} type="submit">
          {pending ? "Working" : mode === "register" ? "Create Account" : "Sign In"}
        </Button>
        <Button
          className="flex-1"
          disabled={pending}
          onClick={() =>
            setMode((current) => (current === "sign-in" ? "register" : "sign-in"))
          }
          type="button"
          variant="secondary"
        >
          {mode === "sign-in" ? "Need Account" : "Have Account"}
        </Button>
      </div>
    </form>
  );
}
