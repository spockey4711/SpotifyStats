import { Link } from 'react-router-dom';
import { useTopArtists } from '@/features/top-charts/hooks/useTopArtists';
import { ArtistGrid } from '@/features/top-charts/components/ArtistGrid';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { TimeRange } from '@/types';

interface TopArtistsPreviewProps {
  timeRange: TimeRange;
  limit?: number;
}

export function TopArtistsPreview({ timeRange, limit = 6 }: TopArtistsPreviewProps) {
  const { data, isLoading } = useTopArtists(timeRange, limit);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Top Artists</CardTitle>
        <Link to="/top-charts">
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {data?.items && data.items.length > 0 ? (
          <ArtistGrid artists={data.items.slice(0, limit)} isLoading={isLoading} />
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No artists found for this time period
          </p>
        )}
      </CardContent>
    </Card>
  );
}
