import { createContext, useCallback, useEffect, useMemo, useState } from "react";

import * as authApi from "../api/authApi";
import { clearSession, getSession, setSession } from "../utils/session";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const hydrate = useCallback(async () => {
    const session = getSession();
    if (!session?.access) {
      setLoading(false);
      return;
    }

    try {
      const profile = await authApi.me();
      setUser(profile);
    } catch {
      clearSession();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const login = useCallback(async (username, password) => {
    const payload = await authApi.login({ username, password });
    setSession({ access: payload.access, refresh: payload.refresh });
    setUser(payload.user);
    return payload.user;
  }, []);

  const register = useCallback(async (form) => {
    await authApi.register(form);
    return login(form.username, form.password);
  }, [login]);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      refreshProfile: hydrate,
    }),
    [user, loading, login, register, logout, hydrate]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
