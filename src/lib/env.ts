import { DEFAULT_TIMEZONE } from "@/lib/constants";

export const env = {
  firebaseApiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  firebaseAuthDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  firebaseProjectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  firebaseStorageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  firebaseMessagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  firebaseAppId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  fallbackTimezone: process.env.NEXT_PUBLIC_APP_TIMEZONE ?? DEFAULT_TIMEZONE,
};

export const hasFirebaseEnv =
  Boolean(env.firebaseApiKey) &&
  Boolean(env.firebaseAuthDomain) &&
  Boolean(env.firebaseProjectId) &&
  Boolean(env.firebaseStorageBucket) &&
  Boolean(env.firebaseMessagingSenderId) &&
  Boolean(env.firebaseAppId);
