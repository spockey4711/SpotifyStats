import type { TimeRange } from '@/types';

export const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  short_term: 'Last 4 Weeks',
  medium_term: 'Last 6 Months',
  long_term: 'All Time',
};

export const TIME_RANGE_DESCRIPTIONS: Record<TimeRange, string> = {
  short_term: 'Your top content from the past 4 weeks',
  medium_term: 'Your top content from the past 6 months',
  long_term: 'Your all-time top content',
};

export const TIME_RANGES: TimeRange[] = ['short_term', 'medium_term', 'long_term'];

export const DEFAULT_TIME_RANGE: TimeRange = 'short_term';
