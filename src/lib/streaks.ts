import { differenceInCalendarDays, format } from "date-fns";

import { getDateSequence, getTodayInTimeZone, parseISODate, previousDate } from "@/lib/date";
import type { DashboardMetrics, Workout } from "@/lib/types";

function uniqueCompletedDates(workouts: Workout[]) {
  return [...new Set(workouts.map((workout) => workout.performed_date))].sort();
}

export function calculateStreaks(workouts: Workout[], timeZone: string) {
  const completedDates = uniqueCompletedDates(workouts);
  const completedSet = new Set(completedDates);
  const today = getTodayInTimeZone(timeZone);
  const todayCompleted = completedSet.has(today);

  let currentStreak = 0;
  if (todayCompleted) {
    let cursor = today;
    while (completedSet.has(cursor)) {
      currentStreak += 1;
      cursor = previousDate(cursor);
    }
  }

  let longestStreak = 0;
  let streakCursor = 0;

  completedDates.forEach((date, index) => {
    if (index === 0) {
      streakCursor = 1;
      longestStreak = 1;
      return;
    }

    const previous = completedDates[index - 1];
    const difference = differenceInCalendarDays(parseISODate(date), parseISODate(previous));
    streakCursor = difference === 1 ? streakCursor + 1 : 1;
    longestStreak = Math.max(longestStreak, streakCursor);
  });

  let lastMissedDay: string | null = null;
  if (completedDates.length > 0) {
    const range = getDateSequence(completedDates[0], today);
    for (const date of range) {
      if (!completedSet.has(date)) {
        lastMissedDay = date;
      }
    }
  }

  return {
    completedDates,
    completedSet,
    today,
    todayCompleted,
    currentStreak,
    longestStreak,
    lastMissedDay,
  };
}

export function calculateSummaryMetrics(
  workouts: Workout[],
  timeZone: string,
  weeklyMinutes: number,
  monthlyMinutes: number,
): Pick<
  DashboardMetrics,
  | "currentStreak"
  | "longestStreak"
  | "todayCompleted"
  | "lastMissedDay"
  | "totalSessions"
  | "totalMinutes"
  | "weeklyMinutes"
  | "monthlyMinutes"
> {
  const streaks = calculateStreaks(workouts, timeZone);
  const totalMinutes = workouts.reduce(
    (total, workout) => total + (workout.duration_minutes ?? 0),
    0,
  );

  return {
    currentStreak: streaks.currentStreak,
    longestStreak: streaks.longestStreak,
    todayCompleted: streaks.todayCompleted,
    lastMissedDay: streaks.lastMissedDay,
    totalSessions: workouts.length,
    totalMinutes,
    weeklyMinutes,
    monthlyMinutes,
  };
}

export function getMostRecentMissedCopy(value: string | null) {
  if (!value) {
    return "No missed days on record";
  }

  return format(parseISODate(value), "MMM d, yyyy");
}

