'use server';

import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';

/** Regenera la página principal. Exige una sesión válida del panel. */
export async function refreshHome(accessToken: string): Promise<boolean> {
  const { data, error } = await supabase.auth.getUser(accessToken);
  if (error || !data.user) return false;

  revalidatePath('/');
  return true;
}
