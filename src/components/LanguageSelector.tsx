'use client';

import { useLanguage } from '@/context/LanguageContext';
import { usePathname } from 'next/navigation';

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center bg-black/50 backdrop-blur-xl border border-white/10 rounded-full p-1 shadow-2xl">
      <button
        onClick={() => setLanguage('es')}
        className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase rounded-full transition-all duration-300 ${
          language === 'es' 
            ? 'bg-white text-black shadow-md' 
            : 'text-zinc-500 hover:text-white'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase rounded-full transition-all duration-300 ${
          language === 'en' 
            ? 'bg-white text-black shadow-md' 
            : 'text-zinc-500 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}
