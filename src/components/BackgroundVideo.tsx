'use client';

import { useEffect, useRef, useState } from 'react';

export type VideoSource = { src: string; poster: string; media?: string };

interface BackgroundVideoProps {
  /** Se usa la primera versión cuyo `media` coincida con la pantalla; la última no lleva `media`. */
  sources: VideoSource[];
  /** Solo para el video de la portada: su imagen fija es lo primero que se ve. */
  priority?: boolean;
}

/**
 * Video decorativo con imagen fija debajo. Se descarga cuando está cerca de la
 * pantalla y se pausa al salir de ella. Con "reducir movimiento" o ahorro de
 * datos activado, solo se muestra la imagen.
 */
export default function BackgroundVideo({ sources, priority = false }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          // La primera vez arranca en el efecto de abajo, cuando ya hay fuentes
          if (video.currentSrc) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (load) ref.current?.play().catch(() => {});
  }, [load]);

  const fallback = sources[sources.length - 1];

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <picture>
        {sources.slice(0, -1).map(({ poster, media }) => (
          <source key={poster} srcSet={poster} media={media} />
        ))}
        <img
          src={fallback.poster}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        loop
        muted
        playsInline
        preload="none"
        tabIndex={-1}
        onPlaying={() => setReady(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
      >
        {load && sources.map(({ src, media }) => <source key={src} src={src} media={media} type="video/mp4" />)}
      </video>
    </div>
  );
}
