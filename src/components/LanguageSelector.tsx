'use client';

import { useLanguage } from '@/context/LanguageContext';

const LANGUAGES = [
  { id: 'es', label: 'Español' },
  { id: 'en', label: 'English' },
] as const;

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center bg-black/50 border border-white/10 rounded-full p-1">
      {LANGUAGES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => setLanguage(id)}
          aria-label={label}
          aria-pressed={language === id}
          className={`min-w-9 h-9 px-2 text-xs font-semibold tracking-widest uppercase rounded-full transition-all duration-300 ${language === id
            ? 'bg-white text-black shadow-md'
            : 'text-zinc-400 hover:text-white'
            }`}
        >
          {id}
        </button>
      ))}
    </div>
  );
}
