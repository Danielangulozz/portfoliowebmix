import './globals.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import LanguageSelector from '@/components/LanguageSelector';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Daniel Angulo | Mix & Mastering Engineer',
  description: 'Productor Musical, Ingeniero de Mezcla y Mastering con 4 años de experiencia creando sonido de nivel mundial.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased bg-black text-[#f5f5f7] selection:bg-white selection:text-black">
        <LanguageProvider>
          <LanguageSelector />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
