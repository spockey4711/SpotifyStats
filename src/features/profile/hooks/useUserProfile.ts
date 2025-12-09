import { useQuery } from '@tanstack/react-query';
import { spotifyApi } from '@/services/spotifyApi';

export function useUserProfile() {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: () => spotifyApi.getUserProfile(),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    gcTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}
