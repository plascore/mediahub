# MediaHub Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Supabase Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Create a new project
3. Wait for the project to be ready

### 2. Get Your Project Credentials

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy the **Project URL** and **anon public** key
3. Add them to your `.env.local` file

### 3. Set Up Storage Buckets

Create the following storage buckets in your Supabase project:

- `images` (private)
- `videos` (private) 
- `audio` (private)
- `text` (private)
- `playlist-covers` (private)
- `music-covers` (private)
- `thumbnails` (private)

**Steps:**
1. Go to **Storage** in your Supabase dashboard
2. Click **New Bucket** for each bucket
3. Set **Public bucket** to **false** (private)
4. Set appropriate file size limits

### 4. Run Database Migrations

1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase/migrations/001_initial_schema.sql`
3. Paste and run the SQL in the editor

### 5. Configure Authentication

1. Go to **Authentication** → **Settings** in your Supabase dashboard
2. Set **Site URL** to `http://localhost:3000` (for development)
3. Add `http://localhost:3000` to **Additional Redirect URLs**
4. **Disable** new user signups (since this is single-user)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Project Structure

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
│   ├── supabase.ts     # Supabase client
│   └── playerStore.ts  # Zustand store for player
├── types/               # TypeScript type definitions
└── hooks/               # Custom React hooks
```

## Features Implemented

### ✅ Phase 1: Core Infrastructure
- [x] Next.js 14 project with App Router
- [x] TypeScript configuration
- [x] Tailwind CSS setup
- [x] Basic routing structure
- [x] Navigation component
- [x] Global player component (UI only)
- [x] Supabase client setup
- [x] Zustand store for player state
- [x] Database schema and migrations
- [x] Row Level Security policies

### 🚧 Phase 2: Database & Storage (In Progress)
- [ ] Storage bucket policies
- [ ] File upload functionality
- [ ] Media metadata extraction

### 📋 Phase 3: Upload & Media Management
- [ ] File upload flows
- [ ] Media metadata extraction
- [ ] Thumbnail generation

### 📋 Phase 4: UI & UX
- [ ] Media grids with masonry layout
- [ ] Search and filtering
- [ ] Tag management
- [ ] Playlist creation and management

### 📋 Phase 5: Player & Playback
- [ ] Queue management
- [ ] Media Session API integration
- [ ] Playlist playback

## Troubleshooting

### Common Issues

1. **Build fails with Tailwind CSS error:**
   - Make sure you have `@tailwindcss/postcss` installed
   - Check that `postcss.config.js` is configured correctly

2. **Supabase connection fails:**
   - Verify your environment variables are set correctly
   - Check that your Supabase project is active
   - Ensure your IP is not blocked by Supabase

3. **Database errors:**
   - Run the migration SQL in your Supabase SQL Editor
   - Check that RLS policies are enabled
   - Verify table structure matches the migration

### Getting Help

- Check the [README.md](README.md) for more details
- Review the [Supabase documentation](https://supabase.com/docs)
- Open an issue in the project repository

## Next Steps

After completing the setup:

1. **Test the application** by navigating to different routes
2. **Set up authentication** by creating your user account
3. **Test file uploads** with small test files
4. **Implement the next phase** of development

## Deployment

When ready to deploy:

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   - Connect your GitHub repository to Vercel
   - Set environment variables in Vercel dashboard
   - Deploy automatically on push to main branch

3. **Update Supabase settings:**
   - Change site URL to your production domain
   - Update redirect URLs
   - Configure production storage policies
