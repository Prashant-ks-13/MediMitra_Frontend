import { createContext, useContext, useMemo, useState } from "react";
import { getSession, logout as logoutRequest } from "../api/authApi.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => getSession());

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: Boolean(session),
      setSession,
      logout: async () => {
        await logoutRequest();
        setSession(null);
      },
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
