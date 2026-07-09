import Image from 'next/image';
import { Metadata } from 'next';
import ABPlayer from '@/components/ABPlayer';
import { projects } from '@/data/projects';
import { Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Daniel Angulo | Mix & Mastering Engineer',
  description: 'Productor Musical, Ingeniero de Mezcla y Mastering con más de 4 años de experiencia.',
  openGraph: {
    title: 'Daniel Angulo | Elite Mix & Mastering',
    description: 'Productor Musical, Ingeniero de Mezcla y Mastering.',
    url: 'https://tudominio.com',
    siteName: 'Daniel Angulo Studio',
    images: [
      {
        url: 'https://tudominio.com/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Daniel Angulo - Mix & Mastering Studio',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
};

import Hero from '@/components/Hero';
import About from '@/components/About';
import CaseStudy from '@/components/CaseStudy';
import Catalog from '@/components/Catalog';
import SpotifyPlaylist from '@/components/SpotifyPlaylist';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';

export const revalidate = 0; // Disable cache so projects appear immediately

export default async function Home() {
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  const { data: gallery } = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false });

  // Feature the most recent project (latest upload)
  const featuredProject = projects?.[0] || null;

  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] font-sans overflow-x-hidden selection:bg-white selection:text-black">
      <Hero />
      <About galleryImages={gallery || []} />
      <CaseStudy featuredProject={featuredProject || null} />
      <Catalog projects={projects || []} />
      <SpotifyPlaylist />
      <Contact />
      <Footer />
    </main>
  );
}
