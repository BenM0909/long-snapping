"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { AppDataProvider } from "@/components/providers/app-data-provider";
import { useFirebaseAuth } from "@/components/providers/firebase-auth-provider";
import { SiteShell } from "@/components/layout/site-shell";
import { buttonStyles } from "@/components/ui/button";
import { PAGE_LINKS } from "@/lib/constants";

export default function PrivateLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { user, loading, previewMode } = useFirebaseAuth();

  useEffect(() => {
    if (!previewMode && !loading && !user) {
      router.replace("/login");
    }
  }, [loading, previewMode, router, user]);

  if (!previewMode && (loading || !user)) {
    return (
      <div className="mx-auto flex min-h-screen max-w-xl items-center justify-center px-6">
        <div className="telemetry-line panel-surface w-full rounded-xl p-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Secure Access</p>
          <p className="mt-4 font-display text-2xl text-white">Verifying your private dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <AppDataProvider>
      <SiteShell>
        <div className="space-y-6">
          <div className="panel-surface telemetry-line rounded-xl p-4 lg:hidden">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {PAGE_LINKS.map((link) => (
                <Link
                  className="rounded-xl bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {previewMode ? (
            <div className="telemetry-line rounded-xl bg-primary/10 px-5 py-4 text-sm text-primary">
              Preview mode is active. The interface is using sample data until Firebase environment variables are configured.
              <Link className={`${buttonStyles("secondary")} ml-4`} href="/setup">
                Open Setup
              </Link>
            </div>
          ) : null}
          {children}
        </div>
      </SiteShell>
    </AppDataProvider>
  );
}
