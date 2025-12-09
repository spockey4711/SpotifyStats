import { Card, CardContent } from '@/components/ui/card';
import { ImageWithFallback } from '@/shared/components/ImageWithFallback';
import { formatDuration } from '@/utils/formatDuration';
import type { SpotifyTrack } from '@/types';

interface NowPlayingCardProps {
  track: SpotifyTrack | null;
  isPlaying: boolean;
}

export function NowPlayingCard({ track, isPlaying }: NowPlayingCardProps) {
  if (!track) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <svg
              className="w-16 h-16 text-muted-foreground mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
              />
            </svg>
            <h3 className="text-lg font-medium mb-1">Nothing playing</h3>
            <p className="text-sm text-muted-foreground">
              Start playing music on Spotify to see it here
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const albumImage = track.album.images[0]?.url;
  const artistNames = track.artists.map((a) => a.name).join(', ');

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <ImageWithFallback src={albumImage} alt={track.name} size={120} />
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-md">
                <div className="flex gap-1">
                  <div className="w-1 h-4 bg-spotify-green animate-pulse" />
                  <div className="w-1 h-6 bg-spotify-green animate-pulse delay-75" />
                  <div className="w-1 h-4 bg-spotify-green animate-pulse delay-150" />
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="mb-2">
              {isPlaying && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-spotify-green mb-2">
                  <span className="w-2 h-2 bg-spotify-green rounded-full animate-pulse" />
                  Now Playing
                </span>
              )}
            </div>

            <a
              href={track.external_urls.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <h3 className="text-xl font-bold mb-1 group-hover:text-spotify-green transition-colors truncate">
                {track.name}
              </h3>
              <p className="text-muted-foreground mb-1 truncate">{artistNames}</p>
              <p className="text-sm text-muted-foreground truncate">{track.album.name}</p>
            </a>

            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>{formatDuration(track.duration_ms)}</span>
              {track.popularity && (
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {track.popularity}% popular
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
