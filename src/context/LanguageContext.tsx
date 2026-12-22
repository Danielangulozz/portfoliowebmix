'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { en } from '@/locales/en';
import { es } from '@/locales/es';

type Language = 'es' | 'en';
type Dictionary = typeof es;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // El servidor siempre envía la página completa en español (así la ven Google y las
  // vistas previas de enlaces). Si la persona eligió inglés antes, se cambia al cargar.
  const [language, setLanguage] = useState<Language>('es');

  useEffect(() => {
    try {
      if (localStorage.getItem('lang') === 'en') setLanguage('en');
    } catch {
      // Almacenamiento bloqueado: se queda en español.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Almacenamiento bloqueado: el cambio vale solo para esta visita.
    }
  };

  const t = language === 'es' ? es : en;

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
