'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import { GalleryRow } from '@/types/database';
import { X } from 'lucide-react';

export default function About({ galleryImages = [] }: { galleryImages?: GalleryRow[] }) {
  const { t } = useLanguage();
  const [showGallery, setShowGallery] = useState(false);

  return (
    <>
      <section className="py-32 relative bg-black" id="about">
        {/* Studio Background */}
        <div 
          className="absolute inset-0 z-0 opacity-40 bg-[url('/estudio.jpg')] bg-cover bg-center bg-no-repeat"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-0" />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Bio Text */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 glass p-8 md:p-12 rounded-[2rem]"
            >
              <div>
                <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-primary">{t.about.title}</h2>
                <p className="text-xl text-secondary mt-2 tracking-tight">{t.about.subtitle}</p>
              </div>
              
              <div className="space-y-6 text-lg text-secondary font-light leading-relaxed">
                <p>{t.about.bio1}</p>
                <p>{t.about.bio2}</p>
                <p className="text-primary font-medium">{t.about.bio3}</p>
              </div>

              <div className="pt-8 border-t border-white/10">
                <h3 className="text-xl font-semibold text-primary mb-2">{t.about.recordingTitle}</h3>
                <p className="text-secondary font-light">{t.about.recordingDesc}</p>
              </div>
            </motion.div>

            {/* Images Grid */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-4 h-[600px]"
            >
              <div className="space-y-4 h-full">
                {/* Profile Image */}
                <div className="h-[60%] rounded-[2rem] overflow-hidden bg-surface relative shadow-2xl">
                  <Image src="/daniel1.jpg" alt="Daniel Angulo" fill className="object-cover" sizes="(max-width: 768px) 50vw, 300px" priority />
                </div>
                {/* Secondary profile image */}
                <div className="h-[40%] rounded-[2rem] overflow-hidden bg-surface relative shadow-2xl group cursor-pointer" onClick={() => galleryImages.length > 0 && setShowGallery(true)}>
                  <Image src="/daniel2.jpg" alt="Daniel Angulo Trabajando" fill className="object-cover" sizes="(max-width: 768px) 50vw, 300px" />
                  {galleryImages.length > 0 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
                        {t.gallery.morePhotos.replace('{count}', String(galleryImages.length))}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Recording Session Video */}
              <div className="h-full rounded-[2rem] overflow-hidden bg-surface relative mt-12 shadow-2xl">
                <video autoPlay loop muted playsInline onEnded={(e) => e.currentTarget.play()} className="absolute inset-0 w-full h-full object-cover">
                  <source src="/video2.mp4" type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
            onClick={() => setShowGallery(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-surface relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-white/10 shadow-2xl p-8"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowGallery(false)}
                className="absolute top-6 right-6 z-10 bg-black/50 hover:bg-black/80 p-2 rounded-full text-white transition-colors backdrop-blur-lg border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h2 className="text-3xl font-semibold text-primary mb-8">{t.gallery.title}</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryImages.map((img, idx) => (
                  <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden bg-black border border-white/5 shadow-lg">
                    <Image 
                      src={img.image_url} 
                      alt={`Gallery ${idx}`} 
                      fill 
                      className="object-cover hover:scale-105 transition-transform duration-700 ease-out" 
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
