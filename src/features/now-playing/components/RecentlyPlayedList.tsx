import { Card } from '@/components/ui/card';
import { ImageWithFallback } from '@/shared/components/ImageWithFallback';
import { formatDuration } from '@/utils/formatDuration';
import type { PlayHistoryObject } from '@/types';

interface RecentlyPlayedListProps {
  items: PlayHistoryObject[];
}

export function RecentlyPlayedList({ items }: RecentlyPlayedListProps) {
  const formatPlayedAt = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) return `${diffDays}d ago`;
    if (diffHours > 0) return `${diffHours}h ago`;
    if (diffMins > 0) return `${diffMins}m ago`;
    return 'Just now';
  };

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const albumImage = item.track.album.images[2]?.url || item.track.album.images[0]?.url;
        const artistNames = item.track.artists.map((a) => a.name).join(', ');

        return (
          <Card key={`${item.track.id}-${item.played_at}`} className="p-3 hover:bg-accent/50 transition-colors">
            <a
              href={item.track.external_urls.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <ImageWithFallback src={albumImage} alt={item.track.name} size={48} />

              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate">{item.track.name}</h4>
                <p className="text-xs text-muted-foreground truncate">{artistNames}</p>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="text-xs text-muted-foreground">
                  {formatPlayedAt(item.played_at)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDuration(item.track.duration_ms)}
                </span>
              </div>
            </a>
          </Card>
        );
      })}
    </div>
  );
}
