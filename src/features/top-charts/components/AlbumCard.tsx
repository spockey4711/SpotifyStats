import { Card } from '@/components/ui/card';
import { ImageWithFallback } from '@/shared/components/ImageWithFallback';
import type { SpotifyAlbum } from '@/types';

interface AlbumCardProps {
  album: SpotifyAlbum & { count: number };
  rank: number;
}

export function AlbumCard({ album, rank }: AlbumCardProps) {
  const albumImage = album.images[0]?.url;
  const artistNames = album.artists.map((a) => a.name).join(', ');
  const releaseYear = new Date(album.release_date).getFullYear();

  return (
    <Card className="p-4 hover:bg-accent/50 transition-colors">
      <a
        href={album.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative mb-4">
          <span className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm text-foreground font-bold text-lg px-3 py-1 rounded-full z-10">
            #{rank}
          </span>
          <ImageWithFallback
            src={albumImage}
            alt={album.name}
            size={200}
            className="w-full aspect-square"
          />
        </div>

        <h3 className="font-semibold text-lg truncate mb-1">{album.name}</h3>
        <p className="text-sm text-muted-foreground truncate mb-1">{artistNames}</p>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{releaseYear}</span>
          <span>{album.count} tracks played</span>
        </div>
      </a>
    </Card>
  );
}
