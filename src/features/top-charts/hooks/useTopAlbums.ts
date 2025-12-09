import { useMemo } from 'react';
import { useTopTracks } from './useTopTracks';
import type { TimeRange, SpotifyAlbum } from '@/types';

interface AlbumWithCount extends SpotifyAlbum {
  count: number;
}

export function useTopAlbums(timeRange: TimeRange, limit = 50) {
  const { data: tracksData, ...rest } = useTopTracks(timeRange, 50);

  const albums = useMemo(() => {
    if (!tracksData?.items) return [];

    const albumMap = new Map<string, AlbumWithCount>();

    tracksData.items.forEach((track) => {
      const albumId = track.album.id;
      const existing = albumMap.get(albumId);

      if (existing) {
        existing.count++;
      } else {
        albumMap.set(albumId, {
          ...track.album,
          count: 1,
        });
      }
    });

    return Array.from(albumMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }, [tracksData, limit]);

  return {
    data: albums.length > 0 ? albums : undefined,
    ...rest,
  };
}
