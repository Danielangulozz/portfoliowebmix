-- Ejecuta este script en el SQL Editor de tu Dashboard de Supabase
-- Después ejecuta supabase_security.sql: las políticas de aquí dejan escribir a cualquier usuario registrado.

-- 1. Crear tabla de proyectos
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  role TEXT NOT NULL,
  description TEXT,
  description_en TEXT,
  image_url TEXT,
  audio_unmixed_url TEXT,
  audio_mastered_url TEXT,
  spotify_url TEXT,
  apple_music_url TEXT,
  youtube_url TEXT
);

-- Habilitar RLS pero permitir lectura pública (Cualquiera puede leer el catálogo)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.projects FOR SELECT USING (true);
CREATE POLICY "Users can insert their own projects." ON public.projects FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update their own projects." ON public.projects FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Users can delete their own projects." ON public.projects FOR DELETE USING (auth.role() = 'authenticated');

-- 2. Crear Storage Bucket para los medios
INSERT INTO storage.buckets (id, name, public) VALUES ('portfolio-media', 'portfolio-media', true);

-- Políticas para el Bucket
CREATE POLICY "Media public access" ON storage.objects FOR SELECT USING (bucket_id = 'portfolio-media');
CREATE POLICY "Media authenticated insert" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'portfolio-media' AND auth.role() = 'authenticated');
