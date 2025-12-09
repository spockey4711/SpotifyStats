# Spotify Analytics Dashboard

A personal web application for comprehensive Spotify listening analytics. Track your top tracks, artists, albums, and more with beautiful visualizations.

## Features

- **Spotify OAuth 2.0** authentication with PKCE flow
- **Dashboard** with overview of your listening habits
- **Top Charts** - View your top tracks, artists, and albums
- **Time Range Filtering** - Last 4 weeks, 6 months, or all time
- **Currently Playing** widget with auto-refresh
- **Recently Played** tracks
- **Responsive Design** optimized for desktop

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: React Context + React Query
- **Testing**: Vitest + Testing Library

## Setup

### Prerequisites

- Node.js 18+ and npm
- Spotify Developer account

### Spotify Developer Setup

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app
3. Note your **Client ID**
4. Add `http://127.0.0.1:5173/callback` to **Redirect URIs** in app settings (Note: Spotify requires explicit IP, not `localhost`)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd SpotifyStats
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from template:
   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and add your Spotify credentials:
   ```
   VITE_SPOTIFY_CLIENT_ID=your_client_id_here
   VITE_REDIRECT_URI=http://127.0.0.1:5173/callback
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://127.0.0.1:5173](http://127.0.0.1:5173) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Generate coverage report

## Project Structure

```
src/
├── features/
│   ├── auth/              # Authentication flow
│   ├── dashboard/         # Dashboard page
│   ├── top-charts/        # Top tracks/artists/albums
│   ├── now-playing/       # Currently playing widget
│   └── profile/           # User profile
├── shared/
│   ├── components/        # Reusable UI components
│   ├── hooks/             # Custom hooks
│   └── utils/             # Utility functions
├── services/              # API services
├── types/                 # TypeScript type definitions
├── config/                # Configuration files
└── constants/             # Application constants
```

## Architecture Principles

This project follows strict separation of concerns:

- **Presentation Layer** (Components): UI rendering only, no business logic
- **Data Layer** (Hooks + Services): API calls and state management
- **Business Logic Layer** (Utils): Pure functions for calculations

See [CLAUDE.md](./CLAUDE.md) for detailed development guidelines.

## API Rate Limits

Spotify API has rate limits:
- Web API: 180 requests per minute
- The app implements caching and request queuing to stay within limits

## Future Enhancements

- Audio features analysis (energy, danceability, etc.)
- Listening time statistics
- Genre distribution charts
- Historical data tracking with backend
- Export functionality
- Playlist analysis
- Advanced visualizations

## License

MIT

## Contributing

This is a personal project, but feel free to fork and adapt for your own use!
