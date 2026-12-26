import { createContext, useContext } from "react";
import type { Session } from "@supabase/supabase-js";

export type Profile = {
  id: string;
  email: string;
  role: "owner" | "admin" | "customer";
  customer_id: number | null;
};

type AuthContextValue = {
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  passwordRecovery: boolean;
  clearPasswordRecovery: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
