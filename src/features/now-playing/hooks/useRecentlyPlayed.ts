import { useQuery } from '@tanstack/react-query';
import { spotifyApi } from '@/services/spotifyApi';

export function useRecentlyPlayed(limit = 20) {
  return useQuery({
    queryKey: ['recentlyPlayed', limit],
    queryFn: () => spotifyApi.getRecentlyPlayed(limit),
    staleTime: 1000 * 60, // 1 minute
    gcTime: 1000 * 60 * 5, // 5 minutes
    refetchInterval: 60000, // Refresh every minute
    refetchIntervalInBackground: false,
  });
}
