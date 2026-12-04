// <figure data-dib="nombre"><figcaption>…</figcaption></figure>
import { BAMBUES } from './dibujos/bambu.js';
import { PVC_MADERA } from './dibujos/pvc_madera.js';
import { PLANTILLAS } from './dibujos/plantillas.js';
import { TOCAR } from './dibujos/tocar.js';
export { iconoHerramienta, agujerosSVG } from './dibujos/iconos.js';

export const DIBUJOS = { ...BAMBUES, ...PVC_MADERA, ...PLANTILLAS, ...TOCAR };

export function dibujar(el) {
  const hacer = DIBUJOS[el.dataset.dib];
  if (!hacer) return;
  const caja = document.createElement('div');
  caja.className = 'dibujo-scroll';
  caja.innerHTML = hacer();
  el.prepend(caja);
}
