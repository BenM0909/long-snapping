export const SITE_TITLE = "Ben's Road to D1 Long Snapping";
export const SITE_MISSION = "Goal: Play Division 1 Football as a Long Snapper";

export const WORKOUT_TYPES = [
  "Long Snapping Practice",
  "Field Work",
  "Speed Work",
  "Weight Lifting",
  "Custom",
] as const;

export const DEFAULT_TIMEZONE = "America/Phoenix";

export const PAGE_LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/workouts", label: "Workouts" },
  { href: "/calendar", label: "Calendar" },
  { href: "/stats", label: "Stats" },
  { href: "/settings", label: "Settings" },
] as const;
