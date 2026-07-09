'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Headphones, Disc3 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ABPlayerProps {
  unmixedAudioSrc: string;
  masteredAudioSrc: string;
}

export default function ABPlayer({ unmixedAudioSrc, masteredAudioSrc }: ABPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);

  const unmixedRef = useRef<HTMLAudioElement>(null);
  const masteredRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (unmixedRef.current && masteredRef.current) {
      // Crossfade logic
      const masteredVolume = sliderValue / 100;
      const unmixedVolume = 1 - masteredVolume;
      masteredRef.current.volume = Math.pow(masteredVolume, 1.5);
      unmixedRef.current.volume = Math.pow(unmixedVolume, 1.5);
    }
  }, [sliderValue]);

  const togglePlay = () => {
    if (isPlaying) {
      unmixedRef.current?.pause();
      masteredRef.current?.pause();
    } else {
      unmixedRef.current?.play();
      masteredRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto p-8 rounded-[2rem] bg-surface/80 backdrop-blur-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden group">
      {/* Background ambient glow that shifts with the slider */}
      <div
        className="absolute inset-0 opacity-30 transition-colors duration-500 ease-in-out -z-10 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${sliderValue}%, rgba(255,255,255,0.1) 0%, transparent 60%)`
        }}
      />

      <div className="flex flex-col items-center gap-8 relative z-10">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-semibold tracking-tight text-primary">Comparativa A/B</h3>
          <p className="text-sm text-secondary font-light">Desliza para escuchar la diferencia de mezcla</p>
        </div>

        <motion.button
          onClick={togglePlay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-20 h-20 rounded-full bg-white text-black hover:bg-neutral-200 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center transition-colors focus:outline-none"
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-black" /> : <Play className="w-8 h-8 fill-black ml-1" />}
        </motion.button>

        <div className="w-full space-y-6">
          <div className="flex justify-between text-xs font-semibold tracking-widest uppercase px-1">
            <div className={`flex items-center gap-2 transition-colors duration-300 ${sliderValue < 50 ? "text-primary" : "text-secondary/50"}`}>
              <Headphones className="w-4 h-4" />
              <span>Raw / Unmixed</span>
            </div>
            <div className={`flex items-center gap-2 transition-colors duration-300 ${sliderValue > 50 ? "text-primary" : "text-secondary/50"}`}>
              <span>Mastered</span>
              <Disc3 className="w-4 h-4" />
            </div>
          </div>

          <div className="relative h-3 bg-white/5 rounded-full group/slider shadow-inner overflow-visible">
            <input
              type="range"
              min="0"
              max="100"
              value={sliderValue}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] opacity-0 cursor-pointer z-10"
            />
            {/* The fill track */}
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-neutral-400 to-white rounded-full transition-all duration-75"
              style={{ width: `${sliderValue}%` }}
            />
            {/* The draggable thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-transform duration-150 group-hover/slider:scale-110 flex items-center justify-center pointer-events-none"
              style={{ left: `calc(${sliderValue}% - 12px)` }}
            >
              <div className="w-2 h-2 bg-black rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <audio ref={unmixedRef} src={unmixedAudioSrc} loop />
      <audio ref={masteredRef} src={masteredAudioSrc} loop />
    </div>
  );
}
