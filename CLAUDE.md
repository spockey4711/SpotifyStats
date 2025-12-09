```markdown
# Spotify Analytics Dashboard - Development Guide

## Project Context

Personal web application for comprehensive Spotify listening analytics. Single-user React/TypeScript application with potential future NAS backend integration.

## Core Architecture Principles

### Single Responsibility

- Each component should have ONE clear purpose
- Separate data fetching logic from presentation logic
- Keep business logic out of UI components
- Use custom hooks for reusable stateful logic

### DRY (Don't Repeat Yourself)

- Abstract common patterns into utilities/hooks
- Reuse components (e.g., StatCard, TimeRangeSelector)
- Centralize API calls in service layer
- Share TypeScript types across application

### Component Structure
```

Feature components (pages) → Composite components → Base components

Example:
Dashboard.tsx (feature)
└── TopTracksSection.tsx (composite)
├── TimeRangeSelector.tsx (base)
├── TrackList.tsx (composite)
│ └── TrackCard.tsx (base)
└── LoadingSpinner.tsx (base)

````

### Separation of Concerns

**Presentation Layer** (Components)
- Only handles UI rendering and user interactions
- Receives data via props or hooks
- No direct API calls in components
- No business logic calculations

**Data Layer** (Hooks + Services)
- Custom hooks manage data fetching state
- Services handle API communication
- Cache management logic isolated
- Token refresh handled separately

**Business Logic Layer** (Utils)
- Calculations (listening time, percentages)
- Data transformations
- Formatting functions
- Pure functions only (predictable, testable)

## Type Safety

### Define Types Early
```typescript
// types/spotify.ts
interface SpotifyTrack {
  id: string;
  name: string;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
  duration_ms: number;
  preview_url: string | null;
}

interface TopTracksResponse {
  items: SpotifyTrack[];
  total: number;
  limit: number;
  offset: number;
}

type TimeRange = 'short_term' | 'medium_term' | 'long_term';
````

### Avoid Type Duplication

- Define types once in `types/` directory
- Export and import across application
- Use utility types (Partial, Pick, Omit) to derive types
- Never use `any` - use `unknown` if truly unknown

## State Management Strategy

### React Query for Server State

```typescript
// hooks/useTopTracks.ts
export const useTopTracks = (timeRange: TimeRange) => {
  return useQuery({
    queryKey: ["topTracks", timeRange],
    queryFn: () => spotifyApi.getTopTracks(timeRange),
    staleTime: 1000 * 60 * 60, // 1 hour
    cacheTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};
```

### Local State for UI Only

- useState for component-specific UI state (modals, dropdowns)
- useReducer for complex local state machines
- Context for truly global UI state (theme, user preferences)
- Avoid prop drilling - use composition or context

### Avoid State Duplication

- Single source of truth for each piece of data
- Derive computed values instead of storing them
- Don't mirror props in state unless necessary

## Error Handling

### Levels of Error Handling

**Service Layer** - Catch and transform errors

```typescript
// services/spotifyApi.ts
async getTopTracks(timeRange: TimeRange): Promise<TopTracksResponse> {
  try {
    const response = await fetch(`${API_BASE}/me/top/tracks?time_range=${timeRange}`);
    if (!response.ok) {
      throw new SpotifyApiError(response.status, await response.text());
    }
    return response.json();
  } catch (error) {
    // Transform to application error type
    throw new SpotifyApiError('NETWORK_ERROR', error.message);
  }
}
```

**Hook Layer** - Expose error state

```typescript
const { data, error, isLoading } = useTopTracks(timeRange);
```

**Component Layer** - Display user-friendly messages

```typescript
if (error)
  return <ErrorMessage message="Unable to load tracks" retry={refetch} />;
```

**App Layer** - Error boundary for crashes

```typescript
<ErrorBoundary fallback={<ErrorPage />}>
  <App />
</ErrorBoundary>
```

## Performance Optimization

### Avoid Premature Optimization

- Build features first with clean code
- Measure performance issues before optimizing
- Profile with React DevTools before adding memoization

### When to Optimize

**Use React.memo** when:

- Component receives same props frequently
- Component is expensive to render
- Verified performance issue exists

**Use useMemo** when:

- Expensive calculations on each render
- Creating objects/arrays passed as props
- Verified performance issue exists

**Use useCallback** when:

- Passing callbacks to memoized child components
- Dependencies in other hooks
- Verified performance issue exists

### Code Splitting

```typescript
// Lazy load feature pages
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Insights = lazy(() => import("./pages/Insights"));

<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/insights" element={<Insights />} />
  </Routes>
</Suspense>;
```

## Code Organization

### Feature-Based Structure

```
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   ├── dashboard/
│   ├── top-charts/
│   └── insights/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── types/
├── services/
│   └── spotifyApi.ts
└── App.tsx
```

### File Naming Conventions

- Components: PascalCase (`TopTracks.tsx`)
- Hooks: camelCase with 'use' prefix (`useTopTracks.ts`)
- Utils: camelCase (`calculateListeningTime.ts`)
- Types: PascalCase (`SpotifyTrack.ts`)
- Constants: UPPER_SNAKE_CASE (`API_BASE_URL.ts`)

### Import Order

```typescript
// 1. External dependencies
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

// 2. Internal absolute imports
import { spotifyApi } from "@/services/spotifyApi";
import { TimeRange } from "@/types/spotify";

// 3. Relative imports
import { StatCard } from "../components/StatCard";
import { calculatePercentage } from "./utils";

// 4. Styles
import "./Dashboard.css";
```

## API Integration Patterns

### Centralize API Logic

```typescript
// services/spotifyApi.ts
class SpotifyApiService {
  private baseUrl = "https://api.spotify.com/v1";

  async getTopTracks(timeRange: TimeRange, limit = 50) {
    return this.request(
      `/me/top/tracks?time_range=${timeRange}&limit=${limit}`
    );
  }

  async getTopArtists(timeRange: TimeRange, limit = 50) {
    return this.request(
      `/me/top/artists?time_range=${timeRange}&limit=${limit}`
    );
  }

  private async request(endpoint: string) {
    // Centralized auth, headers, error handling
  }
}

export const spotifyApi = new SpotifyApiService();
```

### Avoid Over-Fetching

- Request only needed fields when API supports it
- Paginate large datasets
- Use appropriate limits
- Cache aggressively with React Query

### Handle Rate Limits

- Implement request queuing
- Add exponential backoff
- Show loading states during throttling
- Cache responses appropriately

## Testing Strategy

### Test Pyramid

```
        /\
       /E2E\        Few - Critical user flows
      /------\
     /  INT   \     Some - Feature integration
    /----------\
   /   UNIT     \   Many - Utils, pure functions
  /--------------\
```

### What to Test

**Unit Tests** (many)

- Utility functions (calculations, formatters)
- Pure data transformations
- Custom hook logic

**Integration Tests** (some)

- Component + hook combinations
- API service methods
- Feature workflows

**E2E Tests** (few)

- Authentication flow
- Dashboard loads with data
- Time range filtering works

### What NOT to Test

- Third-party library internals
- Implementation details
- Styling/visual appearance
- Simple prop passing

## Common Pitfalls to Avoid

### Anti-Patterns

❌ **Prop Drilling**

```typescript
// BAD
<Dashboard user={user}>
  <Sidebar user={user}>
    <UserMenu user={user} />
  </Sidebar>
</Dashboard>
```

✅ **Use Context or Composition**

```typescript
// GOOD
<UserContext.Provider value={user}>
  <Dashboard>
    <Sidebar>
      <UserMenu />
    </Sidebar>
  </Dashboard>
</UserContext.Provider>
```

❌ **Mixing Concerns**

```typescript
// BAD - API call in component
const TopTracks = () => {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    fetch("https://api.spotify.com/v1/me/top/tracks")
      .then((r) => r.json())
      .then(setTracks);
  }, []);

  return <div>{/* render */}</div>;
};
```

✅ **Separate Concerns**

```typescript
// GOOD
const TopTracks = () => {
  const { data: tracks, isLoading } = useTopTracks("short_term");

  return <div>{/* render */}</div>;
};
```

❌ **Premature Abstraction**

```typescript
// BAD - abstraction for 2 uses
const useGenericDataFetcher = (endpoint, transform, cache) => {
  // Complex generic logic
};
```

✅ **Specific Hooks First**

```typescript
// GOOD - abstract when pattern emerges 3+ times
const useTopTracks = (timeRange) => {
  /* specific logic */
};
const useTopArtists = (timeRange) => {
  /* specific logic */
};
// Later: abstract if truly needed
```

❌ **Inconsistent Naming**

```typescript
// BAD
getTopSongs();
fetchTopArtists();
loadTopAlbums();
```

✅ **Consistent Naming**

```typescript
// GOOD
getTopTracks();
getTopArtists();
getTopAlbums();
```

## Code Review Checklist

Before committing, verify:

- [ ] No duplicate logic or components
- [ ] Types defined for all data structures
- [ ] Error handling at appropriate levels
- [ ] No unnecessary re-renders (check with React DevTools)
- [ ] Loading and error states handled
- [ ] Naming is clear and consistent
- [ ] Comments only where code isn't self-explanatory
- [ ] No console.logs in production code
- [ ] Dependencies properly listed in useEffect/useCallback/useMemo
- [ ] No unused imports or variables

## Refactoring Guidelines

### When to Refactor

- Code duplicated 3+ times → extract to function/component
- Component over 200 lines → split into smaller components
- Function over 30 lines → break into smaller functions
- Unclear naming → rename immediately
- Hard to test → refactor for testability

### How to Refactor Safely

1. Ensure existing tests pass (or write tests first)
2. Make small, incremental changes
3. Test after each change
4. Commit frequently
5. Don't mix refactoring with new features

## Documentation

### When to Comment

- Complex algorithms → explain WHY, not WHAT
- Non-obvious decisions → explain reasoning
- Workarounds → explain issue and link to ticket
- Public APIs → document parameters and return types

### When NOT to Comment

```typescript
// BAD - comment states the obvious
// Set the user name
setUserName(name);

// GOOD - self-documenting code
const updateUserProfile = (name: string) => {
  setUserName(name);
};
```

### README Requirements

- Setup instructions
- Environment variables needed
- How to run locally
- How to build for production
- Key architecture decisions

## Success Metrics for Clean Code

- Can understand component purpose in < 30 seconds
- Can add new feature without modifying existing code
- Can test component in isolation
- Changes don't break unrelated features
- New developer can contribute within a day
- Build time stays under 10 seconds
- Bundle size monitored and optimized

## References

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Bulletproof React](https://github.com/alan2207/bulletproof-react)
- [Clean Code JavaScript](https://github.com/ryanmcdermott/clean-code-javascript)

```

```
