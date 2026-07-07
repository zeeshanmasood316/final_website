// ============================================================
// AUTH HOOK - CineFest
// ============================================================
// Manages user authentication state
// Uses localStorage to persist login session
// Pakistani calling code: +92
// ---------------------------------------------------------------

import { useState, useEffect, useCallback } from 'react';

interface AuthUser {
  phone: string;
  name: string;
}

export function useAuth() {
  // User state - null means not logged in
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const stored = localStorage.getItem('cinefest_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('cinefest_user');
      }
    }
    setIsLoading(false);
  }, []);

  /** Login with phone number */
  const login = useCallback((phone: string, name: string = '') => {
    // Ensure Pakistani format
    const formattedPhone = phone.startsWith('+') ? phone : `+92${phone}`;
    const userData: AuthUser = { phone: formattedPhone, name: name || 'User' };
    setUser(userData);
    localStorage.setItem('cinefest_user', JSON.stringify(userData));
    return userData;
  }, []);

  /** Logout and clear session */
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('cinefest_user');
  }, []);

  /** Check if user is logged in */
  const isLoggedIn = !!user;

  return { user, isLoggedIn, isLoading, login, logout };
}
