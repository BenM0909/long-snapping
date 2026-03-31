import {
  addDays,
  endOfWeek,
  format,
  isWithinInterval,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from "date-fns";

import { WORKOUT_TYPES } from "@/lib/constants";
import { getMonthWindow, getTodayInTimeZone, parseISODate, sameMonth } from "@/lib/date";
import { calculateStreaks, calculateSummaryMetrics } from "@/lib/streaks";
import type {
  CalendarMonthData,
  DashboardData,
  DashboardMetrics,
  TrendPoint,
  Workout,
  WorkoutDistributionPoint,
} from "@/lib/types";

function sumMinutes(workouts: Workout[]) {
  return workouts.reduce((total, workout) => total + (workout.duration_minutes ?? 0), 0);
}

function groupByDate(workouts: Workout[]) {
  return workouts.reduce<Record<string, Workout[]>>((accumulator, workout) => {
    accumulator[workout.performed_date] = accumulator[workout.performed_date] ?? [];
    accumulator[workout.performed_date].push(workout);
    return accumulator;
  }, {});
}

export function buildTrainingTrend(workouts: Workout[], timeZone: string): TrendPoint[] {
  const today = parseISODate(getTodayInTimeZone(timeZone));
  const grouped = groupByDate(workouts);

  return Array.from({ length: 14 }).map((_, index) => {
    const date = subDays(today, 13 - index);
    const key = format(date, "yyyy-MM-dd");
    const dayWorkouts = grouped[key] ?? [];

    return {
      label: format(date, "MMM d"),
      minutes: sumMinutes(dayWorkouts),
      sessions: dayWorkouts.length,
    };
  });
}

export function buildWeeklyTrend(workouts: Workout[], timeZone: string): TrendPoint[] {
  const today = parseISODate(getTodayInTimeZone(timeZone));

  return Array.from({ length: 8 }).map((_, index) => {
    const weekStart = startOfWeek(subWeeks(today, 7 - index), { weekStartsOn: 1 });
    const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
    const matching = workouts.filter((workout) =>
      isWithinInterval(parseISODate(workout.performed_date), {
        start: weekStart,
        end: weekEnd,
      }),
    );

    return {
      label: format(weekStart, "MMM d"),
      minutes: sumMinutes(matching),
      sessions: matching.length,
    };
  });
}

export function buildMonthlyTrend(workouts: Workout[], timeZone: string): TrendPoint[] {
  const today = parseISODate(getTodayInTimeZone(timeZone));

  return Array.from({ length: 6 }).map((_, index) => {
    const monthStart = startOfMonth(subMonths(today, 5 - index));
    const matching = workouts.filter((workout) =>
      format(parseISODate(workout.performed_date), "yyyy-MM") === format(monthStart, "yyyy-MM"),
    );

    return {
      label: format(monthStart, "MMM"),
      minutes: sumMinutes(matching),
      sessions: matching.length,
    };
  });
}

export function buildWorkoutDistribution(workouts: Workout[]): WorkoutDistributionPoint[] {
  return WORKOUT_TYPES.map((type) => ({
    name: type,
    value: workouts.filter((workout) => workout.workout_type === type).length,
  })).filter((entry) => entry.value > 0);
}

export function buildCalendarMonth(
  workouts: Workout[],
  month: string | undefined,
  timeZone: string,
): CalendarMonthData {
  const streaks = calculateStreaks(workouts, timeZone);
  const grouped = groupByDate(workouts);
  const { current, days, label, previousMonth, nextMonth } = getMonthWindow(month);

  return {
    label,
    previousMonth,
    nextMonth,
    days: days.map((date) => {
      const key = format(date, "yyyy-MM-dd");
      const isFuture = key > streaks.today;
      const hasWorkout = streaks.completedSet.has(key);
      const isToday = key === streaks.today;
      const isCurrentMonth = sameMonth(key, current);
      const previousKey = format(subDays(date, 1), "yyyy-MM-dd");
      const nextKey = format(addDays(date, 1), "yyyy-MM-dd");
      const beforeFirstWorkout =
        streaks.completedDates.length === 0 || key < streaks.completedDates[0];
      const state = isFuture
        ? "future"
        : hasWorkout
          ? "complete"
          : beforeFirstWorkout
            ? "idle"
            : "missed";

      return {
        date: key,
        dayOfMonth: Number(format(date, "d")),
        state,
        workouts: grouped[key] ?? [],
        isToday,
        isCurrentMonth,
        isContinuationFromPrevious: hasWorkout && streaks.completedSet.has(previousKey),
        isContinuationToNext: hasWorkout && streaks.completedSet.has(nextKey),
      };
    }),
  };
}

export function buildDashboardMetrics(
  workouts: Workout[],
  timeZone: string,
): DashboardMetrics {
  const weeklyThreshold = startOfWeek(parseISODate(getTodayInTimeZone(timeZone)), {
    weekStartsOn: 1,
  });
  const monthlyThreshold = startOfMonth(parseISODate(getTodayInTimeZone(timeZone)));

  const weeklyWorkouts = workouts.filter((workout) =>
    isWithinInterval(parseISODate(workout.performed_date), {
      start: weeklyThreshold,
      end: parseISODate(getTodayInTimeZone(timeZone)),
    }),
  );
  const monthlyWorkouts = workouts.filter((workout) =>
    isWithinInterval(parseISODate(workout.performed_date), {
      start: monthlyThreshold,
      end: parseISODate(getTodayInTimeZone(timeZone)),
    }),
  );

  const countsByType = buildWorkoutDistribution(workouts);
  const summary = calculateSummaryMetrics(
    workouts,
    timeZone,
    sumMinutes(weeklyWorkouts),
    sumMinutes(monthlyWorkouts),
  );

  return {
    ...summary,
    mostCommonWorkoutType:
      countsByType.sort((a, b) => b.value - a.value)[0]?.name ?? null,
  };
}

export function buildDashboardData(
  profile: DashboardData["profile"],
  workouts: Workout[],
  timeZone: string,
): Omit<DashboardData, "profile"> & { profile: DashboardData["profile"] } {
  const sorted = [...workouts].sort((left, right) => {
    const leftKey = `${left.performed_date}T${left.performed_time}`;
    const rightKey = `${right.performed_date}T${right.performed_time}`;
    return rightKey.localeCompare(leftKey);
  });

  return {
    profile,
    workouts: sorted,
    recentWorkouts: sorted.slice(0, 5),
    metrics: buildDashboardMetrics(sorted, timeZone),
    trends: buildTrainingTrend(sorted, timeZone),
    workoutDistribution: buildWorkoutDistribution(sorted),
    weeklyTrend: buildWeeklyTrend(sorted, timeZone),
    monthlyTrend: buildMonthlyTrend(sorted, timeZone),
    calendarPreview: buildCalendarMonth(sorted, undefined, timeZone),
  };
}
