"use client";

import Link from "next/link";
import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { buildCalendarMonth } from "@/lib/analytics";
import { useAppData } from "@/components/providers/app-data-provider";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { MonthCalendar } from "@/components/ui/month-calendar";
import { Panel } from "@/components/ui/panel";
import { StatusPill } from "@/components/ui/status-pill";
import { formatDisplayDate } from "@/lib/date";

function CalendarPageContent() {
  const searchParams = useSearchParams();
  const { loading, profile, workouts } = useAppData();
  const monthParam = searchParams.get("month") ?? undefined;
  const month = useMemo(
    () => buildCalendarMonth(workouts, monthParam, profile.timezone),
    [monthParam, profile.timezone, workouts],
  );
  const selectedDate =
    searchParams.get("day") ??
    month.days.find((day) => day.isToday)?.date ??
    month.days[0]?.date;
  const selectedDay = month.days.find((day) => day.date === selectedDate);

  if (loading) {
    return (
      <Panel>
        <p className="text-sm text-muted-foreground">Loading calendar...</p>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Consistency"
        title="Monthly streak map"
        description="Completed days, missed days, and the continuity of your training chain in a single monthly view."
      />

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Month Navigation</p>
              <h2 className="mt-2 font-display text-2xl text-white">{month.label}</h2>
            </div>
            <div className="flex gap-2">
              <Link
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
                href={`/calendar?month=${month.previousMonth}`}
              >
                <ChevronLeft className="h-4 w-4" />
              </Link>
              <Link
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
                href={`/calendar?month=${month.nextMonth}`}
              >
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <MonthCalendar month={month} selectedDate={selectedDate} />
        </Panel>

        <Panel className="space-y-5" subdued>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Day Inspector</p>
              <h2 className="mt-2 font-display text-2xl text-white">
                {selectedDay ? formatDisplayDate(selectedDay.date) : "No day selected"}
              </h2>
            </div>
            {selectedDay ? (
              <StatusPill
                label={selectedDay.state}
                tone={
                  selectedDay.state === "complete"
                    ? "success"
                    : selectedDay.state === "missed"
                      ? "warning"
                      : "neutral"
                }
              />
            ) : null}
          </div>

          {!selectedDay || selectedDay.workouts.length === 0 ? (
            <EmptyState
              description="Select a completed day to inspect its workouts, or use Add Workout to complete an open day."
              title="No workouts on this day"
            />
          ) : (
            <div className="space-y-3">
              {selectedDay.workouts.map((workout) => (
                <div className="rounded-xl bg-surface-low/80 p-4" key={workout.id}>
                  <p className="font-display text-lg text-white">
                    {workout.workout_type === "Custom" ? workout.custom_name : workout.workout_type}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {workout.performed_time.slice(0, 5)}
                    {workout.duration_minutes ? ` · ${workout.duration_minutes} minutes` : ""}
                  </p>
                  {workout.notes ? (
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{workout.notes}</p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </Panel>
      </section>
    </div>
  );
}

export default function CalendarPage() {
  return (
    <Suspense
      fallback={
        <Panel>
          <p className="text-sm text-muted-foreground">Loading calendar...</p>
        </Panel>
      }
    >
      <CalendarPageContent />
    </Suspense>
  );
}
