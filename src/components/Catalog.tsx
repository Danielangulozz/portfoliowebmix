'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectRow } from '@/types/database';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import ABPlayer from '@/components/ABPlayer';
import { X } from 'lucide-react';
import { getABPair } from '@/lib/abClips';
import { parseRoles, roleLabel } from '@/lib/roles';
import { useDialog } from '@/lib/useDialog';

export default function Catalog({ projects }: { projects: ProjectRow[] }) {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectRow | null>(null);
  const dialogRef = useDialog(selectedProject !== null, () => setSelectedProject(null));
  const selectedPair = selectedProject && getABPair(selectedProject);

  return (
    <>
      <section className="py-32 relative bg-black" id="portafolio">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-20 text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-primary mb-4">{t.catalog.title}</h2>
              <p className="text-secondary font-light max-w-2xl mx-auto text-lg tracking-tight">
                {t.catalog.description}
              </p>
            </motion.div>
          </div>

          {/* Con uno o dos proyectos la grilla se centra, para que no quede un hueco a la derecha */}
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${projects.length < 3 ? 'max-w-4xl mx-auto' : 'lg:grid-cols-3'}`}>
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
                className="group relative bg-surface-light rounded-[2rem] overflow-hidden hover:bg-surface transition-all duration-300 flex flex-col border border-white/5 focus-within:border-white/40 shadow-lg hover:shadow-2xl hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative h-72 bg-surface overflow-hidden">
                  {project.image_url ? (
                    <Image src={project.image_url} alt={project.title} fill className="object-cover transition-transform duration-500 ease-out group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-secondary text-sm">
                      {t.catalog.coverPlaceholder}: {project.title}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300 pointer-events-none" />
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div>
                    <h3 className="text-2xl font-semibold text-primary tracking-tight">{project.title}</h3>
                    <p className="text-secondary mt-1">{project.artist}</p>
                  </div>
                  
                  <p className="text-[10px] text-secondary uppercase tracking-[0.2em] font-semibold mt-4">
                    {parseRoles(project.role).map((r) => roleLabel(r, t.roles)).join(', ')}
                  </p>
                  
                  <p className="text-sm text-secondary font-light line-clamp-2 mt-4 leading-relaxed">
                    {language === 'en' && project.description_en ? project.description_en : project.description}
                  </p>
                  
                  <div className="mt-auto pt-6">
                    {/* after:inset-0 hace que toda la tarjeta sea el área del botón */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`${t.catalog.viewDetails}: ${project.title}`}
                      className="w-full text-left text-sm text-primary font-medium tracking-tight border-t border-white/5 pt-4 outline-none after:absolute after:inset-0 after:content-['']"
                    >
                      {t.catalog.viewDetails} &rarr;
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              tabIndex={-1}
              className="outline-none bg-surface relative w-full max-w-4xl max-h-[90dvh] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 bg-black/50 hover:bg-black/80 p-2 rounded-full text-white transition-colors backdrop-blur-lg border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto overscroll-contain">
              {/* Cover Image */}
              <div className="relative h-64 sm:h-80 w-full shrink-0 bg-black">
                {selectedProject.image_url ? (
                  <Image src={selectedProject.image_url} alt={selectedProject.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 800px" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-secondary">
                    {t.catalog.coverPlaceholder}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-12 space-y-8">
                <div>
                  <h2 id="project-title" className="text-3xl sm:text-5xl font-semibold tracking-tighter text-primary">{selectedProject.title}</h2>
                  <p className="text-xl sm:text-2xl text-secondary mt-2 font-light">{selectedProject.artist}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {parseRoles(selectedProject.role).map((r) => (
                    <div key={r} className="px-4 py-2 rounded-full bg-white/5 text-sm text-primary border border-white/5">
                      {roleLabel(r, t.roles)}
                    </div>
                  ))}
                </div>

                {/* A/B Player */}
                {selectedPair && (
                  <ABPlayer unmixedAudioSrc={selectedPair.unmixed} masteredAudioSrc={selectedPair.mastered} />
                )}

                <div className="space-y-4">
                  <h3 className="text-sm uppercase tracking-widest text-secondary font-semibold">{t.catalog.aboutProject}</h3>
                  <p className="text-lg text-primary/80 font-light leading-relaxed">
                    {language === 'en' && selectedProject.description_en ? selectedProject.description_en : selectedProject.description}
                  </p>
                </div>

                {/* External Links */}
                <div className="pt-8 flex flex-wrap gap-4 border-t border-white/5">
                  {selectedProject.spotify_url && (
                    <a href={selectedProject.spotify_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1DB954] hover:bg-[#1ed760] text-black font-semibold transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
                      Spotify
                    </a>
                  )}
                  {selectedProject.apple_music_url && (
                    <a href={selectedProject.apple_music_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#fa243c] hover:bg-[#fc3c50] text-white font-semibold transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.153 11.537c-.126-2.529 2.063-3.805 2.16-3.865-1.173-1.714-3.003-1.948-3.66-1.972-1.554-.156-3.036.915-3.829.915-.793 0-1.996-.893-3.267-.868-1.637.024-3.149.951-3.993 2.417-1.705 2.956-.437 7.332 1.226 9.736.811 1.17 1.764 2.476 3.023 2.428 1.21-.048 1.67-.78 3.136-.78 1.464 0 1.879.78 3.135.804 1.28.024 2.102-1.144 2.91-2.32 1.054-1.54 1.488-3.036 1.512-3.109-.033-.013-2.909-1.116-2.909-4.301.002-3.006 2.449-4.485 2.553-4.55zM15.111 4.7c.66-.799 1.106-1.91 .985-3.02-.958.038-2.115.637-2.798 1.436-.61.716-1.14 1.848-.996 2.946 1.066.082 2.146-.563 2.809-1.362z"/></svg>
                      Apple Music
                    </a>
                  )}
                  {selectedProject.youtube_url && (
                    <a href={selectedProject.youtube_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF0000] hover:bg-[#ff3333] text-white font-semibold transition-colors">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                      YouTube
                    </a>
                  )}
                </div>
              </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
