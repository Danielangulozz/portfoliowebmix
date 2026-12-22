'use client';

import { Mail, Instagram, MessageCircle, Video } from 'lucide-react';
import { motion } from 'framer-motion';
import BackgroundVideo from '@/components/BackgroundVideo';
import { useLanguage } from '@/context/LanguageContext';
import { HERO_VIDEO } from '@/lib/media';
import { site } from '@/lib/site';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section className="py-32 relative bg-black overflow-hidden" id="contacto">
      {/* Video Background */}
      <div className="absolute inset-0 opacity-20">
        <BackgroundVideo sources={HERO_VIDEO} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="glass p-8 md:p-16 rounded-[2rem] flex flex-col items-center text-center space-y-10 shadow-2xl"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-primary">{t.contact.title}</h2>
            <p className="text-secondary max-w-xl mx-auto text-lg font-light tracking-tight">
              {t.contact.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 w-full">
            <a 
              href="mailto:danielangulomz26@gmail.com"
              className="flex items-center gap-2 sm:gap-3 px-4 sm:px-8 py-4 rounded-full bg-surface hover:bg-surface-light border border-white/10 text-primary text-[13px] sm:text-base font-medium transition-colors w-full sm:w-auto justify-center shadow-sm break-all"
            >
              <Mail className="w-5 h-5 shrink-0" />
              danielangulomz26@gmail.com
            </a>
            
            <a 
              href="https://wa.me/573026489972" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-black font-semibold hover:bg-white/90 transition-colors shadow-md w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>

          <div className="pt-12 border-t border-white/5 flex items-center justify-center gap-12 w-full">
            <a href="https://instagram.com/danielangulozz" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors flex flex-col items-center gap-3">
              <Instagram className="w-6 h-6" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Instagram</span>
            </a>
            {site.tiktok && (
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors flex flex-col items-center gap-3">
                <Video className="w-6 h-6" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">TikTok</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
