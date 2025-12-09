import { Link } from 'react-router-dom';
import { useTopTracks } from '@/features/top-charts/hooks/useTopTracks';
import { TrackList } from '@/features/top-charts/components/TrackList';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { TimeRange } from '@/types';

interface TopTracksPreviewProps {
  timeRange: TimeRange;
  limit?: number;
}

export function TopTracksPreview({ timeRange, limit = 5 }: TopTracksPreviewProps) {
  const { data, isLoading } = useTopTracks(timeRange, limit);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Top Tracks</CardTitle>
        <Link to="/top-charts">
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {data?.items && data.items.length > 0 ? (
          <TrackList tracks={data.items.slice(0, limit)} isLoading={isLoading} />
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No tracks found for this time period
          </p>
        )}
      </CardContent>
    </Card>
  );
}
