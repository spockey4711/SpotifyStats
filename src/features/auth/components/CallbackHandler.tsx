import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function CallbackHandler() {
  const [searchParams] = useSearchParams();
  const { handleCallback, authState } = useAuth();

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const error = searchParams.get('error');

    if (error) {
      console.error('Authentication error:', error);
      return;
    }

    if (code && state) {
      handleCallback(code, state);
    }
  }, [searchParams, handleCallback]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        {authState.isLoading ? (
          <>
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-spotify-green mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">Authenticating...</p>
          </>
        ) : authState.error ? (
          <div className="text-destructive">
            <p className="text-lg font-semibold mb-2">Authentication Failed</p>
            <p className="text-sm">{authState.error}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
