'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push('/admin');
    }
  };

  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center">
      {/* Imagen de fondo del estudio */}
      <div
        className="absolute inset-0 z-0 opacity-40 md:opacity-60 pointer-events-none"
      >
        <Image src="/estudio.jpg" alt="" fill sizes="100vw" quality={60} className="object-cover" />
      </div>
      {/* Gradiente oscuro sobre la imagen para mejorar la lectura del texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black z-0 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 1 }}
        className="w-full max-w-md p-8 glass-panel rounded-[2rem] shadow-2xl relative z-10 mx-4 border border-white/10 bg-surface/50 backdrop-blur-xl"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-primary tracking-tight">Admin</h1>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-secondary mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/30 transition-all placeholder:text-white/20"
              placeholder="tu@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary mb-1.5">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/30 transition-all placeholder:text-white/20"
              placeholder="••••••••"
              required
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-semibold rounded-xl px-4 py-3.5 hover:bg-neutral-200 transition-colors disabled:opacity-50 mt-6 tracking-wide shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            {loading ? 'Ingresando...' : 'Entrar'}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
