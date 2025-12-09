import { useState } from 'react';
import { AppLayout } from '@/shared/components/Layout/AppLayout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { TopTracksSection } from '../components/TopTracksSection';
import { TopArtistsSection } from '../components/TopArtistsSection';
import { TopAlbumsSection } from '../components/TopAlbumsSection';

type ChartTab = 'tracks' | 'artists' | 'albums';

export function TopChartsPage() {
  const [activeTab, setActiveTab] = useState<ChartTab>('tracks');

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Top Charts</h1>
          <p className="text-muted-foreground">
            Explore your most played tracks, artists, and albums
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as ChartTab)}>
          <TabsList>
            <TabsTrigger value="tracks">Tracks</TabsTrigger>
            <TabsTrigger value="artists">Artists</TabsTrigger>
            <TabsTrigger value="albums">Albums</TabsTrigger>
          </TabsList>

          <TabsContent value="tracks" className="mt-6">
            <TopTracksSection />
          </TabsContent>

          <TabsContent value="artists" className="mt-6">
            <TopArtistsSection />
          </TabsContent>

          <TabsContent value="albums" className="mt-6">
            <TopAlbumsSection />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
