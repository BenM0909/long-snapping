"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CalendarDays,
  ChartNoAxesCombined,
  Dumbbell,
  LogOut,
  Settings,
} from "lucide-react";

import { useFirebaseAuth } from "@/components/providers/firebase-auth-provider";
import { buttonStyles } from "@/components/ui/button";
import { PAGE_LINKS, SITE_TITLE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const icons = {
  "/": Activity,
  "/workouts": Dumbbell,
  "/calendar": CalendarDays,
  "/stats": ChartNoAxesCombined,
  "/settings": Settings,
} as const;

export function SiteNavigation() {
  const pathname = usePathname();
  const { logout, previewMode } = useFirebaseAuth();

  return (
    <aside className="panel-surface telemetry-line sticky top-6 hidden h-[calc(100vh-3rem)] min-w-[280px] flex-col rounded-xl p-6 lg:flex">
      <div className="space-y-10">
        <div className="space-y-4">
          <div className="text-[11px] uppercase tracking-[0.32em] text-primary/70">Telemetry</div>
          <div>
            <h1 className="font-display text-2xl font-semibold leading-tight text-white">
              {SITE_TITLE}
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Private performance intelligence built around your streak, workload, and consistency.
            </p>
          </div>
        </div>

        <nav className="space-y-2">
          {PAGE_LINKS.map((item) => {
            const Icon = icons[item.href];
            const active =
              item.href === "/"
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                className={cn(
                  "group flex items-center justify-between rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-white",
                  active && "bg-white/6 text-white shadow-[0_0_0_1px_rgba(133,173,255,0.14)]",
                )}
                href={item.href}
                key={item.href}
              >
                <span className="flex items-center gap-3 uppercase tracking-[0.18em]">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                <span className="text-[10px] text-primary/80">{active ? "LIVE" : ""}</span>
              </Link>
            );
          })}
        </nav>

        <div className="rounded-xl bg-surface-low/80 p-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            Daily Standard
          </p>
          <p className="mt-3 text-sm leading-6 text-white">
            One meaningful session logged today keeps the streak alive.
          </p>
          <Link className={`${buttonStyles()} mt-4 w-full`} href="/workouts/new">
            Add Workout
          </Link>
          {!previewMode ? (
            <button
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm uppercase tracking-[0.18em] text-muted-foreground hover:bg-white/8 hover:text-white"
              onClick={() => void logout()}
              type="button"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
