'use client';

import { useState, useEffect } from 'react';
import { publishChanges } from '@/lib/publish';
import { parseRoles } from '@/lib/roles';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { ProjectRow } from '@/types/database';

const MAX_AUDIO_MB = 8;

export default function ProjectForm({ onSuccess, initialData }: { onSuccess: () => void, initialData?: ProjectRow | null }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Text Fields
  const [title, setTitle] = useState(initialData?.title || '');
  const [artist, setArtist] = useState(initialData?.artist || '');
  const [selectedRoles, setSelectedRoles] = useState<string[]>(parseRoles(initialData?.role));
  const [description, setDescription] = useState(initialData?.description || '');
  const [descriptionEn, setDescriptionEn] = useState(initialData?.description_en || '');
  
  // Link Fields
  const [spotifyUrl, setSpotifyUrl] = useState(initialData?.spotify_url || '');
  const [appleMusicUrl, setAppleMusicUrl] = useState(initialData?.apple_music_url || '');
  const [youtubeUrl, setYoutubeUrl] = useState(initialData?.youtube_url || '');

  // Files
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [audioUnmixed, setAudioUnmixed] = useState<File | null>(null);
  const [audioMastered, setAudioMastered] = useState<File | null>(null);

  // Existing File URLs
  const [existingImage, setExistingImage] = useState(initialData?.image_url || null);
  const [existingUnmixed, setExistingUnmixed] = useState(initialData?.audio_unmixed_url || null);
  const [existingMastered, setExistingMastered] = useState(initialData?.audio_mastered_url || null);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setArtist(initialData.artist);
      setSelectedRoles(parseRoles(initialData.role));
      setDescription(initialData.description || '');
      setDescriptionEn(initialData.description_en || '');
      setSpotifyUrl(initialData.spotify_url || '');
      setAppleMusicUrl(initialData.apple_music_url || '');
      setYoutubeUrl(initialData.youtube_url || '');
      setExistingImage(initialData.image_url || null);
      setExistingUnmixed(initialData.audio_unmixed_url || null);
      setExistingMastered(initialData.audio_mastered_url || null);
    }
  }, [initialData]);

  const uploadFile = async (file: File, folder: string) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('portfolio-media')
      .upload(filePath, file);

    if (uploadError) throw uploadError;
    
    const { data } = supabase.storage.from('portfolio-media').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = existingImage;
      let audioUnmixedUrl = existingUnmixed;
      let audioMasteredUrl = existingMastered;

      if (coverImage) imageUrl = await uploadFile(coverImage, 'images');
      if (audioUnmixed) audioUnmixedUrl = await uploadFile(audioUnmixed, 'audio');
      if (audioMastered) audioMasteredUrl = await uploadFile(audioMastered, 'audio');

      const projectData = {
        title,
        artist,
        role: selectedRoles.join(','),
        description,
        description_en: descriptionEn,
        image_url: imageUrl,
        audio_unmixed_url: audioUnmixedUrl,
        audio_mastered_url: audioMasteredUrl,
        spotify_url: spotifyUrl,
        apple_music_url: appleMusicUrl,
        youtube_url: youtubeUrl
      };

      if (initialData?.id) {
        const { error } = await supabase.from('projects').update(projectData).eq('id', initialData.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('projects').insert(projectData as any);
        if (error) throw error;
      }

      await publishChanges();
      alert(initialData ? 'Proyecto actualizado con éxito' : 'Proyecto subido con éxito');
      onSuccess();
      router.refresh();
    } catch (error: any) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const heavyAudio = [audioUnmixed, audioMastered].some(file => file && file.size > MAX_AUDIO_MB * 1024 * 1024);
  const incompletePair = Boolean(audioUnmixed || existingUnmixed) !== Boolean(audioMastered || existingMastered);

  const previewImage = coverImage ? URL.createObjectURL(coverImage) : existingImage;

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Título de la Canción</label>
            <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-white/30 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Artista(s)</label>
            <input required type="text" value={artist} onChange={e => setArtist(e.target.value)} className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-white/30 transition-colors" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-3">Roles en el Proyecto</label>
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'producer', label: 'Productor Musical' },
              { id: 'mix_engineer', label: 'Ingeniero de Mezcla' },
              { id: 'mastering_engineer', label: 'Ingeniero de Mastering' },
              { id: 'recording_engineer', label: 'Ingeniero de Grabación' },
              { id: 'arranger', label: 'Arreglista' },
              { id: 'composer', label: 'Compositor' },
              { id: 'beatmaker', label: 'Beatmaker' }
            ].map(r => (
              <label key={r.id} className={`cursor-pointer px-4 py-2 rounded-full border text-sm transition-all duration-300 ${selectedRoles.includes(r.id) ? 'bg-primary text-black border-primary font-semibold' : 'bg-transparent text-secondary border-white/10 hover:border-white/30'}`}>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedRoles.includes(r.id)}
                  onChange={() => setSelectedRoles(prev => prev.includes(r.id) ? prev.filter(role => role !== r.id) : [...prev, r.id])}
                />
                {r.label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-1">Descripción / Detalles Técnicos (Español)</label>
          <textarea required value={description} onChange={e => setDescription(e.target.value)} rows={4} className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2 text-white resize-none focus:outline-none focus:border-white/30 transition-colors" />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-1">Descripción / Detalles Técnicos (Inglés)</label>
          <textarea value={descriptionEn} onChange={e => setDescriptionEn(e.target.value)} rows={4} className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2 text-white resize-none focus:outline-none focus:border-white/30 transition-colors" />
        </div>

        <div className="border-t border-white/10 pt-6 space-y-4">
          <h3 className="text-lg font-medium text-white">Archivos Multimedia</h3>
          <div className="grid gap-6">
            
            {/* Cover Image */}
            <div className="p-4 border border-dashed border-white/20 rounded-xl bg-white/5">
              <label className="block text-sm font-medium text-zinc-400 mb-2">Portada / Foto</label>
              {existingImage && !coverImage && (
                <div className="flex items-center justify-between bg-zinc-900/50 p-3 rounded-lg mb-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img src={existingImage} className="w-8 h-8 rounded object-cover flex-shrink-0" alt="Preview" />
                    <span className="text-xs text-white truncate">{existingImage.split('/').pop()}</span>
                  </div>
                  <button type="button" onClick={() => setExistingImage(null)} className="text-red-400 hover:text-red-300 text-xs px-2">Quitar</button>
                </div>
              )}
              <input type="file" accept="image/*" onChange={e => setCoverImage(e.target.files?.[0] || null)} className="text-xs text-zinc-400 w-full" />
              {coverImage && <p className="text-xs text-green-400 mt-2">Nuevo archivo seleccionado: {coverImage.name}</p>}
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Para la comparativa A/B exporta el mismo fragmento (30 a 60 segundos) de las dos versiones, desde el mismo punto de inicio y en MP3 a 256 kbps. El volumen se iguala solo.
            </p>
            {heavyAudio && <p className="text-xs text-amber-400">Hay un audio de más de {MAX_AUDIO_MB} MB: tardará en cargar, sobre todo en celulares.</p>}
            {incompletePair && <p className="text-xs text-amber-400">Falta una de las dos versiones: la comparativa no se mostrará en la página.</p>}

            {/* Audio Unmixed */}
            <div className="p-4 border border-dashed border-white/20 rounded-xl bg-white/5">
              <label className="block text-sm font-medium text-zinc-400 mb-2">Audio Sin Mezclar (A)</label>
              {existingUnmixed && !audioUnmixed && (
                <div className="flex items-center justify-between bg-zinc-900/50 p-3 rounded-lg mb-3">
                  <span className="text-xs text-white truncate">{existingUnmixed.split('/').pop()}</span>
                  <button type="button" onClick={() => setExistingUnmixed(null)} className="text-red-400 hover:text-red-300 text-xs px-2">Quitar</button>
                </div>
              )}
              <input type="file" accept="audio/*" onChange={e => setAudioUnmixed(e.target.files?.[0] || null)} className="text-xs text-zinc-400 w-full" />
              {audioUnmixed && <p className="text-xs text-green-400 mt-2">Nuevo archivo: {audioUnmixed.name}</p>}
            </div>

            {/* Audio Mastered */}
            <div className="p-4 border border-dashed border-white/20 rounded-xl bg-white/5">
              <label className="block text-sm font-medium text-zinc-400 mb-2">Audio Masterizado (B)</label>
              {existingMastered && !audioMastered && (
                <div className="flex items-center justify-between bg-zinc-900/50 p-3 rounded-lg mb-3">
                  <span className="text-xs text-white truncate">{existingMastered.split('/').pop()}</span>
                  <button type="button" onClick={() => setExistingMastered(null)} className="text-red-400 hover:text-red-300 text-xs px-2">Quitar</button>
                </div>
              )}
              <input type="file" accept="audio/*" onChange={e => setAudioMastered(e.target.files?.[0] || null)} className="text-xs text-zinc-400 w-full" />
              {audioMastered && <p className="text-xs text-green-400 mt-2">Nuevo archivo: {audioMastered.name}</p>}
            </div>

          </div>
        </div>

      <div className="border-t border-white/10 pt-6 space-y-4">
        <h3 className="text-lg font-medium text-white">Enlaces a Plataformas</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Spotify URL</label>
            <input type="url" value={spotifyUrl} onChange={e => setSpotifyUrl(e.target.value)} className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Apple Music URL</label>
            <input type="url" value={appleMusicUrl} onChange={e => setAppleMusicUrl(e.target.value)} className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">YouTube URL</label>
            <input type="url" value={youtubeUrl} onChange={e => setYoutubeUrl(e.target.value)} className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-2 text-white" />
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-white hover:bg-zinc-200 text-black font-semibold rounded-xl px-4 py-4 transition-colors disabled:opacity-50 mt-6"
      >
        {loading ? 'Guardando...' : initialData ? 'Actualizar Proyecto' : 'Publicar Proyecto'}
      </button>
    </form>

    {/* Preview Column */}
    <div className="space-y-6 lg:border-l lg:border-white/5 lg:pl-12">
      <h3 className="text-xl font-semibold text-white border-b border-white/10 pb-4">Vista Previa (Landing Page)</h3>
      <div className="bg-surface-light rounded-[2rem] overflow-hidden border border-white/5 flex flex-col opacity-90 shadow-2xl">
        <div className="relative h-72 bg-surface overflow-hidden">
          {previewImage ? (
            <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-secondary text-sm">
              Sin Portada
            </div>
          )}
        </div>
        <div className="p-8 space-y-4">
          <div>
            <h3 className="text-2xl font-semibold text-primary">{title || 'Título de la Canción'}</h3>
            <p className="text-secondary font-medium">{artist || 'Artista(s)'}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedRoles.length > 0 ? selectedRoles.map(r => {
              const label = {
                producer: 'Productor Musical',
                mix_engineer: 'Ingeniero de Mezcla',
                mastering_engineer: 'Ingeniero de Mastering',
                recording_engineer: 'Ingeniero de Grabación',
                arranger: 'Arreglista',
                composer: 'Compositor',
                beatmaker: 'Beatmaker'
              }[r] || r;
              return <div key={r} className="px-3 py-1 rounded-full bg-surface text-xs text-primary border border-white/5">{label}</div>
            }) : <div className="px-3 py-1 rounded-full bg-surface text-xs text-primary border border-white/5">Sin Rol Asignado</div>}
          </div>
          <p className="text-secondary text-sm line-clamp-3 leading-relaxed">
            {description || 'Descripción del proyecto...'}
          </p>
        </div>
      </div>
    </div>
  </div>
  );
}
