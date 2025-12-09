import { useCurrentlyPlaying } from '@/features/now-playing/hooks/useCurrentlyPlaying';
import { NowPlayingCard } from '@/features/now-playing/components/NowPlayingCard';
import { LoadingSpinner } from '@/shared/components/LoadingSpinner';
import { Card, CardContent } from '@/components/ui/card';

export function NowPlayingWidget() {
  const { data, isLoading } = useCurrentlyPlaying();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6 flex justify-center">
          <LoadingSpinner />
        </CardContent>
      </Card>
    );
  }

  return <NowPlayingCard track={data?.item || null} isPlaying={data?.is_playing || false} />;
}
