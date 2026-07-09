export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          created_at: string
          title: string
          artist: string
          role: string
          description: string | null
          description_en: string | null
          image_url: string | null
          audio_unmixed_url: string | null
          audio_mastered_url: string | null
          spotify_url: string | null
          apple_music_url: string | null
          youtube_url: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          title: string
          artist: string
          role: string
          description?: string | null
          description_en?: string | null
          image_url?: string | null
          audio_unmixed_url?: string | null
          audio_mastered_url?: string | null
          spotify_url?: string | null
          apple_music_url?: string | null
          youtube_url?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          title?: string
          artist?: string
          role?: string
          description?: string | null
          description_en?: string | null
          image_url?: string | null
          audio_unmixed_url?: string | null
          audio_mastered_url?: string | null
          spotify_url?: string | null
          apple_music_url?: string | null
          youtube_url?: string | null
        }
        Relationships: []
      }
      gallery: {
        Row: {
          id: string
          created_at: string
          image_url: string
        }
        Insert: {
          id?: string
          created_at?: string
          image_url: string
        }
        Update: {
          id?: string
          created_at?: string
          image_url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type ProjectRow = Database['public']['Tables']['projects']['Row'];
export type GalleryRow = Database['public']['Tables']['gallery']['Row'];
