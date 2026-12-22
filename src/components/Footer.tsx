'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="w-full bg-black py-12 border-t border-white/10 text-center relative z-10">
      <div className="container mx-auto px-6">
        <p className="text-secondary text-sm font-light" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} Daniel Angulo. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
