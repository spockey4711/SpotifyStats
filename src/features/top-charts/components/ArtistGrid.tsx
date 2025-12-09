import { ArtistCard } from './ArtistCard';
import { Skeleton } from '@/components/ui/skeleton';
import type { SpotifyArtist } from '@/types';

interface ArtistGridProps {
  artists: SpotifyArtist[];
  isLoading?: boolean;
}

export function ArtistGrid({ artists, isLoading }: ArtistGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton key={i} className="h-80 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {artists.map((artist, index) => (
        <ArtistCard key={artist.id} artist={artist} rank={index + 1} />
      ))}
    </div>
  );
}
