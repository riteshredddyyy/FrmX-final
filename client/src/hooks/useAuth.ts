import { useState, useEffect, useCallback } from "react";
import type { User, AuthContextType } from "@/types/auth";

const STORAGE_KEY = "frmx_user";

export function useAuth(): AuthContextType {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsedUser = JSON.parse(stored) as User;
        
        // Check if token is expired
        if (parsedUser.expiresAt && parsedUser.expiresAt < Date.now()) {
          localStorage.removeItem(STORAGE_KEY);
          setUserState(null);
        } else {
          setUserState(parsedUser);
        }
      }
    } catch (error) {
      console.error("Failed to load user from localStorage:", error);
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const setUser = useCallback((newUser: User | null) => {
    if (newUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      setUserState(newUser);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      setUserState(null);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUserState(null);
  }, []);

  const isTokenExpired = useCallback(() => {
    if (!user || !user.expiresAt) return false;
    return user.expiresAt < Date.now();
  }, [user]);

  return {
    user,
    loading,
    setUser,
    logout,
    isTokenExpired,
  };
}
