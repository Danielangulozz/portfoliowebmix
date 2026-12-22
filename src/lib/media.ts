import { VideoSource } from '@/components/BackgroundVideo';

// El video original es vertical. La versión "wide" es la franja central que se ve
// en pantallas horizontales, así que conserva el mismo encuadre y pesa menos.
export const HERO_VIDEO: VideoSource[] = [
  { src: '/media/hero-wide.mp4', poster: '/media/hero-wide.webp', media: '(min-aspect-ratio: 3/2)' },
  { src: '/media/hero-tall.mp4', poster: '/media/hero-tall.webp' },
];

export const SESSION_VIDEO: VideoSource[] = [
  { src: '/media/session.mp4', poster: '/media/session.webp' },
];
