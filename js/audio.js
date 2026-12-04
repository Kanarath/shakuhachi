// Sonido sintetizado con aire de shakuhachi y metrónomo (Web Audio).
import { midiAFrecuencia } from './pitch.js';

let ctx;
const activos = new Set();

export function contexto() {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function tocarNota(midi, segundos = 1.2, cuando = 0) {
  const c = contexto();
  const t = c.currentTime + cuando;
  const f = midiAFrecuencia(midi);
  const salida = c.createGain();
  salida.gain.setValueAtTime(0, t);
  salida.gain.linearRampToValueAtTime(0.28, t + 0.09);
  salida.gain.setValueAtTime(0.25, t + Math.max(0.1, segundos - 0.18));
  salida.gain.linearRampToValueAtTime(0, t + segundos);
  salida.connect(c.destination);

  const vibrato = c.createOscillator();
  const profundidad = c.createGain();
  vibrato.frequency.value = 4.5;
  profundidad.gain.setValueAtTime(0, t);
  profundidad.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(0.8, segundos));
  vibrato.connect(profundidad);

  const fuentes = [vibrato];
  [1, 0.28, 0.14, 0.05].forEach((amp, k) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.value = f * (k + 1);
    profundidad.connect(o.frequency);
    g.gain.value = amp;
    o.connect(g).connect(salida);
    fuentes.push(o);
  });

  // soplo: ruido filtrado alrededor de la fundamental
  const ruido = c.createBufferSource();
  const datos = c.createBuffer(1, Math.ceil(c.sampleRate * segundos), c.sampleRate);
  const canal = datos.getChannelData(0);
  for (let i = 0; i < canal.length; i++) canal[i] = Math.random() * 2 - 1;
  ruido.buffer = datos;
  const filtro = c.createBiquadFilter();
  filtro.type = 'bandpass';
  filtro.frequency.value = f * 2;
  filtro.Q.value = 2;
  const soplo = c.createGain();
  soplo.gain.value = 0.22;
  ruido.connect(filtro).connect(soplo).connect(salida);
  fuentes.push(ruido);

  for (const s of fuentes) {
    s.start(t);
    s.stop(t + segundos + 0.05);
    activos.add(s);
    s.onended = () => activos.delete(s);
  }
}

export function silencio() {
  for (const s of activos) { try { s.stop(); } catch { /* ya parado */ } }
  activos.clear();
}

let reloj;
export function metronomo(bpm, alGolpe) {
  pararMetronomo();
  let n = 0;
  const golpe = () => {
    const c = contexto();
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.value = n % 4 === 0 ? 1200 : 800;
    g.gain.setValueAtTime(0.2, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.06);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 0.07);
    alGolpe?.(n % 4);
    n++;
  };
  golpe();
  reloj = setInterval(golpe, 60000 / bpm);
}
export function pararMetronomo() { clearInterval(reloj); }
