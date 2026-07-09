'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter, usePathname } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session && pathname !== '/admin/login') {
        router.push('/admin/login');
      } else if (session && pathname === '/admin/login') {
        router.push('/admin');
      }
      
      setLoading(false);
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
    });

    return () => subscription.unsubscribe();
  }, [pathname, router]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-white">Cargando...</div>;
  }

  return (
    <div className="min-h-screen bg-background text-zinc-50 font-sans selection:bg-accent selection:text-white">
      {/* Admin Nav */}
      {pathname !== '/admin/login' && (
        <nav className="border-b border-white/10 p-4 flex justify-between items-center glass">
          <div className="font-bold tracking-widest uppercase text-sm">Daniel Angulo <span className="text-accent">Admin</span></div>
          <button 
            onClick={() => supabase.auth.signOut()}
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Cerrar Sesión
          </button>
        </nav>
      )}
      <main className="p-6 md:p-12">
        {children}
      </main>
    </div>
  );
}
