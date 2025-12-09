import { AlbumCard } from './AlbumCard';
import { Skeleton } from '@/components/ui/skeleton';
import type { SpotifyAlbum } from '@/types';

interface AlbumGridProps {
  albums: (SpotifyAlbum & { count: number })[];
  isLoading?: boolean;
}

export function AlbumGrid({ albums, isLoading }: AlbumGridProps) {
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
      {albums.map((album, index) => (
        <AlbumCard key={album.id} album={album} rank={index + 1} />
      ))}
    </div>
  );
}
