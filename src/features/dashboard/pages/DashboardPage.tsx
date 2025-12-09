import { useState } from 'react';
import { AppLayout } from '@/shared/components/Layout/AppLayout';
import { TimeRangeSelector } from '@/shared/components/TimeRangeSelector';
import { StatCard } from '@/shared/components/StatCard';
import { NowPlayingWidget } from '../components/NowPlayingWidget';
import { TopTracksPreview } from '../components/TopTracksPreview';
import { TopArtistsPreview } from '../components/TopArtistsPreview';
import { useTopTracks } from '@/features/top-charts/hooks/useTopTracks';
import { useTopArtists } from '@/features/top-charts/hooks/useTopArtists';
import { DEFAULT_TIME_RANGE } from '@/constants/timeRanges';
import type { TimeRange } from '@/types';

export function DashboardPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>(DEFAULT_TIME_RANGE);
  const { data: tracksData } = useTopTracks(timeRange, 50);
  const { data: artistsData } = useTopArtists(timeRange, 50);

  const totalTracks = tracksData?.items.length || 0;
  const totalArtists = artistsData?.items.length || 0;

  const uniqueGenres = new Set(
    artistsData?.items.flatMap((artist) => artist.genres || [])
  ).size;

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Your Music Overview</h1>
            <p className="text-muted-foreground">
              Explore your listening habits and discover your favorite music
            </p>
          </div>
          <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="Top Tracks"
            value={totalTracks}
            subtitle="Tracks in your top list"
            icon={
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
              </svg>
            }
          />
          <StatCard
            title="Top Artists"
            value={totalArtists}
            subtitle="Artists in your top list"
            icon={
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
            }
          />
          <StatCard
            title="Genres"
            value={uniqueGenres}
            subtitle="Different genres explored"
            icon={
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
            }
          />
        </div>

        <NowPlayingWidget />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopTracksPreview timeRange={timeRange} limit={5} />
          <TopArtistsPreview timeRange={timeRange} limit={6} />
        </div>
      </div>
    </AppLayout>
  );
}
