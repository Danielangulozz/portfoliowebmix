import { ProjectRow } from '@/types/database';

export type ABPair = { unmixed: string; mastered: string };

// Versiones ligeras de audios que se subieron como WAV completo. Son el mismo
// fragmento de 42 s de cada archivo, alineado (el máster original entra 109,5 ms
// tarde) y en MP3 a 256 kbps.
// La clave es el nombre del archivo original: si subes otro audio desde el panel,
// el nombre cambia y se usa directamente el archivo nuevo.
const LIGHT_CLIPS: Record<string, string> = {
  '0.9580359649096023.wav': '/media/te-vas-raw.mp3',
  '0.9694242620790001.wav': '/media/te-vas-master.mp3',
};

function fileName(url: string) {
  return url.split('/').pop() ?? url;
}

/** Devuelve las dos pistas del comparador, o null si al proyecto le falta alguna. */
export function getABPair(project: ProjectRow): ABPair | null {
  const { audio_unmixed_url: unmixed, audio_mastered_url: mastered } = project;
  if (!unmixed || !mastered) return null;

  const lightUnmixed = LIGHT_CLIPS[fileName(unmixed)];
  const lightMastered = LIGHT_CLIPS[fileName(mastered)];
  // Solo sirven en pareja: un fragmento contra una canción completa no estaría alineado.
  if (lightUnmixed && lightMastered) return { unmixed: lightUnmixed, mastered: lightMastered };

  return { unmixed, mastered };
}
