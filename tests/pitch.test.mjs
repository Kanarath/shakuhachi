import test from 'node:test';
import assert from 'node:assert/strict';
import { detectarTono, frecuenciaANota, midiAFrecuencia } from '../js/pitch.js';

const SR = 48000;
let semilla = 1;
const azar = () => ((semilla = (semilla * 48271) % 2147483647) / 2147483647) * 2 - 1;
const onda = (hz, armonicos = [1], ruido = 0) =>
  Float32Array.from({ length: 4096 }, (_, i) =>
    0.4 * armonicos.reduce((s, a, k) => s + a * Math.sin((2 * Math.PI * hz * (k + 1) * i) / SR), 0) +
    ruido * azar());

test('afina de Re4 a Re6 con menos de 5 cents de error', () => {
  for (let midi = 62; midi <= 86; midi++) {
    const hz = midiAFrecuencia(midi);
    const r = detectarTono(onda(hz, [1, 0.5, 0.3], 0.03), SR);
    assert.ok(r, `sin lectura en ${midi}`);
    assert.ok(Math.abs(1200 * Math.log2(r / hz)) < 5, `${midi}: ${r} vs ${hz}`);
  }
});

test('el silencio no da nota', () => {
  assert.equal(detectarTono(new Float32Array(4096), SR), null);
});

test('Re4 es Ro', () => {
  const n = frecuenciaANota(293.66);
  assert.deepEqual([n.midi, n.nombre, n.octava, n.cents], [62, 'Re', 4, 0]);
});
