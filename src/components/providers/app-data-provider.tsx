"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
} from "firebase/firestore";

import { SITE_MISSION } from "@/lib/constants";
import { hasFirebaseEnv } from "@/lib/env";
import { firebaseDb } from "@/lib/firebase/client";
import { sampleProfile, sampleWorkouts } from "@/lib/sample-data";
import type { Profile, Workout, WorkoutType } from "@/lib/types";
import { useFirebaseAuth } from "@/components/providers/firebase-auth-provider";

type WorkoutInput = {
  workoutType: WorkoutType;
  customName: string | null;
  performedDate: string;
  performedTime: string;
  durationMinutes: number | null;
  notes: string | null;
};

type AppDataContextValue = {
  profile: Profile;
  workouts: Workout[];
  loading: boolean;
  previewMode: boolean;
  saveWorkout: (input: WorkoutInput, workoutId?: string) => Promise<void>;
  removeWorkout: (workoutId: string) => Promise<void>;
  saveProfile: (input: {
    displayName: string;
    timezone: string;
    goalStatement: string;
    streakDefinition: string;
  }) => Promise<void>;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

function mapWorkoutDocument(id: string, data: Record<string, unknown>): Workout {
  return {
    id,
    user_id: String(data.userId ?? ""),
    workout_type: data.workoutType as WorkoutType,
    custom_name: (data.customName as string | null) ?? null,
    performed_date: String(data.performedDate ?? ""),
    performed_time: String(data.performedTime ?? ""),
    duration_minutes:
      typeof data.durationMinutes === "number" ? data.durationMinutes : null,
    notes: (data.notes as string | null) ?? null,
    created_at: String(data.createdAt ?? ""),
    updated_at: String(data.updatedAt ?? ""),
  };
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading, previewMode } = useFirebaseAuth();
  const [profile, setProfile] = useState<Profile>(sampleProfile);
  const [workouts, setWorkouts] = useState<Workout[]>(sampleWorkouts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (previewMode || !hasFirebaseEnv || !firebaseDb) {
      setProfile(sampleProfile);
      setWorkouts(sampleWorkouts);
      setLoading(false);
      return;
    }

    if (authLoading) {
      return;
    }

    if (!user) {
      setProfile(sampleProfile);
      setWorkouts([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const profileRef = doc(firebaseDb, "profiles", user.uid);
    const workoutsQuery = query(
      collection(firebaseDb, "workouts"),
      where("userId", "==", user.uid),
    );

    setDoc(
      profileRef,
      {
        email: user.email ?? "",
        displayName: user.displayName ?? "Ben",
        timezone: sampleProfile.timezone,
        goalStatement: SITE_MISSION,
        streakActivityDefinition:
          "A day counts when at least one meaningful workout or training session is logged.",
        createdAt: new Date().toISOString(),
      },
      { merge: true },
    ).catch(() => undefined);

    const unsubProfile = onSnapshot(profileRef, (snapshot) => {
      const data = snapshot.data() as Record<string, unknown> | undefined;
      setProfile({
        id: user.uid,
        email: user.email ?? "",
        display_name: (data?.displayName as string | null) ?? "Ben",
        timezone: (data?.timezone as string) ?? sampleProfile.timezone,
        goal_statement: (data?.goalStatement as string | null) ?? SITE_MISSION,
        streak_activity_definition:
          (data?.streakActivityDefinition as string | null) ??
          "A day counts when at least one meaningful workout or training session is logged.",
        created_at: (data?.createdAt as string) ?? new Date().toISOString(),
      });
    });

    const unsubWorkouts = onSnapshot(workoutsQuery, (snapshot) => {
      setWorkouts(
        snapshot.docs
          .map((workoutDoc) =>
            mapWorkoutDocument(workoutDoc.id, workoutDoc.data() as Record<string, unknown>),
          )
          .sort((left, right) => {
            const leftKey = `${left.performed_date}T${left.performed_time}`;
            const rightKey = `${right.performed_date}T${right.performed_time}`;
            return rightKey.localeCompare(leftKey);
          }),
      );
      setLoading(false);
    });

    return () => {
      unsubProfile();
      unsubWorkouts();
    };
  }, [authLoading, previewMode, user]);

  const saveWorkout = useCallback<AppDataContextValue["saveWorkout"]>(
    async (input, workoutId) => {
      if (!firebaseDb || !user) {
        return;
      }

      const nextRef = workoutId
        ? doc(firebaseDb, "workouts", workoutId)
        : doc(collection(firebaseDb, "workouts"));
      const timestamp = new Date().toISOString();
      const workoutPayload: Record<string, unknown> = {
        userId: user.uid,
        workoutType: input.workoutType,
        customName: input.workoutType === "Custom" ? input.customName : null,
        performedDate: input.performedDate,
        performedTime: input.performedTime,
        durationMinutes: input.durationMinutes,
        notes: input.notes,
        updatedAt: timestamp,
      };

      if (!workoutId) {
        workoutPayload.createdAt = timestamp;
      }

      await setDoc(nextRef, workoutPayload, { merge: true });
    },
    [user],
  );

  const removeWorkout = useCallback<AppDataContextValue["removeWorkout"]>(
    async (workoutId) => {
      if (!firebaseDb || !user) {
        return;
      }

      await deleteDoc(doc(firebaseDb, "workouts", workoutId));
    },
    [user],
  );

  const saveProfile = useCallback<AppDataContextValue["saveProfile"]>(
    async (input) => {
      if (!firebaseDb || !user) {
        return;
      }

      await setDoc(
        doc(firebaseDb, "profiles", user.uid),
        {
          email: user.email ?? "",
          displayName: input.displayName || "Ben",
          timezone: input.timezone,
          goalStatement: input.goalStatement || SITE_MISSION,
          streakActivityDefinition: input.streakDefinition,
        },
        { merge: true },
      );
    },
    [user],
  );

  const value = useMemo<AppDataContextValue>(
    () => ({
      profile,
      workouts,
      loading,
      previewMode,
      saveWorkout,
      removeWorkout,
      saveProfile,
    }),
    [loading, previewMode, profile, removeWorkout, saveProfile, saveWorkout, workouts],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }

  return context;
}
