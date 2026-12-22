'use client';

import { motion } from 'framer-motion';
import ABPlayer from '@/components/ABPlayer';
import { ProjectRow } from '@/types/database';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import { getABPair } from '@/lib/abClips';
import { parseRoles, roleLabel } from '@/lib/roles';

export default function CaseStudy({ featuredProject }: { featuredProject: ProjectRow | null }) {
  const { t, language } = useLanguage();

  if (!featuredProject) return null;

  const pair = getABPair(featuredProject);

  return (
    <section className="py-32 relative overflow-hidden bg-black" id="casestudy">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 md:flex-1"
          >
            <span className="text-secondary tracking-widest uppercase text-xs font-semibold">{t.casestudy.tag}</span>
            <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter text-primary">{featuredProject.artist} <br/><span className="text-secondary">{featuredProject.title}</span></h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-2 md:max-w-md md:justify-end"
          >
            {parseRoles(featuredProject.role).map((r) => (
              <div key={r} className="px-5 py-2 rounded-full bg-surface text-sm text-primary border border-white/5">
                {roleLabel(r, t.roles)}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Media / Visuals */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[420px] md:h-[600px] w-full rounded-[2rem] overflow-hidden group bg-surface border border-white/5"
          >
            {featuredProject.image_url ? (
              <Image src={featuredProject.image_url} alt={featuredProject.title} fill className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-secondary">{t.casestudy.placeholderImg}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 pointer-events-none" />
          </motion.div>

          {/* Details & Embed */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-primary">{t.casestudy.process}</h3>
              <p className="text-secondary leading-relaxed font-light text-lg whitespace-pre-wrap tracking-tight">
                {language === 'en' && featuredProject.description_en ? featuredProject.description_en : featuredProject.description}
              </p>
            </div>

            {/* A/B Player */}
            {pair && (
              <div className="pt-6 border-t border-surface">
                <ABPlayer unmixedAudioSrc={pair.unmixed} masteredAudioSrc={pair.mastered} />
              </div>
            )}
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
