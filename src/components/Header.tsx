'use client';

import { useEffect, useState } from 'react';
import LanguageSelector from '@/components/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';

export default function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#portafolio', label: t.nav.portfolio },
    { href: '#contacto', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${scrolled
        ? 'bg-black/80 backdrop-blur-xl border-white/10'
        : 'bg-transparent border-transparent'
        }`}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-3">
        <a href="#inicio" className="hidden sm:block font-semibold tracking-tight text-primary">
          Daniel Angulo
        </a>
        <nav aria-label={t.nav.label} className="flex items-center gap-4 sm:gap-8 sm:ml-auto sm:mr-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-3 text-[13px] sm:text-sm text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <LanguageSelector />
      </div>
    </header>
  );
}
