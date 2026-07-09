'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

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
      const masteredVolume = sliderValue / 100;
      const unmixedVolume = 1 - masteredVolume;
      masteredRef.current.volume = masteredVolume;
      unmixedRef.current.volume = unmixedVolume;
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
    <div className="relative w-full max-w-2xl mx-auto p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px] -z-10 pointer-events-none" />
      
      <div className="flex flex-col items-center gap-6">
        <div className="text-center space-y-2">
          <h3 className="text-xl font-medium tracking-tight text-white">Comparativa A/B en Tiempo Real</h3>
          <p className="text-sm text-zinc-400">Escucha la diferencia entre la mezcla cruda y el master final</p>
        </div>

        <button 
          onClick={togglePlay}
          className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-purple-500/50"
        >
          {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white ml-1" />}
        </button>

        <div className="w-full space-y-4">
          <div className="flex justify-between text-xs font-medium tracking-widest uppercase transition-colors">
            <span className={sliderValue < 50 ? "text-purple-400" : "text-zinc-500"}>Sin Mezclar</span>
            <span className={sliderValue > 50 ? "text-purple-400" : "text-zinc-500"}>Masterizado</span>
          </div>
          
          <div className="relative h-2 bg-zinc-800/50 rounded-full group">
             <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderValue} 
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-zinc-600 to-purple-500 rounded-full transition-all duration-75"
              style={{ width: `${sliderValue}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all duration-75 group-hover:scale-125"
              style={{ left: `calc(${sliderValue}% - 8px)` }}
            />
          </div>
        </div>
      </div>

      <audio ref={unmixedRef} src={unmixedAudioSrc} loop />
      <audio ref={masteredRef} src={masteredAudioSrc} loop />
    </div>
  );
}
