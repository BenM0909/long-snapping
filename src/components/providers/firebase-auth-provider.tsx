"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";

import { hasFirebaseEnv } from "@/lib/env";
import { firebaseAuth } from "@/lib/firebase/client";

type FirebaseAuthContextValue = {
  user: User | null;
  loading: boolean;
  previewMode: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | null>(null);

export function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(hasFirebaseEnv);

  useEffect(() => {
    if (!hasFirebaseEnv || !firebaseAuth) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(firebaseAuth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
  }, []);

  const value = useMemo<FirebaseAuthContextValue>(
    () => ({
      user,
      loading,
      previewMode: !hasFirebaseEnv,
      async signIn(email, password) {
        if (!firebaseAuth) {
          return;
        }

        await signInWithEmailAndPassword(firebaseAuth, email, password);
      },
      async register(email, password) {
        if (!firebaseAuth) {
          return;
        }

        await createUserWithEmailAndPassword(firebaseAuth, email, password);
      },
      async logout() {
        if (!firebaseAuth) {
          return;
        }

        await signOut(firebaseAuth);
      },
    }),
    [loading, user],
  );

  return (
    <FirebaseAuthContext.Provider value={value}>
      {children}
    </FirebaseAuthContext.Provider>
  );
}

export function useFirebaseAuth() {
  const context = useContext(FirebaseAuthContext);
  if (!context) {
    throw new Error("useFirebaseAuth must be used inside FirebaseAuthProvider");
  }

  return context;
}

