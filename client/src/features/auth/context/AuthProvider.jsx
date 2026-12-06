import { useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "./AuthContext";
import { loginUser, getCurrentUser } from "../api/auth.api";
import { getToken, setToken, removeToken } from "../utils/token";
import api from "../../../lib/axios";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const queryClient = useQueryClient();

  const logout = useCallback(() => {
    removeToken();
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error.response?.status === 401 &&
          getToken() &&
          error.config?.url !== "/auth/login"
        ) {
          logout();
        }

        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, [logout]);

  useEffect(() => {
    let cancelled = false;

    const initializeAuth = async () => {
      try {
        if (!getToken()) return;

        const currentUser = await getCurrentUser();

        if (!cancelled && getToken()) {
          setUser(currentUser);
        }
      } catch {
        if (!cancelled) {
          logout();
        }
      } finally {
        if (!cancelled) {
          setIsInitializing(false);
        }
      }
    };

    initializeAuth();

    return () => {
      cancelled = true;
    };
  }, [logout]);

  const login = async (credentials) => {
    const data = await loginUser(credentials);

    queryClient.clear();
    setToken(data.token);
    setUser(data.user);

    return data.user;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isInitializing,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;