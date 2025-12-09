import { SPOTIFY_API_BASE_URL } from '@/config/spotify';
import { getTokens, saveTokens, isTokenExpired } from '@/features/auth/utils/tokenStorage';
import { spotifyAuth } from '@/features/auth/services/spotifyAuth';
import { ApiError } from '@/types';
import type {
  TimeRange,
  TopTracksResponse,
  TopArtistsResponse,
  CurrentlyPlayingResponse,
  RecentlyPlayedResponse,
  SpotifyUser,
  AudioFeaturesResponse,
} from '@/types';

class SpotifyApiService {
  private baseUrl = SPOTIFY_API_BASE_URL;
  private refreshPromise: Promise<void> | null = null;

  private async ensureValidToken(): Promise<string> {
    const tokens = getTokens();

    if (!tokens) {
      throw new ApiError(401, 'No authentication tokens found');
    }

    if (isTokenExpired(tokens.expires_at) && tokens.refresh_token) {
      if (this.refreshPromise) {
        await this.refreshPromise;
      } else {
        this.refreshPromise = this.performTokenRefresh(tokens.refresh_token);
        await this.refreshPromise;
        this.refreshPromise = null;
      }

      const newTokens = getTokens();
      if (!newTokens) {
        throw new ApiError(401, 'Failed to refresh token');
      }
      return newTokens.access_token;
    }

    return tokens.access_token;
  }

  private async performTokenRefresh(refreshToken: string): Promise<void> {
    const newTokens = await spotifyAuth.refreshAccessToken(refreshToken);
    saveTokens(newTokens);
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit,
    retries = 3
  ): Promise<T> {
    const accessToken = await this.ensureValidToken();

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (response.status === 401 && retries > 0) {
      const tokens = getTokens();
      if (tokens?.refresh_token) {
        await this.performTokenRefresh(tokens.refresh_token);
        return this.request<T>(endpoint, options, retries - 1);
      }
    }

    if (response.status === 429) {
      const retryAfter = response.headers.get('Retry-After');
      const delay = retryAfter ? parseInt(retryAfter) * 1000 : 1000;
      throw new ApiError(429, `Rate limited. Retry after ${delay}ms`, 'RATE_LIMITED');
    }

    if (response.status === 204) {
      return null as T;
    }

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Request failed with status ${response.status}`;

      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error?.message || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }

      throw new ApiError(response.status, errorMessage);
    }

    return response.json();
  }

  async getTopTracks(timeRange: TimeRange = 'short_term', limit = 50): Promise<TopTracksResponse> {
    return this.request<TopTracksResponse>(
      `/me/top/tracks?time_range=${timeRange}&limit=${limit}`
    );
  }

  async getTopArtists(timeRange: TimeRange = 'short_term', limit = 50): Promise<TopArtistsResponse> {
    return this.request<TopArtistsResponse>(
      `/me/top/artists?time_range=${timeRange}&limit=${limit}`
    );
  }

  async getCurrentlyPlaying(): Promise<CurrentlyPlayingResponse | null> {
    try {
      return await this.request<CurrentlyPlayingResponse>('/me/player/currently-playing');
    } catch (error) {
      if (error instanceof ApiError && error.status === 204) {
        return null;
      }
      throw error;
    }
  }

  async getRecentlyPlayed(limit = 20): Promise<RecentlyPlayedResponse> {
    return this.request<RecentlyPlayedResponse>(
      `/me/player/recently-played?limit=${limit}`
    );
  }

  async getUserProfile(): Promise<SpotifyUser> {
    return this.request<SpotifyUser>('/me');
  }

  async getAudioFeatures(trackIds: string[]): Promise<AudioFeaturesResponse> {
    const ids = trackIds.join(',');
    return this.request<AudioFeaturesResponse>(`/audio-features?ids=${ids}`);
  }
}

export const spotifyApi = new SpotifyApiService();
