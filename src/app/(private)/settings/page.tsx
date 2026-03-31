"use client";

import { useMemo } from "react";

import { SettingsForm } from "@/components/forms/settings-form";
import { PageHeader } from "@/components/layout/page-header";
import { useAppData } from "@/components/providers/app-data-provider";
import { Panel } from "@/components/ui/panel";

export default function SettingsPage() {
  const { loading, profile, workouts } = useAppData();
  const customNames = useMemo(
    () =>
      [
        ...new Set(
          workouts
            .map((workout) => workout.custom_name)
            .filter((value): value is string => Boolean(value)),
        ),
      ],
    [workouts],
  );

  if (loading) {
    return (
      <Panel>
        <p className="text-sm text-muted-foreground">Loading settings...</p>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Settings"
        title="Personal operating parameters"
        description="Keep the timezone, mission statement, and streak definition aligned with how you actually train."
      />

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel className="space-y-5" subdued>
          <h2 className="font-display text-xl text-white">Current configuration</h2>
          <div className="space-y-4 text-sm leading-6 text-muted-foreground">
            <div className="rounded-xl bg-surface-low/80 p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Timezone</p>
              <p className="mt-3 text-white">{profile.timezone}</p>
            </div>
            <div className="rounded-xl bg-surface-low/80 p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Custom workout labels</p>
              <p className="mt-3 text-white">
                {customNames.length > 0 ? customNames.join(", ") : "No custom workout names yet."}
              </p>
            </div>
          </div>
        </Panel>
        <Panel>
          <SettingsForm profile={profile} />
        </Panel>
      </section>
    </div>
  );
}
