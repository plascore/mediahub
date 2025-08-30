# MediaHub Supabase Setup Guide

## 🚀 Quick Setup (5 minutes)

### 1. Create Environment File
Create a `.env.local` file in your project root with:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://rwdigqszptqrbhgazkwi.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3ZGlncXN6cHRxcmJoZ2F6a3dpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MjA1MzcsImV4cCI6MjA3MjA5NjUzN30.3Njd9wmAuBhrXQUQ5jyGpbG2CL9QNbJ6vIDN4I3ebzM
```

### 2. Set Up Database Schema
1. Go to [https://rwdigqszptqrbhgazkwi.supabase.co](https://rwdigqszptqrbhgazkwi.supabase.co)
2. Sign in to your Supabase dashboard
3. Go to **SQL Editor**
4. Copy and paste the entire content of `supabase/migrations/001_initial_schema.sql`
5. Click **Run** to execute the migration

### 3. Create Storage Buckets
1. Go to **Storage** in your Supabase dashboard
2. Create these buckets (all private):
   - `images` - for uploaded images
   - `videos` - for uploaded videos  
   - `audio` - for uploaded music/audio
   - `text` - for uploaded text files
   - `thumbnails` - for generated thumbnails
   - `playlist-covers` - for playlist cover images
   - `music-covers` - for music album covers

### 4. Configure Authentication
1. Go to **Authentication** → **Settings**
2. Set **Site URL** to: `http://localhost:3000`
3. Add to **Additional Redirect URLs**: `http://localhost:3000`
4. **Enable** email confirmations (recommended for security)

### 5. Test the Connection
1. Restart your development server: `npm run dev`
2. Visit http://localhost:3000
3. Try to sign up with your email
4. Check your email for confirmation link

## 🔧 Detailed Configuration

### Storage Bucket Policies
After creating buckets, you'll need to set up Row Level Security policies. The migration script handles most of this, but you can verify in the **Storage** → **Policies** section.

### File Size Limits
- Images: 10MB max
- Videos: 100MB max  
- Audio: 50MB max
- Text: 5MB max

### Supported Formats
- **Images**: JPEG, PNG, WebP
- **Videos**: MP4, WebM
- **Audio**: MP3, M4A, FLAC, WAV, OGG
- **Text**: TXT, MD

## 🧪 Testing Your Setup

### Test Authentication
1. Click "Sign Up" on the homepage
2. Enter your email and password
3. Check your email for confirmation
4. Sign in with your credentials

### Test File Upload
1. Go to `/images` page
2. Click "Upload Images"
3. Drag & drop an image file
4. Fill in name, description, tags
5. Click "Upload Files"

### Test Database
1. Go to **Table Editor** in Supabase
2. Check that these tables exist:
   - `media`
   - `tags`
   - `media_tags`
   - `playlists`
   - `playlist_items`

## 🚨 Troubleshooting

### Common Issues

1. **"Supabase client not initialized"**
   - Check your `.env.local` file exists
   - Verify the environment variables are correct
   - Restart your development server

2. **"Invalid API key"**
   - Verify your anon key is correct
   - Check that your project is active
   - Ensure you're using the anon key, not the service role key

3. **"Database connection failed"**
   - Run the migration script again
   - Check that all tables were created
   - Verify RLS policies are enabled

4. **"File upload failed"**
   - Check storage bucket exists
   - Verify bucket is private
   - Check file size limits

### Getting Help
- Check the [Supabase documentation](https://supabase.com/docs)
- Review the migration SQL for any errors
- Check the browser console for detailed error messages

## 🎯 Next Steps

After successful setup:
1. **Test file uploads** with small test files
2. **Create some tags** to organize your media
3. **Build playlists** to test the full workflow
4. **Test the global player** with uploaded media

## 🔐 Security Notes

- Your anon key is safe to use in the browser
- Never commit `.env.local` to version control
- The app uses Row Level Security (RLS) for data protection
- All media is private by default
- Users can only access their own data

---

**Your Supabase Project**: [https://rwdigqszptqrbhgazkwi.supabase.co](https://rwdigqszptqrbhgazkwi.supabase.co)

**Status**: Ready for setup! 🚀
