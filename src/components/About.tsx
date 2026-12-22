'use client';

// Importamos hooks de React
import { useState } from 'react';
// Importamos framer-motion para las animaciones (optimizadas para móvil)
import { motion, AnimatePresence } from 'framer-motion';
// Contexto de idioma para textos dinámicos
import { useLanguage } from '@/context/LanguageContext';
// Componente Image de Next.js para carga optimizada de imágenes
import Image from 'next/image';
// Tipos de datos para la galería
import { GalleryRow } from '@/types/database';
// Icono para cerrar el modal
import { X } from 'lucide-react';
import BackgroundVideo from '@/components/BackgroundVideo';
import { SESSION_VIDEO } from '@/lib/media';
import { useDialog } from '@/lib/useDialog';

export default function About({ galleryImages = [] }: { galleryImages?: GalleryRow[] }) {
  // Obtenemos los textos de la traducción actual
  const { t } = useLanguage();
  
  // Estado que controla si el modal de la galería de fotos está abierto o cerrado
  const [showGallery, setShowGallery] = useState(false);
  const dialogRef = useDialog(showGallery, () => setShowGallery(false));

  return (
    <>
      {/* Sección principal. py-32 da padding vertical, bg-black asegura fondo oscuro */}
      <section className="py-24 md:py-32 relative bg-black" id="about">
        
        {/* Imagen de fondo del estudio. Se usa opacidad baja (60%) para que no compita con el texto */}
        <div className="absolute inset-0 z-0 opacity-40 md:opacity-60">
          <Image src="/estudio.jpg" alt="" fill sizes="100vw" quality={60} className="object-cover" />
        </div>
        {/* Gradiente oscuro sobre la imagen para mejorar la lectura del texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black z-0" />

        {/* Contenedor principal de los elementos (zIndex 10 para estar sobre el fondo) */}
        <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

            {/* --- BLOQUE DE TEXTO (BIOGRAFÍA) --- */}
            <motion.div
              // Estado inicial de la animación (invisible y desplazado hacia abajo)
              initial={{ opacity: 0, y: 30 }}
              // Estado al hacer scroll y entrar en pantalla (visible y en su lugar)
              whileInView={{ opacity: 1, y: 0 }}
              // viewport={{ once: true }} ASEGURA que solo se anime una vez y NO se desaparezca al hacer scroll arriba/abajo
              // amount: 0.1 significa que con que un 10% del elemento se vea, arranca la animación (ideal para móviles)
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6 md:space-y-8 glass p-6 md:p-12 rounded-[2rem]"
            >
              <div>
                {/* Título de la sección */}
                <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-primary">{t.about.title}</h2>
                {/* Subtítulo */}
                <p className="text-lg md:text-xl text-secondary mt-2 tracking-tight">{t.about.subtitle}</p>
              </div>

              {/* Párrafos de la biografía */}
              <div className="space-y-4 md:space-y-6 text-base md:text-lg text-secondary font-light leading-relaxed">
                <p>{t.about.bio1}</p>
                <p>{t.about.bio2}</p>
                {/* Destacamos el último texto con color primario (blanco puro) y más grosor */}
                <p className="text-primary font-medium">{t.about.bio3}</p>
              </div>

              {/* Bloque inferior del texto (Recording Title) */}
              <div className="pt-6 md:pt-8 border-t border-white/10">
                <h3 className="text-lg md:text-xl font-semibold text-primary mb-2">{t.about.recordingTitle}</h3>
                <p className="text-sm md:text-base text-secondary font-light">{t.about.recordingDesc}</p>
              </div>
            </motion.div>

            {/* --- BLOQUE DE IMÁGENES Y VIDEO --- */}
            <motion.div
              // Animación más simple en móvil para evitar tirones: solo fade-in
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              // once: true es CRUCIAL para que no desaparezcan cuando haces scroll
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="grid grid-cols-2 gap-3 md:gap-4 h-[450px] md:h-[600px]"
            >
              {/* Columna Izquierda (2 fotos) */}
              <div className="space-y-3 md:space-y-4 h-full flex flex-col">
                
                {/* Foto principal (Daniel) */}
                <div className="flex-[3] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-surface relative shadow-2xl">
                  <Image 
                    src="/daniel1.jpg" 
                    alt="Daniel Angulo" 
                    fill 
                    className="object-cover" 
                    sizes="(max-width: 768px) 50vw, 300px" 
                  />
                </div>
                
                {/* Foto secundaria (Botón para abrir galería) */}
                {/* Al hacer onClick, abrimos el estado 'showGallery' */}
                <button
                  type="button"
                  disabled={galleryImages.length === 0}
                  className="flex-[2] w-full rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-surface relative shadow-2xl group"
                  onClick={() => setShowGallery(true)}
                >
                  <Image 
                    src="/daniel2.jpg" 
                    alt="Daniel Angulo Trabajando" 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-105" 
                    sizes="(max-width: 768px) 50vw, 300px" 
                  />
                  
                  {/* Capa oscura (overlay) que aparece al pasar el ratón (hover) */}
                  {galleryImages.length > 0 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-xs md:text-sm font-medium bg-black/60 px-3 md:px-4 py-1.5 md:py-2 rounded-full backdrop-blur-sm">
                        {/* Texto de "Ver más fotos" que viene del archivo de idiomas */}
                        {t.gallery.morePhotos.replace('{count}', String(galleryImages.length))}
                      </span>
                    </div>
                  )}
                </button>
              </div>

              {/* Columna Derecha (Video de sesión) */}
              <div className="h-full rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-surface relative mt-8 md:mt-12 shadow-2xl">
                <BackgroundVideo sources={SESSION_VIDEO} />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- MODAL DE GALERÍA DE FOTOS --- */}
      {/* AnimatePresence permite animar el componente cuando se "desmonta" (al cerrarlo) */}
      <AnimatePresence>
        {showGallery && (
          // Contenedor oscuro principal del Modal
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // Fondo semitransparente con desenfoque. Al hacer click fuera de la caja, cerramos el modal
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/95 md:bg-black/90 md:backdrop-blur-md"
            onClick={() => setShowGallery(false)}
          >
            {/* Caja blanca/oscura interna del Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              // onClick={e => e.stopPropagation()} evita que al hacer click dentro de la caja se cierre el modal
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-title"
              tabIndex={-1}
              className="outline-none bg-surface relative w-full max-w-6xl max-h-[90dvh] overflow-hidden flex flex-col rounded-[1.5rem] md:rounded-[2rem] border border-white/10 shadow-2xl p-6 md:p-8"
              onClick={e => e.stopPropagation()}
            >
              {/* Botón X para cerrar (Esquina superior derecha) */}
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setShowGallery(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-10 bg-black/60 hover:bg-black/80 p-2 rounded-full text-white transition-colors border border-white/10"
              >
                <X className="w-5 h-5 md:w-6 md:h-6" />
              </button>

              {/* Título del Modal */}
              <h2 id="gallery-title" className="text-2xl md:text-3xl font-semibold text-primary mb-6 md:mb-8 pr-12">{t.gallery.title}</h2>

              {/* Grid (Grilla) de las imágenes de la galería (1 columna móvil, 2 tablet, 3 escritorio) */}
              <div className="overflow-y-auto overscroll-contain">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {galleryImages.map((img, idx) => (
                  <div key={img.id} className="relative aspect-square rounded-xl md:rounded-2xl overflow-hidden bg-black border border-white/5 shadow-lg group">
                    <Image
                      src={img.image_url}
                      alt={t.gallery.photoAlt.replace('{n}', String(idx + 1))}
                      fill
                      // loading lazy hace que las fotos no carguen todas de golpe (optimiza rendimiento)
                      loading="lazy"
                      // hover:scale-110 hace el zoom al poner el ratón encima (solo visible en PC)
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                ))}
              </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
