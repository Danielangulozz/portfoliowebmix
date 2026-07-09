'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Video Background */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        onEnded={(e) => e.currentTarget.play()}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/video1.mp4" type="video/mp4" />
      </video>
      
      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 max-w-5xl"
        >
          <span className="text-secondary uppercase tracking-[0.2em] text-xs font-semibold">
            {t.hero.subtitle}
          </span>
          
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter text-primary leading-[1.1]">
            {t.hero.title1} <br className="hidden md:block" />
            <span className="text-secondary">{t.hero.title2}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto font-light leading-relaxed tracking-tight">
            {t.hero.description}
          </p>

          <div className="pt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#contacto" 
              className="px-8 py-3 rounded-full bg-[#f5f5f7] text-black font-medium tracking-wide hover:scale-[1.02] transition-transform duration-300"
            >
              {t.hero.cta1}
            </a>
            <a 
              href="#portafolio" 
              className="group px-8 py-3 rounded-full bg-transparent text-[#f5f5f7] hover:bg-white/10 transition-colors duration-300 font-medium tracking-wide flex items-center gap-2"
            >
              {t.hero.cta2} <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
