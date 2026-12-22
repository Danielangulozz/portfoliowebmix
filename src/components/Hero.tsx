'use client';

import BackgroundVideo from '@/components/BackgroundVideo';
import { useLanguage } from '@/context/LanguageContext';
import { HERO_VIDEO } from '@/lib/media';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="inicio" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-black">
      {/* Video Background */}
      <BackgroundVideo sources={HERO_VIDEO} priority />

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center pt-24 pb-12">
        {/* Animación en CSS (no en JS) para que el título se vea antes de que cargue React */}
        <div className="space-y-6 sm:space-y-8 max-w-5xl animate-rise motion-reduce:animate-none">
          <span className="block text-secondary uppercase tracking-[0.1em] text-[10px] sm:tracking-[0.2em] sm:text-xs font-semibold">
            {t.hero.subtitle}
          </span>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tighter text-primary leading-[1.1]">
            {t.hero.title1} <br className="hidden md:block" />
            <span className="text-secondary inline-block">{t.hero.title2}</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-zinc-300 max-w-2xl mx-auto font-light leading-relaxed tracking-tight">
            {t.hero.description}
          </p>

          <div className="pt-4 sm:pt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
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
        </div>
      </div>
    </section>
  );
}
