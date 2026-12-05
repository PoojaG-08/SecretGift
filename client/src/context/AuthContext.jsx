import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('secretgift_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const persistAuth = useCallback((token, userData) => {
    if (token) {
      localStorage.setItem('secretgift_token', token);
    }
    if (userData) {
      localStorage.setItem('secretgift_user', JSON.stringify(userData));
      setUser(userData);
    }
  }, []);

  const clearAuth = useCallback(() => {
    localStorage.removeItem('secretgift_token');
    localStorage.removeItem('secretgift_user');
    setUser(null);
  }, []);

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('secretgift_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await authAPI.getMe();
        persistAuth(null, data.user);
      } catch {
        clearAuth();
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [persistAuth, clearAuth]);

  const register = async (formData) => {
    const { data } = await authAPI.register(formData);
    persistAuth(data.token, data.user);
    return data.user;
  };

  const login = async (formData) => {
    const { data } = await authAPI.login(formData);
    persistAuth(data.token, data.user);
    return data.user;
  };

  const updateProfile = async (formData) => {
    const { data } = await authAPI.updateProfile(formData);
    persistAuth(null, data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Ignore network errors on stateless logout
    } finally {
      clearAuth();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        register,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
