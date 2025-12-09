import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TIME_RANGE_LABELS } from '@/constants/timeRanges';
import type { TimeRange } from '@/types';

interface TimeRangeSelectorProps {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
}

export function TimeRangeSelector({ value, onChange }: TimeRangeSelectorProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as TimeRange)}>
      <TabsList>
        <TabsTrigger value="short_term">{TIME_RANGE_LABELS.short_term}</TabsTrigger>
        <TabsTrigger value="medium_term">{TIME_RANGE_LABELS.medium_term}</TabsTrigger>
        <TabsTrigger value="long_term">{TIME_RANGE_LABELS.long_term}</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
