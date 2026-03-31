"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";

import { useAppData } from "@/components/providers/app-data-provider";

export function DeleteWorkoutButton({ workoutId }: { workoutId: string }) {
  const { removeWorkout } = useAppData();
  const [pending, startTransition] = useTransition();

  return (
    <button
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-muted-foreground hover:bg-secondary/12 hover:text-secondary disabled:opacity-40"
      disabled={pending}
      onClick={() => startTransition(() => void removeWorkout(workoutId))}
      type="button"
    >
      <Trash2 className="h-4 w-4" />
      <span className="sr-only">Delete workout</span>
    </button>
  );
}
