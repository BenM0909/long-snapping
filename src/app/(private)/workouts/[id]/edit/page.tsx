"use client";

import { useParams } from "next/navigation";

import { WorkoutForm } from "@/components/forms/workout-form";
import { PageHeader } from "@/components/layout/page-header";
import { useAppData } from "@/components/providers/app-data-provider";
import { Panel } from "@/components/ui/panel";

export default function EditWorkoutPage() {
  const params = useParams<{ id: string }>();
  const { loading, workouts } = useAppData();
  const workout = workouts.find((entry) => entry.id === params.id) ?? null;

  if (loading) {
    return (
      <Panel>
        <p className="text-sm text-muted-foreground">Loading workout...</p>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Adjust Session"
        title="Edit workout"
        description="Update the log details without changing the structure of your training record."
      />
      <Panel>
        <WorkoutForm workout={workout} />
      </Panel>
    </div>
  );
}
