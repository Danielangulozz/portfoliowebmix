/**
 * Sonoridad integrada aproximada (ponderación K de ITU-R BS.1770, sin gating).
 * Se usa para igualar el volumen de las dos pistas del comparador A/B: sin eso,
 * la que suena más fuerte siempre parece mejor.
 */
export async function measureLoudness(buffer: AudioBuffer): Promise<number> {
  const ctx = new OfflineAudioContext(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const shelf = ctx.createBiquadFilter();
  shelf.type = 'highshelf';
  shelf.frequency.value = 1682;
  shelf.gain.value = 4;

  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = 38;
  highpass.Q.value = -6; // en Web Audio, el Q de los filtros highpass va en dB (≈ 0,5)

  source.connect(shelf).connect(highpass).connect(ctx.destination);
  source.start();
  const weighted = await ctx.startRendering();

  let power = 0;
  for (let channel = 0; channel < weighted.numberOfChannels; channel++) {
    const samples = weighted.getChannelData(channel);
    let sum = 0;
    for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
    power += sum / samples.length;
  }
  return -0.691 + 10 * Math.log10(power || 1e-12);
}

/** Ganancias que bajan la pista más fuerte hasta el nivel de la otra (nunca suben: no hay clipping). */
export function matchGains(a: number, b: number): [number, number] {
  const target = Math.min(a, b);
  return [Math.pow(10, (target - a) / 20), Math.pow(10, (target - b) / 20)];
}
