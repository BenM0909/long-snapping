"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { LoginForm } from "@/components/forms/login-form";
import { useFirebaseAuth } from "@/components/providers/firebase-auth-provider";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE_MISSION, SITE_TITLE } from "@/lib/constants";

export default function LoginPage() {
  const router = useRouter();
  const { loading, previewMode, user } = useFirebaseAuth();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/");
    }
  }, [loading, router, user]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-10 md:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel className="min-h-[580px] p-8 md:p-10">
          <div className="flex h-full flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-[11px] uppercase tracking-[0.34em] text-primary/70">Private Athlete System</p>
              <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-white md:text-6xl">
                {SITE_TITLE}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                A precision training instrument built around streak integrity, workload clarity, and daily execution.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-surface-low/80 p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Streak Rule</p>
                <p className="mt-3 text-sm leading-6 text-white">One logged session completes the day. Miss the day and the streak resets.</p>
              </div>
              <div className="rounded-xl bg-surface-low/80 p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Primary Lens</p>
                <p className="mt-3 text-sm leading-6 text-white">Consistency, speed of logging, and objective trend visibility.</p>
              </div>
              <div className="rounded-xl bg-surface-low/80 p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Mission</p>
                <p className="mt-3 text-sm leading-6 text-white">{SITE_MISSION}</p>
              </div>
            </div>
          </div>
        </Panel>

        <Panel className="self-stretch p-8 md:p-10" subdued>
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Secure Access"
              title={previewMode ? "Preview mode enabled" : "Log in with email and password"}
              description={
                previewMode
                  ? "Firebase credentials are not configured yet, so authentication is disabled and the app can be previewed with sample data."
                  : "Use Firebase Authentication to sign in. Since this is a private one-user app, you can create the account once and reuse it after that."
              }
            />
            {previewMode ? (
              <div className="space-y-4">
                <Link
                  className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-medium uppercase tracking-[0.2em] text-black"
                  href="/"
                >
                  Open Preview Dashboard
                </Link>
                <Link className="text-sm text-primary hover:text-white" href="/setup">
                  Review Firebase setup instructions
                </Link>
              </div>
            ) : loading ? (
              <p className="text-sm text-muted-foreground">Checking session...</p>
            ) : (
              <LoginForm />
            )}
          </div>
        </Panel>
      </div>
    </main>
  );
}
