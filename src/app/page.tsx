import type { Metadata } from 'next';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import CaseStudy from '@/components/CaseStudy';
import Catalog from '@/components/Catalog';
import SpotifyPlaylist from '@/components/SpotifyPlaylist';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { getABPair } from '@/lib/abClips';
import { supabase } from '@/lib/supabase';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// La página se sirve ya generada. Al guardar desde el panel se actualiza al momento
// (ver app/admin/actions.ts); si eso falla, se renueva sola cada 5 minutos.
export const revalidate = 300;

async function getContent() {
  const [projects, gallery] = await Promise.all([
    supabase.from('projects').select('*').order('created_at', { ascending: false }),
    supabase.from('gallery').select('*').order('created_at', { ascending: false }),
  ]);

  const error = projects.error ?? gallery.error;
  if (error) {
    console.error('No se pudo leer Supabase:', error.message);
    // Con el sitio en línea, lanzar el error conserva la última versión buena de la
    // página. Al compilar no hay versión anterior: se publica sin proyectos y se corrige
    // en la siguiente renovación.
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw new Error(error.message);
  }

  return { projects: projects.data ?? [], gallery: gallery.data ?? [] };
}

export default async function Home() {
  const { projects, gallery } = await getContent();

  // Destaca el proyecto más reciente que tenga las dos pistas del comparador A/B
  const featuredProject = projects.find((project) => getABPair(project)) ?? projects[0] ?? null;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-black text-[#f5f5f7] font-sans overflow-x-hidden selection:bg-white selection:text-black">
        <Hero />
        <About galleryImages={gallery} />
        <CaseStudy featuredProject={featuredProject} />
        <Catalog projects={projects} />
        <SpotifyPlaylist />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
