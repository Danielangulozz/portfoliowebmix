'use client';

import { useState, useEffect } from 'react';
import ProjectForm from '@/components/admin/ProjectForm';
import { publishChanges } from '@/lib/publish';
import { supabase } from '@/lib/supabase';
import { ProjectRow, GalleryRow } from '@/types/database';

export default function AdminDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectRow | null>(null);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [gallery, setGallery] = useState<GalleryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'projects' | 'gallery'>('projects');
  const [uploadingGallery, setUploadingGallery] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const { data: projData } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    if (projData) setProjects(projData);

    const { data: galData } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
    if (galData) setGallery(galData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteProject = async (id: string, title: string) => {
    if (!window.confirm(`¿Estás seguro de que quieres eliminar el proyecto "${title}"?`)) return;
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      await publishChanges();
      fetchData();
    } catch (error: any) {
      alert('Error al eliminar: ' + error.message);
    }
  };

  const handleEditProject = (project: ProjectRow) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleUploadGalleryImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingGallery(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `gallery/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('portfolio-media')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('portfolio-media').getPublicUrl(filePath);

      const { error: dbError } = await supabase.from('gallery').insert({
        image_url: data.publicUrl
      });

      if (dbError) throw dbError;
      await publishChanges();
      fetchData();
    } catch (error: any) {
      alert('Error al subir imagen: ' + error.message);
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleDeleteGalleryImage = async (id: string) => {
    if (!window.confirm('¿Seguro que quieres eliminar esta foto?')) return;
    try {
      const { error } = await supabase.from('gallery').delete().eq('id', id);
      if (error) throw error;
      await publishChanges();
      fetchData();
    } catch (error: any) {
      alert('Error al eliminar foto: ' + error.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 mt-20 px-6 pb-32 min-h-screen bg-color-accent ">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 bg-color-accent/20 p-8 glass-panel rounded-3xl">
        <h1 className="text-3xl font-bold">Panel</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-6 py-2 rounded-full transition-colors font-semibold text-sm ${activeTab === 'projects' ? 'bg-white text-black' : 'bg-surface text-secondary hover:text-white'}`}
          >
            Proyectos
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-6 py-2 rounded-full transition-colors font-semibold text-sm ${activeTab === 'gallery' ? 'bg-white text-black' : 'bg-surface text-secondary hover:text-white'}`}
          >
            Galería
          </button>
        </div>
      </div>

      {activeTab === 'projects' && (
        <div className="space-y-6 bg-color-accent/20 border border-white/20 p-8 rounded-3xl">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h2 className="text-xl font-semibold">Proyectos Publicados</h2>
            <button
              onClick={() => {
                setEditingProject(null);
                setShowForm(!showForm);
              }}
              className="bg-white hover:bg-purple-600 text-black px-6 py-2 rounded-full transition-colors font-semibold text-sm"
            >
              {showForm ? 'Cancelar' : '+ Nuevo Proyecto'}
            </button>
          </div>

          {showForm ? (
            <div className="bg-surface p-8 rounded-3xl border border-white/5 shadow-2xl">
              <ProjectForm
                initialData={editingProject}
                onSuccess={() => {
                  setShowForm(false);
                  setEditingProject(null);
                  fetchData();
                }}
              />
            </div>
          ) : (
            <>
              {loading ? (
                <p className="text-secondary">Cargando proyectos...</p>
              ) : projects.length === 0 ? (
                <div className="text-center py-20 text-secondary bg-surface rounded-[2rem] border border-white/5">
                  <p>No hay proyectos aún. Selecciona "+ Nuevo Proyecto" para empezar.</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {projects.map((p) => (
                    <div key={p.id} className="flex items-center justify-between bg-surface p-4 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-4">
                        {p.image_url ? (
                          <img src={p.image_url} alt={p.title} className="w-12 h-12 rounded-lg object-cover" />
                        ) : (
                          <div className="w-12 h-12 bg-surface-light rounded-lg flex items-center justify-center text-xs text-secondary">Sin foto</div>
                        )}
                        <div>
                          <h4 className="font-semibold text-primary">{p.title}</h4>
                          <p className="text-xs text-secondary">{p.artist}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditProject(p)}
                          className="text-secondary hover:text-primary text-sm px-4 py-2 transition-colors"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteProject(p.id, p.title)}
                          className="text-red-400 hover:text-red-300 text-sm px-4 py-2 transition-colors"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === 'gallery' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h2 className="text-xl font-semibold">Fotos de Estudio / Sobre Mí</h2>
            <label className="bg-white hover:bg-zinc-200 text-black px-6 py-2 rounded-full transition-colors font-semibold text-sm cursor-pointer">
              {uploadingGallery ? 'Subiendo...' : '+ Añadir Foto'}
              <input type="file" accept="image/*" className="hidden" onChange={handleUploadGalleryImage} disabled={uploadingGallery} />
            </label>
          </div>

          <p className="text-sm text-secondary">Estas imágenes aparecerán aleatoriamente o en orden en la cuadrícula de la sección "Sobre Mí".</p>

          {loading ? (
            <p className="text-secondary">Cargando galería...</p>
          ) : gallery.length === 0 ? (
            <div className="text-center py-20 text-secondary bg-surface rounded-[2rem] border border-white/5">
              <p>No hay fotos en la galería. Añade una para mejorar la sección "Sobre Mí".</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {gallery.map((g) => (
                <div key={g.id} className="group relative aspect-square bg-surface rounded-2xl overflow-hidden border border-white/5">
                  <img src={g.image_url} alt="Gallery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => handleDeleteGalleryImage(g.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-medium text-sm transition-colors shadow-lg"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
