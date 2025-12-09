import { useQuery } from '@tanstack/react-query';
import { spotifyApi } from '@/services/spotifyApi';
import type { TimeRange } from '@/types';

export function useTopArtists(timeRange: TimeRange, limit = 50) {
  return useQuery({
    queryKey: ['topArtists', timeRange, limit],
    queryFn: () => spotifyApi.getTopArtists(timeRange, limit),
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}
