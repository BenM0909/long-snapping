"use client";

import { useState } from "react";

import { useAppData } from "@/components/providers/app-data-provider";
import { Button } from "@/components/ui/button";
import { InputField, TextareaField } from "@/components/ui/field";
import type { Profile } from "@/lib/types";

export function SettingsForm({ profile }: { profile: Profile }) {
  const { saveProfile } = useAppData();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setMessage(null);

    try {
      await saveProfile({
        displayName: String(formData.get("displayName") ?? ""),
        timezone: String(formData.get("timezone") ?? ""),
        goalStatement: String(formData.get("goalStatement") ?? ""),
        streakDefinition: String(formData.get("streakDefinition") ?? ""),
      });
      setMessage("Settings updated.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to save settings.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <InputField
        defaultValue={profile.display_name ?? "Ben"}
        label="Display Name"
        name="displayName"
      />
      <InputField
        defaultValue={profile.timezone}
        hint="Use an IANA timezone, for example America/Phoenix."
        label="Timezone"
        name="timezone"
      />
      <TextareaField
        defaultValue={profile.goal_statement ?? ""}
        label="Mission"
        name="goalStatement"
      />
      <TextareaField
        defaultValue={profile.streak_activity_definition ?? ""}
        label="Streak Definition"
        name="streakDefinition"
      />
      {message ? (
        <p className={`text-sm ${message === "Settings updated." ? "text-success" : "text-secondary"}`}>
          {message}
        </p>
      ) : null}
      <Button disabled={pending} type="submit">
        {pending ? "Saving" : "Save Settings"}
      </Button>
    </form>
  );
}
