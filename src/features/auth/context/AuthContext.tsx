import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { spotifyAuth } from '../services/spotifyAuth';
import { getTokens, saveTokens, clearTokens, isTokenExpired } from '../utils/tokenStorage';
import type { AuthState, AuthTokens } from '@/types';

interface AuthContextValue {
  authState: AuthState;
  login: () => void;
  logout: () => void;
  handleCallback: (code: string, state: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  const navigate = useNavigate();

  useEffect(() => {
    validateSession();
  }, []);

  const validateSession = () => {
    const tokens = getTokens();

    if (!tokens) {
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
      return;
    }

    if (isTokenExpired(tokens.expires_at)) {
      if (tokens.refresh_token) {
        refreshToken(tokens.refresh_token);
      } else {
        clearTokens();
        setAuthState({
          isAuthenticated: false,
          isLoading: false,
          error: 'Session expired. Please log in again.',
        });
      }
      return;
    }

    setAuthState({
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
  };

  const refreshToken = async (refreshToken: string) => {
    try {
      const newTokens = await spotifyAuth.refreshAccessToken(refreshToken);
      saveTokens(newTokens);
      setAuthState({
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      clearTokens();
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: 'Failed to refresh session. Please log in again.',
      });
    }
  };

  const login = async () => {
    try {
      const authUrl = await spotifyAuth.generateAuthUrl();
      window.location.href = authUrl;
    } catch (error) {
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      });
    }
  };

  const logout = () => {
    clearTokens();
    setAuthState({
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
    navigate('/login');
  };

  const handleCallback = async (code: string, state: string) => {
    setAuthState((prev) => ({ ...prev, isLoading: true }));

    try {
      const tokens: AuthTokens = await spotifyAuth.exchangeCodeForToken(code, state);
      saveTokens(tokens);
      setAuthState({
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
      navigate('/');
    } catch (error) {
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Authentication failed',
      });
      navigate('/login');
    }
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout, handleCallback }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
