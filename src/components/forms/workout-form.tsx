"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAppData } from "@/components/providers/app-data-provider";
import { Button } from "@/components/ui/button";
import { InputField, SelectField, TextareaField } from "@/components/ui/field";
import { WORKOUT_TYPES } from "@/lib/constants";
import { formatDisplayTime } from "@/lib/date";
import type { Workout } from "@/lib/types";

function toTimeInput(value: string | undefined) {
  if (!value) {
    return "";
  }

  return value.slice(0, 5);
}

export function WorkoutForm({
  workout,
}: {
  workout?: Workout | null;
}) {
  const router = useRouter();
  const { saveWorkout } = useAppData();
  const [workoutType, setWorkoutType] = useState<Workout["workout_type"]>(
    workout?.workout_type ?? "Long Snapping Practice",
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const isCustom = workoutType === "Custom";

  async function handleSubmit(formData: FormData) {
    const customName = String(formData.get("customName") ?? "").trim();
    const performedDate = String(formData.get("performedDate") ?? "").trim();
    const performedTime = String(formData.get("performedTime") ?? "").trim();

    if (!performedDate || !performedTime) {
      setError("Date and time are required.");
      return;
    }

    if (workoutType === "Custom" && !customName) {
      setError("Custom workout name is required.");
      return;
    }

    const toNumber = (value: FormDataEntryValue | null) => {
      const nextValue = String(value ?? "").trim();
      return nextValue === "" ? null : Number(nextValue);
    };

    setPending(true);
    setError(null);

    try {
      await saveWorkout(
        {
          workoutType,
          customName: customName || null,
          performedDate,
          performedTime: performedTime.length === 5 ? `${performedTime}:00` : performedTime,
          durationMinutes: toNumber(formData.get("durationMinutes")),
          notes: String(formData.get("notes") ?? "").trim() || null,
        },
        workout?.id,
      );

      router.push("/workouts");
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Unable to save workout.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        <SelectField
          defaultValue={workoutType}
          label="Workout Type"
          name="workoutType"
          onChange={(event) => setWorkoutType(event.target.value as Workout["workout_type"])}
        >
          {WORKOUT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </SelectField>

        <InputField
          defaultValue={workout?.custom_name ?? ""}
          label="Custom Name"
          name="customName"
          placeholder="Special teams film, mobility reset..."
          required={isCustom}
        />

        <InputField
          defaultValue={workout?.performed_date ?? ""}
          label="Date"
          name="performedDate"
          type="date"
        />

        <InputField
          defaultValue={toTimeInput(workout?.performed_time)}
          label="Time"
          name="performedTime"
          type="time"
        />

        <InputField
          defaultValue={workout?.duration_minutes ?? undefined}
          label="Duration (Minutes)"
          min={0}
          name="durationMinutes"
          placeholder="45"
          type="number"
        />
      </div>

      <TextareaField
        defaultValue={workout?.notes ?? ""}
        hint={workout ? `Previous session logged at ${formatDisplayTime(workout.performed_time)}` : undefined}
        label="Notes"
        name="notes"
        placeholder="Session emphasis, takeaways, mechanics, anything worth reviewing."
      />

      {error ? <p className="text-sm text-secondary">{error}</p> : null}

      <div className="flex flex-wrap gap-3">
        <Button disabled={pending} type="submit">
          {pending ? (workout ? "Updating" : "Saving") : workout ? "Update Workout" : "Save Workout"}
        </Button>
      </div>
    </form>
  );
}
