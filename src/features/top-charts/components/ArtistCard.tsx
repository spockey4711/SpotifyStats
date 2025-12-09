import { Card } from '@/components/ui/card';
import { ImageWithFallback } from '@/shared/components/ImageWithFallback';
import type { SpotifyArtist } from '@/types';

interface ArtistCardProps {
  artist: SpotifyArtist;
  rank: number;
}

export function ArtistCard({ artist, rank }: ArtistCardProps) {
  const artistImage = artist.images?.[0]?.url;
  const genres = artist.genres?.slice(0, 3).join(', ') || 'No genres';
  const followers = artist.followers?.total.toLocaleString() || '0';

  return (
    <Card className="p-4 hover:bg-accent/50 transition-colors">
      <a
        href={artist.external_urls.spotify}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative mb-4">
          <span className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm text-foreground font-bold text-lg px-3 py-1 rounded-full z-10">
            #{rank}
          </span>
          <ImageWithFallback
            src={artistImage}
            alt={artist.name}
            size={200}
            className="w-full aspect-square"
          />
        </div>

        <h3 className="font-semibold text-lg truncate mb-1">{artist.name}</h3>
        <p className="text-sm text-muted-foreground truncate mb-1">{genres}</p>
        <p className="text-xs text-muted-foreground">{followers} followers</p>
      </a>
    </Card>
  );
}
