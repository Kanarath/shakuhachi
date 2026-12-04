// Navegación por hash, progreso guardado y montaje de dibujos y herramientas.
import { dibujar } from './dibujos.js';
import { montar } from './widgets.js';
import { silencio, pararMetronomo } from './audio.js';

export const PAGINAS = {
  inicio: 'Inicio', construir: 'Construir', bambu: 'Bambú', pvc: 'PVC', madera: 'Madera',
  herramientas: 'Herramientas', tocar: 'Aprender a tocar', digitaciones: 'Digitaciones y notación',
  tecnicas: 'Técnicas', repertorio: 'Repertorio', historia: 'Historia', afinador: 'Afinador',
  plantillas: 'Plantillas 1:1', fuentes: 'Fuentes',
};
// en qué entrada del menú queda cada página
const SECCION = { bambu: 'construir', pvc: 'construir', madera: 'construir', plantillas: 'construir', digitaciones: 'tocar', tecnicas: 'tocar', repertorio: 'tocar' };

const CLAVE = 'shakuhachi-progreso';
export const progreso = {
  leer() { try { return JSON.parse(localStorage.getItem(CLAVE)) ?? {}; } catch { return {}; } },
  marcar(id, hecho) {
    const p = this.leer();
    if (hecho) p[id] = 1; else delete p[id];
    try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch { /* modo privado */ }
  },
};

const principal = document.querySelector('main');
const menu = document.querySelector('.menu');
let actual = null;
let limpiezas = [];
let turno = 0;

function ruta() {
  const [pagina = 'inicio', ancla] = location.hash.replace(/^#\/?/, '').split('/');
  return { pagina: pagina in PAGINAS ? pagina : 'inicio', ancla };
}

async function navegar() {
  const { pagina, ancla } = ruta();
  menu.classList.remove('abierto');
  if (pagina !== actual) {
    const mio = ++turno;
    silencio();
    pararMetronomo();
    limpiezas.forEach((f) => f());
    limpiezas = [];
    let html;
    try {
      const r = await fetch(`contenido/${pagina}.html`);
      if (!r.ok) throw new Error(r.status);
      html = await r.text();
    } catch {
      html = '<h1>No se pudo cargar la página</h1><p>Comprueba la conexión y vuelve a intentarlo.</p>';
    }
    if (mio !== turno) return;
    actual = pagina;
    principal.innerHTML = html;
    document.title = pagina === 'inicio' ? '尺八 Shakuhachi · KANARATH' : `${PAGINAS[pagina]} · Shakuhachi KANARATH`;
    principal.querySelectorAll('[data-dib]').forEach(dibujar);
    prepararPasos(pagina);
    for (const el of principal.querySelectorAll('[data-widget]')) {
      const limpiar = montar(el);
      if (limpiar) limpiezas.push(limpiar);
    }
    pintarBarras();
    for (const a of menu.querySelectorAll('a')) {
      const destino = a.getAttribute('href').slice(2);
      if (destino === (SECCION[pagina] ?? pagina)) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    if (!ancla) scrollTo({ top: 0, behavior: 'instant' });
  }
  if (ancla) document.getElementById(ancla)?.scrollIntoView();
}

function prepararPasos(pagina) {
  const pasos = [...principal.querySelectorAll('section.paso')];
  if (!pasos.length) return;
  const hechos = progreso.leer();
  const indice = document.createElement('details');
  indice.className = 'indice';
  indice.open = true;
  indice.innerHTML = '<summary>目次 Índice de esta guía</summary><div class="barra"><i></i></div><ol></ol>';
  const lista = indice.querySelector('ol');
  const barra = indice.querySelector('.barra i');
  const actualizar = () => {
    const h = progreso.leer();
    barra.style.width = `${(100 * pasos.filter((s) => h[`${pagina}/${s.id}`]).length) / pasos.length}%`;
  };
  for (const s of pasos) {
    const clave = `${pagina}/${s.id}`;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#/${pagina}/${s.id}`;
    a.textContent = s.querySelector('h2').textContent;
    li.append(a);
    lista.append(li);
    const casilla = document.createElement('label');
    casilla.className = 'hecho-casilla';
    casilla.innerHTML = '<input type="checkbox"> Paso hecho';
    const input = casilla.firstElementChild;
    input.checked = !!hechos[clave];
    const reflejar = () => {
      s.classList.toggle('hecho', input.checked);
      li.classList.toggle('hecho', input.checked);
    };
    reflejar();
    input.addEventListener('change', () => { progreso.marcar(clave, input.checked); reflejar(); actualizar(); });
    s.append(casilla);
  }
  pasos[0].before(indice);
  actualizar();
}

// tarjetas con data-progreso="bambu:14" muestran cuánto llevas
function pintarBarras() {
  const h = progreso.leer();
  for (const el of principal.querySelectorAll('[data-progreso]')) {
    const [pagina, total] = el.dataset.progreso.split(':');
    const n = Object.keys(h).filter((k) => k.startsWith(`${pagina}/`)).length;
    el.innerHTML = `<div class="barra"><i style="width:${Math.min(100, (100 * n) / total)}%"></i></div><small>${n} de ${total} pasos</small>`;
  }
}

document.querySelector('.boton-menu').addEventListener('click', () => menu.classList.toggle('abierto'));
addEventListener('hashchange', navegar);
navegar();
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js');
