// Detección de tono (YIN) y utilidades de notas. Sin DOM: se prueba con node.
export const NOTAS = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];

export function midiAFrecuencia(midi, la = 440) {
  return la * Math.pow(2, (midi - 69) / 12);
}

export function frecuenciaANota(hz, la = 440) {
  const exacto = 69 + 12 * Math.log2(hz / la);
  const midi = Math.round(exacto);
  return {
    midi,
    nombre: NOTAS[((midi % 12) + 12) % 12],
    octava: Math.floor(midi / 12) - 1,
    cents: Math.round((exacto - midi) * 100) || 0,
  };
}

// Devuelve la frecuencia fundamental en Hz, o null si no hay un tono claro.
export function detectarTono(buf, sampleRate, { min = 140, max = 2400, umbral = 0.15 } = {}) {
  let energia = 0;
  for (let i = 0; i < buf.length; i++) energia += buf[i] * buf[i];
  if (Math.sqrt(energia / buf.length) < 0.008) return null;

  const tauMax = Math.min(Math.floor(sampleRate / min), Math.floor(buf.length / 2));
  const tauMin = Math.max(2, Math.floor(sampleRate / max));
  const n = buf.length - tauMax;
  const d = new Float32Array(tauMax + 1);
  for (let tau = 1; tau <= tauMax; tau++) {
    let s = 0;
    for (let i = 0; i < n; i++) {
      const x = buf[i] - buf[i + tau];
      s += x * x;
    }
    d[tau] = s;
  }
  // diferencia normalizada acumulada
  let acumulado = 0;
  d[0] = 1;
  for (let tau = 1; tau <= tauMax; tau++) {
    acumulado += d[tau];
    d[tau] = acumulado ? (d[tau] * tau) / acumulado : 1;
  }
  let tau = tauMin;
  while (tau <= tauMax && d[tau] >= umbral) tau++;
  if (tau > tauMax) return null;
  while (tau + 1 <= tauMax && d[tau + 1] < d[tau]) tau++;

  // interpolación parabólica para afinar por debajo de una muestra
  let fino = tau;
  if (tau > 1 && tau < tauMax) {
    const a = d[tau - 1], b = d[tau], c = d[tau + 1];
    const den = a - 2 * b + c;
    if (den) fino = tau + (a - c) / (2 * den);
  }
  return sampleRate / fino;
}
