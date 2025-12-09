import { useQuery } from '@tanstack/react-query';
import { spotifyApi } from '@/services/spotifyApi';
import type { TimeRange } from '@/types';

export function useTopTracks(timeRange: TimeRange, limit = 50) {
  return useQuery({
    queryKey: ['topTracks', timeRange, limit],
    queryFn: () => spotifyApi.getTopTracks(timeRange, limit),
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}
