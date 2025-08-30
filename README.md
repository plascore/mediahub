# MediaHub

A personal web app to collect, organize, and play all media you love—images, videos, music, and writing—tagged by mood/theme.

## Features

- **Media Organization**: Upload and organize images, videos, music, and text
- **Smart Tagging**: Tag everything by mood and theme for easy discovery
- **Playlists**: Create curated collections of videos and music
- **Global Player**: Seamless playback with Media Session API integration
- **Responsive Design**: Works on desktop and mobile
- **Private by Default**: Single-user authentication with Supabase

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **State Management**: Zustand
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd MediaHub
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Create the following storage buckets:
   - `images` (private)
   - `videos` (private)
   - `audio` (private)
   - `text` (private)
   - `playlist-covers` (private)
   - `music-covers` (private)
   - `thumbnails` (private)

4. Run the database migrations (see Database Schema section)

## Database Schema

The application uses the following main tables:

- **media**: Stores all media items with metadata
- **tags**: User-defined tags for organization
- **media_tags**: Many-to-many relationship between media and tags
- **playlists**: User-created playlists
- **playlist_items**: Items within playlists with ordering

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── images/         # Images directory
│   ├── videos/         # Videos directory
│   ├── music/          # Music directory
│   ├── text/           # Text directory
│   ├── playlists/      # Playlists directory
│   ├── tags/           # Tags directory
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/          # Reusable components
│   ├── Navigation.tsx  # Main navigation
│   └── PlayerRoot.tsx  # Global media player
├── lib/                 # Utility libraries
│   └── supabase.ts     # Supabase client
├── types/               # TypeScript type definitions
└── hooks/               # Custom React hooks
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Development Roadmap

### Phase 1: Core Infrastructure ✅
- [x] Project scaffolding
- [x] Basic routing and navigation
- [x] Global player component
- [x] Supabase integration setup

### Phase 2: Database & Storage
- [ ] Database schema implementation
- [ ] Storage bucket setup
- [ ] Row Level Security (RLS) policies

### Phase 3: Upload & Media Management
- [ ] File upload flows
- [ ] Media metadata extraction
- [ ] Thumbnail generation

### Phase 4: UI & UX
- [ ] Media grids with masonry layout
- [ ] Search and filtering
- [ ] Tag management
- [ ] Playlist creation and management

### Phase 5: Player & Playback
- [ ] Queue management
- [ ] Media Session API integration
- [ ] Playlist playback

### Phase 6: Polish & Deployment
- [ ] Accessibility improvements
- [ ] Performance optimization
- [ ] Production deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For questions or issues, please open a GitHub issue or contact the maintainers.
