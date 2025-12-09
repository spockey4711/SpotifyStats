import { useState } from 'react';
import { useTopAlbums } from '../hooks/useTopAlbums';
import { AlbumGrid } from './AlbumGrid';
import { TimeRangeSelector } from '@/shared/components/TimeRangeSelector';
import { LoadingSpinner } from '@/shared/components/LoadingSpinner';
import { ErrorMessage } from '@/shared/components/ErrorMessage';
import { EmptyState } from '@/shared/components/EmptyState';
import { DEFAULT_TIME_RANGE } from '@/constants/timeRanges';
import type { TimeRange } from '@/types';

export function TopAlbumsSection() {
  const [timeRange, setTimeRange] = useState<TimeRange>(DEFAULT_TIME_RANGE);
  const { data, isLoading, error, refetch } = useTopAlbums(timeRange);

  if (error) {
    return <ErrorMessage error={error} onRetry={() => refetch()} title="Failed to load albums" />;
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        title="No albums found"
        description="Start listening to music on Spotify to see your top albums here"
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Top Albums</h2>
        <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
      </div>

      <AlbumGrid albums={data} />
    </div>
  );
}
