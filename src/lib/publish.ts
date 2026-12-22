import { refreshHome } from '@/app/admin/actions';
import { supabase } from '@/lib/supabase';

/** Se llama después de cada cambio en el panel para que se vea al momento en la página. */
export async function publishChanges() {
  try {
    const { data } = await supabase.auth.getSession();
    if (data.session) await refreshHome(data.session.access_token);
  } catch (error) {
    // El cambio ya está guardado: la página se renueva sola en unos minutos.
    console.error('No se pudo actualizar la página al momento', error);
  }
}
