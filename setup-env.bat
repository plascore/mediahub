@echo off
echo Creating .env.local file for MediaHub...
echo.

echo NEXT_PUBLIC_SUPABASE_URL=https://rwdigqszptqrbhgazkwi.supabase.co > .env.local
echo NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3ZGlncXN6cHRxcmJoZ2F6a3dpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MjA1MzcsImV4cCI6MjA3MjA5NjUzN30.3Njd9wmAuBhrXQUQ5jyGpbG2CL9QNbJ6vIDN4I3ebzM >> .env.local

echo.
echo .env.local file created successfully!
echo.
echo Next steps:
echo 1. Run the database migration in Supabase
echo 2. Create storage buckets
echo 3. Restart your development server
echo.
pause
