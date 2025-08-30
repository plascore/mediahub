Write-Host "Creating .env.local file for MediaHub..." -ForegroundColor Green
Write-Host ""

$envContent = @"
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://rwdigqszptqrbhgazkwi.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3ZGlncXN6cHRxcmJoZ2F6a3dpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MjA1MzcsImV4cCI6MjA3MjA5NjUzN30.3Njd9wmAuBhrXQUQ5jyGpbG2CL9QNbJ6vIDN4I3ebzM
"@

$envContent | Out-File -FilePath ".env.local" -Encoding UTF8

Write-Host ".env.local file created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Run the database migration in Supabase" -ForegroundColor White
Write-Host "2. Create storage buckets" -ForegroundColor White
Write-Host "3. Restart your development server" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
