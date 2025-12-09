import {
  SPOTIFY_AUTH_URL,
  SPOTIFY_TOKEN_URL,
  SPOTIFY_SCOPES,
  SPOTIFY_CLIENT_ID,
  SPOTIFY_REDIRECT_URI,
} from '@/config/spotify';
import {
  generateCodeVerifier,
  generateCodeChallenge,
  generateRandomState,
} from '../utils/pkce';
import { savePKCEState, getPKCEState, clearPKCEState } from '../utils/tokenStorage';
import type { AuthTokens, SpotifyAuthResponse, SpotifyTokenRefreshResponse } from '@/types';

class SpotifyAuthService {
  private refreshPromise: Promise<AuthTokens> | null = null;

  async generateAuthUrl(): Promise<string> {
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = await generateCodeChallenge(codeVerifier);
    const state = generateRandomState();

    savePKCEState(codeVerifier, state);

    const params = new URLSearchParams({
      client_id: SPOTIFY_CLIENT_ID,
      response_type: 'code',
      redirect_uri: SPOTIFY_REDIRECT_URI,
      state,
      scope: SPOTIFY_SCOPES.join(' '),
      code_challenge_method: 'S256',
      code_challenge: codeChallenge,
    });

    return `${SPOTIFY_AUTH_URL}?${params.toString()}`;
  }

  async exchangeCodeForToken(code: string, state: string): Promise<AuthTokens> {
    const pkceState = getPKCEState();

    if (!pkceState) {
      throw new Error('PKCE state not found. Please try logging in again.');
    }

    if (pkceState.state !== state) {
      clearPKCEState();
      throw new Error('State mismatch. Possible CSRF attack.');
    }

    const params = new URLSearchParams({
      client_id: SPOTIFY_CLIENT_ID,
      grant_type: 'authorization_code',
      code,
      redirect_uri: SPOTIFY_REDIRECT_URI,
      code_verifier: pkceState.codeVerifier,
    });

    const response = await fetch(SPOTIFY_TOKEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Token exchange failed: ${error}`);
    }

    const data = (await response.json()) as SpotifyAuthResponse;

    clearPKCEState();

    const tokens: AuthTokens = {
      access_token: data.access_token,
      token_type: data.token_type,
      expires_in: data.expires_in,
      refresh_token: data.refresh_token || '',
      scope: data.scope,
      expires_at: Date.now() + data.expires_in * 1000,
    };

    return tokens;
  }

  async refreshAccessToken(refreshToken: string): Promise<AuthTokens> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.performTokenRefresh(refreshToken);

    try {
      const tokens = await this.refreshPromise;
      return tokens;
    } finally {
      this.refreshPromise = null;
    }
  }

  private async performTokenRefresh(refreshToken: string): Promise<AuthTokens> {
    const params = new URLSearchParams({
      client_id: SPOTIFY_CLIENT_ID,
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    });

    const response = await fetch(SPOTIFY_TOKEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Token refresh failed: ${error}`);
    }

    const data = (await response.json()) as SpotifyTokenRefreshResponse;

    const tokens: AuthTokens = {
      access_token: data.access_token,
      token_type: data.token_type,
      expires_in: data.expires_in,
      refresh_token: refreshToken,
      scope: data.scope,
      expires_at: Date.now() + data.expires_in * 1000,
    };

    return tokens;
  }
}

export const spotifyAuth = new SpotifyAuthService();
