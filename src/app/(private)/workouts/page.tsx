"use client";

import Link from "next/link";
import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Pencil } from "lucide-react";

import { buildCalendarMonth } from "@/lib/analytics";
import { DeleteWorkoutButton } from "@/components/forms/delete-workout-button";
import { useAppData } from "@/components/providers/app-data-provider";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { MonthCalendar } from "@/components/ui/month-calendar";
import { Panel } from "@/components/ui/panel";
import { StatusPill } from "@/components/ui/status-pill";
import { formatDisplayDate } from "@/lib/date";
import { WORKOUT_TYPES } from "@/lib/constants";

function WorkoutsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loading, profile, workouts: allWorkouts } = useAppData();
  const filters = {
    type: searchParams.get("type") ?? "All",
    from: searchParams.get("from") ?? "",
    to: searchParams.get("to") ?? "",
    sort: (searchParams.get("sort") as "newest" | "oldest" | null) ?? "newest",
  };

  const workouts = useMemo(() => {
    const filtered = allWorkouts.filter((workout) => {
      const typeMatches = filters.type === "All" || workout.workout_type === filters.type;
      const fromMatches = !filters.from || workout.performed_date >= filters.from;
      const toMatches = !filters.to || workout.performed_date <= filters.to;
      return typeMatches && fromMatches && toMatches;
    });

    return filters.sort === "oldest" ? [...filtered].reverse() : filtered;
  }, [allWorkouts, filters.from, filters.sort, filters.to, filters.type]);

  const calendarMonth = useMemo(
    () => buildCalendarMonth(allWorkouts, filters.from ? filters.from.slice(0, 7) : undefined, profile.timezone),
    [allWorkouts, filters.from, profile.timezone],
  );
  const totalMinutes = workouts.reduce((total, workout) => total + (workout.duration_minutes ?? 0), 0);

  if (loading) {
    return (
      <Panel>
        <p className="text-sm text-muted-foreground">Loading workout records...</p>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Workout Log"
        title="Every session, one searchable record"
        description="Filter by type, range, and chronology while keeping the logging flow simple and fast."
      />

      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Panel className="space-y-5" subdued>
          <h2 className="font-display text-xl text-white">Filters</h2>
          <form
            action={(formData) => {
              const query = new URLSearchParams();
              const type = String(formData.get("type") ?? "All");
              const from = String(formData.get("from") ?? "");
              const to = String(formData.get("to") ?? "");
              const sort = String(formData.get("sort") ?? "newest");

              if (type && type !== "All") query.set("type", type);
              if (from) query.set("from", from);
              if (to) query.set("to", to);
              if (sort) query.set("sort", sort);

              router.replace(`/workouts${query.toString() ? `?${query.toString()}` : ""}`);
            }}
            className="grid gap-4"
          >
            <label className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Workout Type</span>
              <select
                className="rounded-xl border border-white/8 bg-surface-low px-4 py-3 text-sm text-white"
                defaultValue={filters.type}
                name="type"
              >
                <option value="All">All</option>
                {WORKOUT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">From</span>
              <input
                className="rounded-xl border border-white/8 bg-surface-low px-4 py-3 text-sm text-white"
                defaultValue={filters.from}
                name="from"
                type="date"
              />
            </label>
            <label className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">To</span>
              <input
                className="rounded-xl border border-white/8 bg-surface-low px-4 py-3 text-sm text-white"
                defaultValue={filters.to}
                name="to"
                type="date"
              />
            </label>
            <label className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Sort</span>
              <select
                className="rounded-xl border border-white/8 bg-surface-low px-4 py-3 text-sm text-white"
                defaultValue={filters.sort}
                name="sort"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </label>
            <button
              className="rounded-xl bg-primary px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] text-black"
              type="submit"
            >
              Apply Filters
            </button>
          </form>
          <MonthCalendar basePath="/calendar" month={calendarMonth} />
        </Panel>

        <Panel className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-surface-low/80 p-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Filtered Workouts</p>
              <p className="mt-3 font-display text-3xl text-white">{workouts.length}</p>
            </div>
            <div className="rounded-xl bg-surface-low/80 p-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Total Minutes</p>
              <p className="mt-3 font-display text-3xl text-white">{totalMinutes}</p>
            </div>
            <div className="rounded-xl bg-surface-low/80 p-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Primary Type</p>
              <p className="mt-3 font-display text-3xl text-white">{filters.type}</p>
            </div>
          </div>

          {workouts.length === 0 ? (
            <EmptyState
              actionHref="/workouts/new"
              actionLabel="Log Your First Session"
              description="No workouts match the current filter set."
              title="No sessions found"
            />
          ) : (
            <div className="space-y-3">
              {workouts.map((workout) => (
                <div className="rounded-xl bg-surface-low/80 px-5 py-5" key={workout.id}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-3">
                      <div>
                        <p className="font-display text-xl text-white">
                          {workout.workout_type === "Custom" ? workout.custom_name : workout.workout_type}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {formatDisplayDate(workout.performed_date)} at {workout.performed_time.slice(0, 5)}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <StatusPill label={workout.workout_type} />
                        {workout.duration_minutes ? (
                          <StatusPill label={`${workout.duration_minutes} minutes`} tone="success" />
                        ) : null}
                      </div>
                      {workout.notes ? (
                        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{workout.notes}</p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
                        href={`/workouts/${workout.id}/edit`}
                      >
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">Edit workout</span>
                      </Link>
                      <DeleteWorkoutButton workoutId={workout.id} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </section>
    </div>
  );
}

export default function WorkoutsPage() {
  return (
    <Suspense
      fallback={
        <Panel>
          <p className="text-sm text-muted-foreground">Loading workouts...</p>
        </Panel>
      }
    >
      <WorkoutsPageContent />
    </Suspense>
  );
}
