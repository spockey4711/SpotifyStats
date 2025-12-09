# Product Requirements Document: Personal Spotify Analytics Dashboard

## 1. Overview

### 1.1 Product Summary

A personal web application that connects to the Spotify API to provide comprehensive listening statistics and insights. This single-user application focuses on delivering deep analytics about your music consumption patterns.

### 1.2 Target User

Yannik (single user application)

### 1.3 Core Value Proposition

Gain detailed insights into your Spotify listening habits beyond what Spotify Wrapped provides, available year-round with historical data tracking and trend analysis.

## 2. Technical Stack

### 2.1 Frontend

- React with TypeScript
- React Query for API state management
- Recharts or D3.js for data visualization
- TailwindCSS for styling

### 2.2 Backend/Data Layer

- Initial: Direct Spotify API integration from frontend
- Future: NAS-hosted backend for data persistence and historical tracking
- Alternative: Self-hosted lightweight database (SQLite/PostgreSQL) if Supabase limits are exceeded

### 2.3 Authentication

- Spotify OAuth 2.0 with PKCE flow
- Session management for API token refresh

## 3. Core Features

### 3.1 Authentication & Authorization

- Spotify account connection via OAuth
- Secure token storage and automatic refresh
- Simple login/logout flow

### 3.2 Top Content Analytics

**Top Tracks**

- Most played songs across multiple time ranges (4 weeks, 6 months, all time)
- Play count or ranking
- Sortable and filterable list
- Track preview playback integration

**Top Artists**

- Most listened artists by time period
- Genre distribution from artist data
- Artist images and Spotify links

**Top Albums**

- Most played albums
- Album artwork display
- Release year information

### 3.3 Listening Statistics

**Time-Based Metrics**

- Total minutes/hours listened (by period)
- Daily/weekly/monthly listening trends
- Peak listening times (hour of day, day of week)

**Listening Diversity**

- Unique artists/tracks listened to
- Genre distribution pie/bar charts
- Discovery rate (new vs. repeated listens)

**Audio Features Analysis**

- Average track metrics: danceability, energy, valence, tempo, acousticness
- Mood distribution over time
- Energy levels by time of day

### 3.4 Historical Tracking

- Snapshot top items periodically (weekly/monthly)
- Track changes in listening habits over time
- "This time last year" comparisons
- Personal listening evolution timeline

### 3.5 Currently Playing

- Real-time display of current track
- Recently played tracks list (last 50)
- Quick stats for current session

## 4. User Interface

### 4.1 Dashboard Layout

- Clean, modern design consistent with your personal website aesthetic
- Responsive design (desktop primary, mobile secondary)
- Dark mode support
- Card-based layout for different stat categories

### 4.2 Key Views

1. **Overview Dashboard**: High-level stats, current playing, top 5s
2. **Top Charts**: Detailed rankings with time range selectors
3. **Listening History**: Timeline and trend visualizations
4. **Audio Analysis**: Feature breakdowns and mood mapping
5. **Insights**: Interesting findings and comparisons

### 4.3 Interactions

- Time range filters (4 weeks, 6 months, 1 year, all time)
- Sortable lists
- Drill-down capabilities (artist → albums → tracks)
- Export data functionality (CSV/JSON)

## 5. Spotify API Integration

### 5.1 Required Endpoints

- `/v1/me/top/tracks` - Top tracks
- `/v1/me/top/artists` - Top artists
- `/v1/me/player/recently-played` - Recently played
- `/v1/me/player/currently-playing` - Current track
- `/v1/audio-features` - Track audio features
- `/v1/albums/{id}` - Album details
- `/v1/artists/{id}` - Artist details

### 5.2 Rate Limiting

- Implement request caching
- Respect API rate limits (standard: 180 requests/minute)
- Queue non-urgent requests
- Display loading states appropriately

### 5.3 Data Refresh Strategy

- Manual refresh button
- Auto-refresh for currently playing (30s interval)
- Background sync for historical data (configurable)

## 6. Data Persistence

### 6.1 Phase 1 (MVP)

- localStorage for basic caching
- Session-based data only
- No long-term historical tracking

### 6.2 Phase 2 (Future)

- NAS-hosted database backend
- Periodic snapshots of top items
- Historical trend data
- User preference storage

## 7. Development Phases

### Phase 1: MVP (Week 1-2)

- Spotify OAuth integration
- Basic dashboard with top tracks/artists/albums
- Time range filtering
- Simple visualizations
- Currently playing widget

### Phase 2: Enhanced Analytics (Week 3-4)

- Audio features analysis
- Listening time statistics
- Genre distribution
- Recently played history
- Improved visualizations

### Phase 3: Historical Tracking (Week 5-6)

- Backend setup (NAS or alternative)
- Data persistence layer
- Historical snapshots
- Trend analysis over time
- Comparison features

### Phase 4: Polish & Insights (Week 7+)

- Advanced visualizations
- Interesting insights generation
- Export functionality
- Performance optimization
- Mobile responsiveness refinement

## 8. Non-Functional Requirements

### 8.1 Performance

- Initial load under 3 seconds
- API responses cached appropriately
- Smooth scrolling and interactions
- Optimized image loading

### 8.2 Security

- Secure token storage (httpOnly cookies or encrypted localStorage)
- No exposure of API credentials in frontend code
- HTTPS only in production

### 8.3 Reliability

- Graceful error handling
- Offline state indication
- Failed request retry logic
- Token refresh automation

## 9. Future Enhancements

- Playlist analysis and recommendations
- Listening goals and tracking
- Social sharing of stats (optional images)
- Integration with your training app (workout playlists analysis)
- Podcast statistics if applicable
- Year-in-review custom report
- Comparative stats with previous periods
- Genre deep-dive analysis

## 10. Success Metrics

Since this is a personal project:

- Frequency of use (daily check-ins)
- Insights discovered about listening habits
- Value gained from historical data
- Integration with other personal systems (Obsidian notes, morning briefing)

## 11. Open Questions

1. Preferred hosting solution? (Vercel, NAS, other)
2. Desired update frequency for historical snapshots?
3. Most important statistics to prioritize?
4. Integration with your existing n8n workflows for automated reports?
5. Should this tie into your morning briefing system?
