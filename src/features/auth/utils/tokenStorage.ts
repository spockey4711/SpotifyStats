import type { AuthTokens } from '@/types';

const TOKEN_KEY = 'spotify_auth_tokens';
const PKCE_KEY = 'spotify_pkce_state';

export function saveTokens(tokens: AuthTokens): void {
  const expiresAt = Date.now() + tokens.expires_in * 1000;
  const tokensWithExpiry = { ...tokens, expires_at: expiresAt };
  localStorage.setItem(TOKEN_KEY, JSON.stringify(tokensWithExpiry));
}

export function getTokens(): AuthTokens | null {
  const stored = localStorage.getItem(TOKEN_KEY);
  if (!stored) return null;

  try {
    const tokens = JSON.parse(stored) as AuthTokens;
    return tokens;
  } catch {
    clearTokens();
    return null;
  }
}

export function clearTokens(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function isTokenExpired(expiresAt: number): boolean {
  const bufferTime = 60 * 1000; // 1 minute buffer
  return Date.now() >= expiresAt - bufferTime;
}

export function savePKCEState(codeVerifier: string, state: string): void {
  const pkceState = { codeVerifier, state };
  sessionStorage.setItem(PKCE_KEY, JSON.stringify(pkceState));
}

export function getPKCEState(): { codeVerifier: string; state: string } | null {
  const stored = sessionStorage.getItem(PKCE_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as { codeVerifier: string; state: string };
  } catch {
    clearPKCEState();
    return null;
  }
}

export function clearPKCEState(): void {
  sessionStorage.removeItem(PKCE_KEY);
}
