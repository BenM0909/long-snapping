"use client";

import { WorkoutForm } from "@/components/forms/workout-form";
import { PageHeader } from "@/components/layout/page-header";
import { Panel } from "@/components/ui/panel";

export default function NewWorkoutPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Log Session"
        title="Capture the day fast"
        description="Log just enough detail to preserve the streak and expose training patterns over time."
      />
      <Panel>
        <WorkoutForm />
      </Panel>
    </div>
  );
}
