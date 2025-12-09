import { Card } from '@/components/ui/card';
import { ImageWithFallback } from '@/shared/components/ImageWithFallback';
import { formatDuration } from '@/utils/formatDuration';
import type { SpotifyTrack } from '@/types';

interface TrackCardProps {
  track: SpotifyTrack;
  rank: number;
}

export function TrackCard({ track, rank }: TrackCardProps) {
  const albumImage = track.album.images[0]?.url;
  const artistNames = track.artists.map((a) => a.name).join(', ');

  return (
    <Card className="p-4 hover:bg-accent/50 transition-colors">
      <a
        href={track.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4"
      >
        <span className="text-2xl font-bold text-muted-foreground w-8 text-center">
          {rank}
        </span>

        <ImageWithFallback src={albumImage} alt={track.name} size={64} />

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{track.name}</h3>
          <p className="text-sm text-muted-foreground truncate">{artistNames}</p>
          <p className="text-xs text-muted-foreground">{track.album.name}</p>
        </div>

        <div className="text-sm text-muted-foreground">
          {formatDuration(track.duration_ms)}
        </div>
      </a>
    </Card>
  );
}
