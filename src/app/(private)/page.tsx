"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, Gauge, Target } from "lucide-react";

import { TrainingVolumeChart } from "@/components/charts/training-volume-chart";
import { PageHeader } from "@/components/layout/page-header";
import { useAppData } from "@/components/providers/app-data-provider";
import { MonthCalendar } from "@/components/ui/month-calendar";
import { Panel } from "@/components/ui/panel";
import { StatusPill } from "@/components/ui/status-pill";
import { buildDashboardData } from "@/lib/analytics";
import { SITE_MISSION, SITE_TITLE } from "@/lib/constants";
import { formatDisplayDate } from "@/lib/date";

function MetricCard({
  label,
  value,
  detail,
  tone = "primary",
}: {
  label: string;
  value: string;
  detail?: string;
  tone?: "primary" | "secondary";
}) {
  return (
    <div className="rounded-xl bg-surface-low/80 p-5">
      <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{label}</p>
      <p className={`metric-glow mt-4 font-display text-4xl ${tone === "secondary" ? "text-secondary" : "text-white"}`}>
        {value}
      </p>
      {detail ? <p className="mt-2 text-sm text-muted-foreground">{detail}</p> : null}
    </div>
  );
}

export default function DashboardPage() {
  const { loading, profile, workouts } = useAppData();
  const dashboard = useMemo(
    () => buildDashboardData(profile, workouts, profile.timezone),
    [profile, workouts],
  );

  if (loading) {
    return (
      <Panel>
        <p className="text-sm text-muted-foreground">Loading dashboard telemetry...</p>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Command Center"
        title={SITE_TITLE}
        description="Daily accountability, workload control, and training clarity in one private operating surface."
      />

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel className="overflow-hidden">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <StatusPill
                  label={dashboard.metrics.todayCompleted ? "Today Completed" : "Today Open"}
                  tone={dashboard.metrics.todayCompleted ? "success" : "warning"}
                />
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  streak-critical
                </span>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-primary/70">Current Streak</p>
                <p className="metric-glow mt-4 font-display text-7xl font-semibold text-white md:text-8xl">
                  {dashboard.metrics.currentStreak}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  {dashboard.metrics.todayCompleted
                    ? "Today is secured. Keep the chain alive with at least one logged session every local calendar day."
                    : "No session logged for today yet. The streak remains at zero until today is completed."}
                </p>
              </div>
            </div>

            <div className="grid gap-4 self-end">
              <MetricCard
                detail="Highest uninterrupted run of completed training days."
                label="Longest Streak"
                value={`${dashboard.metrics.longestStreak} days`}
              />
              <MetricCard
                detail={
                  dashboard.metrics.lastMissedDay
                    ? `Last break: ${formatDisplayDate(dashboard.metrics.lastMissedDay)}`
                    : "No missed day recorded yet."
                }
                label="Last Missed Day"
                tone="secondary"
                value={
                  dashboard.metrics.lastMissedDay
                    ? formatDisplayDate(dashboard.metrics.lastMissedDay, "MMM d")
                    : "--"
                }
              />
            </div>
          </div>
        </Panel>

        <Panel className="space-y-5" subdued>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Mission</p>
              <h2 className="mt-3 font-display text-2xl text-white">{SITE_MISSION}</h2>
            </div>
            <Target className="h-6 w-6 text-primary" />
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            This system tracks one thing above all else: whether each day moved the goal forward.
            Speed of logging and clarity of training signals take priority over decoration.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard
              detail="Sessions logged across the entire record."
              label="Total Sessions"
              value={String(dashboard.metrics.totalSessions)}
            />
            <MetricCard
              detail="Minutes logged this week."
              label="Weekly Volume"
              value={`${dashboard.metrics.weeklyMinutes}m`}
            />
            <MetricCard
              detail="Minutes logged this month."
              label="Monthly Volume"
              value={`${dashboard.metrics.monthlyMinutes}m`}
            />
          </div>
        </Panel>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Panel className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Performance Trend</p>
              <h2 className="mt-2 font-display text-2xl text-white">Recent workload arc</h2>
            </div>
            <Gauge className="h-5 w-5 text-primary" />
          </div>
          <TrainingVolumeChart data={dashboard.trends} />
        </Panel>

        <Panel className="space-y-6" subdued>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Training Distribution</p>
            <h2 className="mt-2 font-display text-2xl text-white">Workload balance</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <MetricCard
              detail="Most common session category on the board."
              label="Primary Focus"
              value={dashboard.metrics.mostCommonWorkoutType ?? "--"}
            />
            <MetricCard
              detail="Sessions completed in the last 14 days."
              label="Recent Sessions"
              value={String(dashboard.trends.reduce((total, point) => total + point.sessions, 0))}
            />
            <MetricCard
              detail="Average minutes per logged session."
              label="Session Average"
              value={
                dashboard.metrics.totalSessions > 0
                  ? `${Math.round(dashboard.metrics.totalMinutes / dashboard.metrics.totalSessions)}m`
                  : "--"
              }
            />
            <MetricCard
              detail="How many sessions were logged this month."
              label="Monthly Sessions"
              value={String(dashboard.monthlyTrend.at(-1)?.sessions ?? 0)}
            />
          </div>
        </Panel>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
        <Panel className="space-y-5" subdued>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Consistency Map</p>
              <h2 className="mt-2 font-display text-2xl text-white">Calendar preview</h2>
            </div>
            <Link className="text-sm text-primary hover:text-white" href="/calendar">
              Full calendar
            </Link>
          </div>
          <MonthCalendar basePath="/calendar" month={dashboard.calendarPreview} />
        </Panel>

        <Panel className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Recent Work</p>
              <h2 className="mt-2 font-display text-2xl text-white">Last five sessions</h2>
            </div>
            <Link className="inline-flex items-center gap-2 text-sm text-primary hover:text-white" href="/workouts">
              See more
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {dashboard.recentWorkouts.map((workout) => (
              <div className="rounded-xl bg-surface-low/80 px-5 py-4" key={workout.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg text-white">
                      {workout.workout_type === "Custom" ? workout.custom_name : workout.workout_type}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatDisplayDate(workout.performed_date)} at {workout.performed_time.slice(0, 5)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {workout.duration_minutes ? <StatusPill label={`${workout.duration_minutes} min`} /> : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>
    </div>
  );
}
