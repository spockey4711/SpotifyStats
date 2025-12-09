import { TrackCard } from './TrackCard';
import { Skeleton } from '@/components/ui/skeleton';
import type { SpotifyTrack } from '@/types';

interface TrackListProps {
  tracks: SpotifyTrack[];
  isLoading?: boolean;
}

export function TrackList({ tracks, isLoading }: TrackListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 10 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tracks.map((track, index) => (
        <TrackCard key={track.id} track={track} rank={index + 1} />
      ))}
    </div>
  );
}
