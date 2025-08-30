-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create media table
CREATE TABLE media (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('image', 'video', 'audio', 'text')),
    name TEXT NOT NULL,
    description TEXT,
    source TEXT NOT NULL CHECK (source IN ('upload', 'external')),
    file_path TEXT,
    external_url TEXT,
    mime_type TEXT NOT NULL,
    size_bytes BIGINT NOT NULL,
    duration_seconds NUMERIC,
    width INTEGER,
    height INTEGER,
    poster_path TEXT,
    cover_path TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create tags table
CREATE TABLE tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    name_lower TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(owner_id, name_lower)
);

-- Create media_tags junction table
CREATE TABLE media_tags (
    media_id UUID NOT NULL REFERENCES media(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (media_id, tag_id)
);

-- Create playlists table
CREATE TABLE playlists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    cover_path TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create playlist_items table
CREATE TABLE playlist_items (
    playlist_id UUID NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
    media_id UUID NOT NULL REFERENCES media(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    added_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (playlist_id, media_id, position),
    UNIQUE(playlist_id, position)
);

-- Create indexes for performance
CREATE INDEX idx_media_owner_type ON media(owner_id, type);
CREATE INDEX idx_media_owner_name ON media(owner_id, name);
CREATE INDEX idx_media_created_at ON media(created_at);
CREATE INDEX idx_tags_owner_name_lower ON tags(owner_id, name_lower);
CREATE INDEX idx_playlist_items_playlist_position ON playlist_items(playlist_id, position);

-- Create full-text search index on media
CREATE INDEX idx_media_search ON media USING GIN (
    to_tsvector('english', name || ' ' || COALESCE(description, ''))
);

-- Create trigram index for fuzzy search
CREATE INDEX idx_media_name_trgm ON media USING GIN (name gin_trgm_ops);

-- Enable Row Level Security
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE playlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE playlist_items ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own media" ON media
    FOR SELECT USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert their own media" ON media
    FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own media" ON media
    FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own media" ON media
    FOR DELETE USING (auth.uid() = owner_id);

CREATE POLICY "Users can view their own tags" ON tags
    FOR SELECT USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert their own tags" ON tags
    FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own tags" ON tags
    FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own tags" ON tags
    FOR DELETE USING (auth.uid() = owner_id);

CREATE POLICY "Users can view their own media tags" ON media_tags
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM media WHERE id = media_tags.media_id AND owner_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert their own media tags" ON media_tags
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM media WHERE id = media_tags.media_id AND owner_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete their own media tags" ON media_tags
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM media WHERE id = media_tags.media_id AND owner_id = auth.uid()
        )
    );

CREATE POLICY "Users can view their own playlists" ON playlists
    FOR SELECT USING (auth.uid() = owner_id);

CREATE POLICY "Users can insert their own playlists" ON playlists
    FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own playlists" ON playlists
    FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own playlists" ON playlists
    FOR DELETE USING (auth.uid() = owner_id);

CREATE POLICY "Users can view their own playlist items" ON playlist_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM playlists WHERE id = playlist_items.playlist_id AND owner_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert their own playlist items" ON playlist_items
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM playlists WHERE id = playlist_items.playlist_id AND owner_id = auth.uid()
        )
    );

CREATE POLICY "Users can update their own playlist items" ON playlist_items
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM playlists WHERE id = playlist_items.playlist_id AND owner_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete their own playlist items" ON playlist_items
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM playlists WHERE id = playlist_items.playlist_id AND owner_id = auth.uid()
        )
    );

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_media_updated_at BEFORE UPDATE ON media
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to handle tag deduplication
CREATE OR REPLACE FUNCTION handle_tag_deduplication()
RETURNS TRIGGER AS $$
BEGIN
    -- Check if a tag with the same name_lower already exists
    IF EXISTS (
        SELECT 1 FROM tags 
        WHERE owner_id = NEW.owner_id 
        AND name_lower = NEW.name_lower 
        AND id != NEW.id
    ) THEN
        -- Return NULL to prevent insertion
        RETURN NULL;
    END IF;
    
    -- Ensure name_lower is always lowercase
    NEW.name_lower = LOWER(NEW.name);
    
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for tag deduplication
CREATE TRIGGER tag_deduplication_trigger
    BEFORE INSERT OR UPDATE ON tags
    FOR EACH ROW EXECUTE FUNCTION handle_tag_deduplication();
