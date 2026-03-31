import type { WORKOUT_TYPES } from "@/lib/constants";

export type WorkoutType = (typeof WORKOUT_TYPES)[number];

export type Profile = {
  id: string;
  email: string;
  display_name: string | null;
  timezone: string;
  goal_statement: string | null;
  streak_activity_definition: string | null;
  created_at: string;
};

export type Workout = {
  id: string;
  user_id: string;
  workout_type: WorkoutType;
  custom_name: string | null;
  performed_date: string;
  performed_time: string;
  duration_minutes: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type WorkoutFilters = {
  type?: string;
  from?: string;
  to?: string;
  sort?: "newest" | "oldest";
};

export type DashboardMetrics = {
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
  lastMissedDay: string | null;
  totalSessions: number;
  totalMinutes: number;
  weeklyMinutes: number;
  monthlyMinutes: number;
  mostCommonWorkoutType: string | null;
};

export type CalendarDayState = "complete" | "missed" | "future" | "idle";

export type CalendarDay = {
  date: string;
  dayOfMonth: number;
  state: CalendarDayState;
  workouts: Workout[];
  isToday: boolean;
  isCurrentMonth: boolean;
  isContinuationFromPrevious: boolean;
  isContinuationToNext: boolean;
};

export type TrendPoint = {
  label: string;
  minutes: number;
  sessions: number;
};

export type WorkoutDistributionPoint = {
  name: string;
  value: number;
};

export type CalendarMonthData = {
  label: string;
  previousMonth: string;
  nextMonth: string;
  days: CalendarDay[];
};

export type DashboardData = {
  profile: Profile;
  workouts: Workout[];
  recentWorkouts: Workout[];
  metrics: DashboardMetrics;
  trends: TrendPoint[];
  workoutDistribution: WorkoutDistributionPoint[];
  weeklyTrend: TrendPoint[];
  monthlyTrend: TrendPoint[];
  calendarPreview: CalendarMonthData;
};
