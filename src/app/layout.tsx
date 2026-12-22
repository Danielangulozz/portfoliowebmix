import './globals.css';
import { Inter } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import Providers from '@/components/Providers';
import { site } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const title = 'Daniel Angulo | Mix & Mastering Engineer';
const description =
  'Productor musical e ingeniero de mezcla y mastering con más de 4 años de experiencia. Escucha el antes y el después de mis mezclas.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  // La imagen para compartir es app/opengraph-image.jpg
  openGraph: {
    title,
    description,
    siteName: site.name,
    locale: 'es_CO',
    alternateLocale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = {
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased bg-black text-[#f5f5f7] selection:bg-white selection:text-black">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
