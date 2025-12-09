import { useQuery } from '@tanstack/react-query';
import { spotifyApi } from '@/services/spotifyApi';

export function useCurrentlyPlaying() {
  return useQuery({
    queryKey: ['currentlyPlaying'],
    queryFn: () => spotifyApi.getCurrentlyPlaying(),
    staleTime: 0, // Always fresh
    gcTime: 1000 * 60, // 1 minute
    refetchInterval: 30000, // Refresh every 30 seconds
    refetchIntervalInBackground: false, // Only when tab active
  });
}
