'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export default function SpotifyPlaylist() {
  const { t } = useLanguage();

  return (
    <section className="py-32 relative overflow-hidden bg-black" id="playlist">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-16 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-primary mb-4">{t.playlist.title}</h2>
            <p className="text-secondary font-light max-w-2xl mx-auto text-lg tracking-tight">
              {t.playlist.description}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] overflow-hidden bg-surface-light border border-white/5"
        >
          <iframe
            title={`Spotify: ${t.playlist.title}`}
            src="https://open.spotify.com/embed/playlist/0Dn8slHsmqzmyDPZlCRX3V?utm_source=generator&theme=0"
            width="100%"
            height="450"
            allowFullScreen={false}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="bg-transparent"
            style={{ borderRadius: '2rem' }}
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
