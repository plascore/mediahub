import { createClient } from '@supabase/supabase-js'

// Only create client if environment variables are available
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Types for our database schema
export interface Database {
  public: {
    Tables: {
      media: {
        Row: {
          id: string
          owner_id: string
          type: 'image' | 'video' | 'audio' | 'text'
          name: string
          description: string | null
          source: 'upload' | 'external'
          file_path: string | null
          external_url: string | null
          mime_type: string
          size_bytes: number
          duration_seconds: number | null
          width: number | null
          height: number | null
          poster_path: string | null
          cover_path: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          type: 'image' | 'video' | 'audio' | 'text'
          name: string
          description?: string | null
          source: 'upload' | 'external'
          file_path?: string | null
          external_url?: string | null
          mime_type: string
          size_bytes: number
          duration_seconds?: number | null
          width?: number | null
          height?: number | null
          poster_path?: string | null
          cover_path?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          type?: 'image' | 'video' | 'audio' | 'text'
          name?: string
          description?: string | null
          source?: 'upload' | 'external'
          file_path?: string | null
          external_url?: string | null
          mime_type?: string
          size_bytes?: number
          duration_seconds?: number | null
          width?: number | null
          height?: number | null
          poster_path?: string | null
          cover_path?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      tags: {
        Row: {
          id: string
          owner_id: string
          name: string
          name_lower: string
          created_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          name: string
          name_lower: string
          created_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          name?: string
          name_lower?: string
          created_at?: string
        }
      }
      media_tags: {
        Row: {
          media_id: string
          tag_id: string
        }
        Insert: {
          media_id: string
          tag_id: string
        }
        Update: {
          media_id?: string
          tag_id?: string
        }
      }
      playlists: {
        Row: {
          id: string
          owner_id: string
          name: string
          description: string | null
          cover_path: string | null
          created_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          name: string
          description?: string | null
          cover_path?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          name?: string
          description?: string | null
          cover_path?: string | null
          created_at?: string
        }
      }
      playlist_items: {
        Row: {
          playlist_id: string
          media_id: string
          position: number
          added_at: string
        }
        Insert: {
          playlist_id: string
          media_id: string
          position: number
          added_at?: string
        }
        Update: {
          playlist_id?: string
          media_id?: string
          position?: number
          added_at?: string
        }
      }
    }
  }
}
