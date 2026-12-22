'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Play, Pause, Headphones, Disc3, LoaderCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { matchGains, measureLoudness } from '@/lib/loudness';

interface ABPlayerProps {
  unmixedAudioSrc: string;
  masteredAudioSrc: string;
}

type Status = 'idle' | 'loading' | 'playing' | 'error';

type Tracks = {
  buffers: [AudioBuffer, AudioBuffer];
  /** Ganancia que iguala el volumen de cada pista */
  match: [number, number];
  /** Duración común: las dos pistas repiten en el mismo punto */
  duration: number;
};

type Playback = { sources: AudioBufferSourceNode[]; gains: [GainNode, GainNode]; startedAt: number };

const PLAY_EVENT = 'abplayer:play';

// Un solo AudioContext para toda la página: iOS limita cuántos se pueden crear.
let sharedContext: AudioContext | null = null;
function getContext() {
  sharedContext ??= new AudioContext();
  return sharedContext;
}

async function loadBuffer(ctx: AudioContext, url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return ctx.decodeAudioData(await response.arrayBuffer());
}

/**
 * Usa Web Audio y no dos etiquetas <audio>: en iPhone el volumen de <audio> no se
 * puede cambiar desde la web, y así las dos pistas arrancan en la misma muestra.
 */
export default function ABPlayer({ unmixedAudioSrc, masteredAudioSrc }: ABPlayerProps) {
  const { t } = useLanguage();
  const id = useId();
  const [status, setStatus] = useState<Status>('idle');
  const [mix, setMix] = useState(100); // 0 = sin mezclar, 100 = masterizado

  const mixRef = useRef(mix);
  const tracksRef = useRef<Tracks | null>(null);
  const playbackRef = useRef<Playback | null>(null);
  const positionRef = useRef(0);
  // Cambia con cada play/stop, para descartar cargas que terminan tarde
  const requestRef = useRef(0);

  const gainsFor = (value: number, match: [number, number]): [number, number] => [
    (1 - value / 100) * match[0],
    (value / 100) * match[1],
  ];

  const stop = useCallback(() => {
    requestRef.current++;
    const playback = playbackRef.current;
    if (playback && tracksRef.current) {
      const elapsed = Math.max(0, getContext().currentTime - playback.startedAt);
      positionRef.current = (positionRef.current + elapsed) % tracksRef.current.duration;
      playback.sources.forEach((source) => {
        source.stop();
        source.disconnect();
      });
      playback.gains.forEach((gain) => gain.disconnect());
    }
    playbackRef.current = null;
    setStatus('idle');
  }, []);

  // Al cambiar de proyecto o cerrar la ventana, se detiene y se olvidan las pistas
  useEffect(() => {
    return () => {
      stop();
      tracksRef.current = null;
      positionRef.current = 0;
    };
  }, [unmixedAudioSrc, masteredAudioSrc, stop]);

  // Solo suena un comparador a la vez
  useEffect(() => {
    const onOtherPlay = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) stop();
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(PLAY_EVENT, onOtherPlay);
  }, [id, stop]);

  const play = async () => {
    const request = ++requestRef.current;
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: id }));

    try {
      const ctx = getContext();
      // En iPhone, permite que suene aunque el interruptor de silencio esté activo
      const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
      if (session) session.type = 'playback';
      // Tiene que llamarse dentro del toque, antes de cualquier espera
      const resumed = ctx.resume();

      if (!tracksRef.current) {
        setStatus('loading');
        const buffers = await Promise.all([loadBuffer(ctx, unmixedAudioSrc), loadBuffer(ctx, masteredAudioSrc)]);
        const [a, b] = await Promise.all(buffers.map(measureLoudness));
        if (request !== requestRef.current) return;
        tracksRef.current = {
          buffers,
          match: matchGains(a, b),
          duration: Math.min(buffers[0].duration, buffers[1].duration),
        };
      }
      await resumed;
      if (request !== requestRef.current) return;

      const { buffers, match, duration } = tracksRef.current;
      const levels = gainsFor(mixRef.current, match);
      const startAt = ctx.currentTime + 0.05;

      const nodes = buffers.map((buffer, i) => {
        const gain = ctx.createGain();
        gain.gain.value = levels[i];
        gain.connect(ctx.destination);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.loopEnd = duration;
        source.connect(gain);
        source.start(startAt, positionRef.current);
        return { source, gain };
      });

      playbackRef.current = {
        sources: nodes.map((n) => n.source),
        gains: [nodes[0].gain, nodes[1].gain],
        startedAt: startAt,
      };
      setStatus('playing');
    } catch (error) {
      console.error('No se pudo reproducir la comparación A/B', error);
      if (request === requestRef.current) setStatus('error');
    }
  };

  const changeMix = (value: number) => {
    setMix(value);
    mixRef.current = value;
    const playback = playbackRef.current;
    if (!playback || !tracksRef.current) return;
    const now = getContext().currentTime;
    gainsFor(value, tracksRef.current.match).forEach((level, i) => {
      playback.gains[i].gain.setTargetAtTime(level, now, 0.015);
    });
  };

  const active = status === 'playing' || status === 'loading';

  return (
    <div className="relative w-full max-w-2xl mx-auto p-6 sm:p-8 rounded-[2rem] bg-surface/80 backdrop-blur-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
      {/* Background ambient glow that shifts with the slider */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mix}%, rgba(255,255,255,0.1) 0%, transparent 60%)`
        }}
      />

      <div className="flex flex-col items-center gap-8 relative z-10">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-semibold tracking-tight text-primary">{t.ab.title}</h3>
          <p className="text-sm text-secondary font-light">{t.ab.hint}</p>
        </div>

        <motion.button
          type="button"
          onClick={active ? stop : play}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={active ? t.ab.pause : t.ab.play}
          aria-busy={status === 'loading'}
          className="relative w-20 h-20 rounded-full bg-white text-black hover:bg-neutral-200 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center transition-colors"
        >
          {status === 'loading' && <LoaderCircle className="w-8 h-8 animate-spin" />}
          {status === 'playing' && <Pause className="w-8 h-8 fill-black" />}
          {!active && <Play className="w-8 h-8 fill-black ml-1" />}
        </motion.button>

        <div className="w-full space-y-6">
          <div className="flex justify-between text-xs font-semibold tracking-widest uppercase px-1">
            <button
              type="button"
              onClick={() => changeMix(0)}
              aria-pressed={mix === 0}
              className={`flex items-center gap-2 py-2 uppercase tracking-widest transition-colors duration-300 ${mix < 50 ? 'text-primary' : 'text-secondary/70 hover:text-secondary'}`}
            >
              <Headphones className="w-4 h-4" />
              <span>Raw / Unmixed</span>
            </button>
            <button
              type="button"
              onClick={() => changeMix(100)}
              aria-pressed={mix === 100}
              className={`flex items-center gap-2 py-2 uppercase tracking-widest transition-colors duration-300 ${mix > 50 ? 'text-primary' : 'text-secondary/70 hover:text-secondary'}`}
            >
              <span>Mastered</span>
              <Disc3 className="w-4 h-4" />
            </button>
          </div>

          <div className="relative h-3 bg-white/5 rounded-full group/slider shadow-inner overflow-visible">
            <input
              type="range"
              min="0"
              max="100"
              value={mix}
              onChange={(e) => changeMix(Number(e.target.value))}
              aria-label={t.ab.slider}
              aria-valuetext={`${mix}% Mastered`}
              className="peer absolute -inset-x-3 -inset-y-4 w-[calc(100%+24px)] h-11 opacity-0 cursor-pointer z-10"
            />
            {/* The fill track */}
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-neutral-400 to-white rounded-full pointer-events-none"
              style={{ width: `${mix}%` }}
            />
            {/* The draggable thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-transform duration-150 group-hover/slider:scale-110 flex items-center justify-center pointer-events-none peer-focus-visible:ring-4 peer-focus-visible:ring-white/40"
              style={{ left: `calc(${mix}% - 12px)` }}
            >
              <div className="w-2 h-2 bg-black rounded-full" />
            </div>
          </div>

          <p className="text-center text-xs text-secondary font-light" role="status">
            {status === 'error' ? t.ab.error : status === 'loading' ? t.ab.loading : t.ab.matched}
          </p>
        </div>
      </div>
    </div>
  );
}
