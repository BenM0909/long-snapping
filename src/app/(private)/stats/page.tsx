"use client";

import { useMemo } from "react";

import { buildDashboardData } from "@/lib/analytics";
import { TrainingVolumeChart } from "@/components/charts/training-volume-chart";
import { WorkoutDistributionChart } from "@/components/charts/workout-distribution-chart";
import { PageHeader } from "@/components/layout/page-header";
import { useAppData } from "@/components/providers/app-data-provider";
import { Panel } from "@/components/ui/panel";

function StatBlock({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-surface-low/80 p-5">
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
      <p className="mt-3 font-display text-3xl text-white">{value}</p>
    </div>
  );
}

export default function StatsPage() {
  const { loading, profile, workouts } = useAppData();
  const dashboard = useMemo(
    () => buildDashboardData(profile, workouts, profile.timezone),
    [profile, workouts],
  );

  if (loading) {
    return (
      <Panel>
        <p className="text-sm text-muted-foreground">Loading stats...</p>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Stats"
        title="Consistency, volume, and training intelligence"
        description="Use the weekly and monthly summaries to see whether the workload is actually supporting your D1 target."
      />

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatBlock label="Total Workouts" value={String(dashboard.metrics.totalSessions)} />
        <StatBlock label="Current Streak" value={`${dashboard.metrics.currentStreak} days`} />
        <StatBlock label="Longest Streak" value={`${dashboard.metrics.longestStreak} days`} />
        <StatBlock label="Total Minutes" value={`${dashboard.metrics.totalMinutes}`} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel className="space-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Weekly Trend</p>
            <h2 className="mt-2 font-display text-2xl text-white">Last eight weeks</h2>
          </div>
          <TrainingVolumeChart data={dashboard.weeklyTrend} />
        </Panel>
        <Panel className="space-y-5" subdued>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Workout Mix</p>
            <h2 className="mt-2 font-display text-2xl text-white">Distribution by type</h2>
          </div>
          <WorkoutDistributionChart data={dashboard.workoutDistribution} />
          <p className="text-sm leading-6 text-muted-foreground">
            Most common workload category: <span className="text-white">{dashboard.metrics.mostCommonWorkoutType ?? "--"}</span>
          </p>
        </Panel>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Panel className="space-y-5" subdued>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Monthly Trend</p>
            <h2 className="mt-2 font-display text-2xl text-white">Last six months</h2>
          </div>
          <TrainingVolumeChart data={dashboard.monthlyTrend} />
        </Panel>
        <Panel className="space-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Training Summary</p>
            <h2 className="mt-2 font-display text-2xl text-white">Operational workload</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <StatBlock
              label="Weekly Minutes"
              value={`${dashboard.metrics.weeklyMinutes}`}
            />
            <StatBlock
              label="Monthly Minutes"
              value={`${dashboard.metrics.monthlyMinutes}`}
            />
            <StatBlock
              label="Most Common Type"
              value={dashboard.metrics.mostCommonWorkoutType ?? "--"}
            />
            <StatBlock
              label="Recent Sessions"
              value={String(dashboard.weeklyTrend.at(-1)?.sessions ?? 0)}
            />
          </div>
        </Panel>
      </section>
    </div>
  );
}
