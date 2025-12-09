export const SPOTIFY_API_BASE_URL = 'https://api.spotify.com/v1';
export const SPOTIFY_AUTH_URL = 'https://accounts.spotify.com/authorize';
export const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';

export const SPOTIFY_SCOPES = [
  'user-read-private',
  'user-read-email',
  'user-top-read',
  'user-read-currently-playing',
  'user-read-recently-played',
  'user-read-playback-state',
];

export const getSpotifyConfig = () => {
  const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_REDIRECT_URI;

  if (!clientId) {
    throw new Error(
      'VITE_SPOTIFY_CLIENT_ID is not defined in environment variables'
    );
  }

  if (!redirectUri) {
    throw new Error('VITE_REDIRECT_URI is not defined in environment variables');
  }

  return {
    clientId,
    redirectUri,
  };
};

export const SPOTIFY_CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID || '';
export const SPOTIFY_REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI || '';
