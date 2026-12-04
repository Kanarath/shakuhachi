// Componentes interactivos: <div data-widget="afinador|digitaciones|partitura|metronomo|herramientas">
import { detectarTono, frecuenciaANota, midiAFrecuencia, NOTAS } from './pitch.js';
import { contexto, tocarNota, silencio, metronomo, pararMetronomo } from './audio.js';
import { NOTAS_SHAKU, porId } from './datos/notas.js';
import { PIEZAS } from './datos/piezas.js';
import { HERRAMIENTAS } from './datos/herramientas.js';
import { iconoHerramienta, agujerosSVG } from './dibujos.js';

const nombreMidi = (m) => `${NOTAS[m % 12]}${Math.floor(m / 12) - 1}`;
const crear = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

function afinador(el) {
  el.innerHTML = `<div class="afinador">
    <div class="nota" aria-live="polite">—</div><div class="detalle">Pulsa «Escuchar» y sopla una nota larga.</div>
    <div class="aguja"><i></i></div><small>−50 cents · afinada · +50 cents</small>
    <div class="controles" style="justify-content:center">
      <button class="principal" data-a="mic">Escuchar</button>
      <label>La = <select data-a="la"><option>440</option><option>442</option><option>438</option><option>432</option></select> Hz</label>
      <label>Referencia <select data-a="ref">${NOTAS_SHAKU.filter((n) => !n.alternativa).map((n) => `<option value="${n.midi}">${n.kinko} ${n.romaji} · ${nombreMidi(n.midi)}</option>`).join('')}</select></label>
      <button data-a="sonar">Sonar</button>
    </div></div>`;
  const caja = el.firstElementChild;
  const $ = (s) => el.querySelector(s);
  const boton = $('[data-a="mic"]');
  let flujo, temporizador, fuente;

  const parar = () => {
    clearInterval(temporizador);
    flujo?.getTracks().forEach((t) => t.stop());
    fuente?.disconnect();
    flujo = fuente = null;
    boton.textContent = 'Escuchar';
  };

  boton.addEventListener('click', async () => {
    if (flujo) return parar();
    try {
      flujo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch {
      $('.detalle').textContent = 'No tengo permiso para usar el micrófono. Actívalo en el navegador (hace falta https).';
      return;
    }
    const c = contexto();
    fuente = c.createMediaStreamSource(flujo);
    const analizador = c.createAnalyser();
    analizador.fftSize = 4096;
    fuente.connect(analizador);
    const buf = new Float32Array(analizador.fftSize);
    boton.textContent = 'Parar';
    temporizador = setInterval(() => {
      analizador.getFloatTimeDomainData(buf);
      const hz = detectarTono(buf, c.sampleRate);
      if (!hz) return;
      const la = Number($('[data-a="la"]').value);
      const n = frecuenciaANota(hz, la);
      const shaku = NOTAS_SHAKU.find((s) => s.midi === n.midi && !s.alternativa);
      $('.nota').textContent = `${shaku ? `${shaku.kinko} ` : ''}${n.nombre}${n.octava}`;
      $('.detalle').textContent = `${hz.toFixed(1)} Hz · ${n.cents > 0 ? '+' : ''}${n.cents} cents ${shaku ? `· ${shaku.romaji}` : ''}`;
      $('.aguja i').style.left = `${50 + n.cents}%`;
      caja.classList.toggle('bien', Math.abs(n.cents) <= 8);
    }, 90);
  });
  $('[data-a="sonar"]').addEventListener('click', () => tocarNota(Number($('[data-a="ref"]').value), 2.5));
  return parar;
}

function digitaciones(el) {
  const barra = crear(`<div class="controles">
    <button data-e="kinko" aria-pressed="true">Kinko 琴古</button><button data-e="tozan" aria-pressed="false">Tozan 都山</button>
    <span>Octava:</span><select><option value="">todas</option><option value="1">otsu 乙 (grave)</option><option value="2">kan 甲</option><option value="3">daikan 大甲</option></select></div>`);
  const rejilla = crear('<div class="digitaciones"></div>');
  el.append(barra, rejilla);
  let escuela = 'kinko';
  const pintar = () => {
    const octava = barra.querySelector('select').value;
    rejilla.replaceChildren(...NOTAS_SHAKU.filter((n) => !octava || n.registro === Number(octava)).map((n) => {
      const tozan = escuela === 'tozan';
      const marca = tozan ? n.marcaT : n.marcaK;
      const b = crear(`<button class="digi">${agujerosSVG((tozan && n.agujerosT) || n.agujeros)}<b>${marca ? `<sup>${marca}</sup>` : ''}<span class="${tozan && n.peque ? 'peque' : ''}">${n[escuela]}</span></b>
        <small>${n.romaji}<br>${nombreMidi(n.midi)}${n.cabeza ? `<br>${n.cabeza}` : ''}${n.nota ? `<br><i>${n.nota}</i>` : ''}</small></button>`);
      b.addEventListener('click', () => {
        silencio();
        tocarNota(n.midi, 1.4);
        b.classList.add('sonando');
        setTimeout(() => b.classList.remove('sonando'), 1400);
      });
      return b;
    }));
  };
  barra.addEventListener('click', (e) => {
    const b = e.target.closest('[data-e]');
    if (!b) return;
    escuela = b.dataset.e;
    barra.querySelectorAll('[data-e]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    pintar();
  });
  barra.querySelector('select').addEventListener('change', pintar);
  pintar();
  return silencio;
}

// Partitura vertical (derecha a izquierda). notas: [id | null (silencio), pulsos, 'respira'?]
function partitura(el) {
  const p = PIEZAS.find((x) => x.id === el.dataset.pieza);
  if (!p) return;
  el.classList.add('partitura');
  el.innerHTML = `<h3>${p.titulo} <span lang="ja">${p.jp}</span></h3><p>${p.info}</p>
    <div class="controles">
      <button class="principal" data-a="tocar">▶ Escuchar</button><button data-a="parar">■ Parar</button>
      <label>Tempo <input type="range" min="30" max="120" value="${p.bpm}"> <output>${p.bpm}</output></label>
      <button data-e="kinko" aria-pressed="true">Kinko</button><button data-e="tozan" aria-pressed="false">Tozan</button>
      <button data-a="imprimir">Imprimir</button>
    </div><div class="hoja-vertical" lang="ja"></div>
    <details class="no-imprimir"><summary>Ver en nombres occidentales</summary><p class="occidental"></p></details>
    <p><small>${p.fuente}</small></p>`;
  const hoja = el.querySelector('.hoja-vertical');
  const tempo = el.querySelector('input');
  let escuela = 'kinko';
  let esperas = [];
  let signos = [];

  const pintar = () => {
    hoja.replaceChildren();
    signos = [];
    let columna;
    let pulsos = Infinity;
    for (const compas of p.compases) {
      if (pulsos >= 4) { columna = crear('<div class="columna"></div>'); hoja.append(columna); pulsos = 0; }
      for (const [id, dur, marca] of compas) {
        const n = id ? porId(id) : null;
        const tozan = escuela === 'tozan';
        const clase = [dur <= 0.25 ? 'corto doble' : dur < 1 ? 'corto' : dur > 1 ? 'largo' : '', tozan && n?.peque ? 'peque' : ''].join(' ');
        const altura = n && (tozan ? n.marcaT : n.marcaK);
        const s = crear(`<span class="signo ${clase}">${n ? n[escuela] : '○'}${n && n.registro > 1 ? `<span class="octava">${n.registro === 2 ? '甲' : '大'}</span>` : ''}${altura ? `<span class="meri">${altura}</span>` : ''}${dur > 1 ? '<span class="raya"></span>' : ''}</span>`);
        s.title = n ? `${n.romaji} · ${nombreMidi(n.midi)} · ${dur} pulso(s)` : `silencio · ${dur} pulso(s)`;
        if (n) s.addEventListener('click', () => tocarNota(n.midi, 1));
        columna.append(s);
        if (marca === 'respira') columna.append(crear('<span class="respira" title="Respira aquí">∨</span>'));
        signos.push(s);
      }
      columna.append(crear('<span class="barra-compas"></span>'));
      pulsos += p.compas;
    }
    el.querySelector('.occidental').textContent = p.compases.map((c) => c.map(([id, d]) => `${id ? nombreMidi(porId(id).midi) : '–'}(${d})`).join(' ')).join('  |  ');
  };

  const parar = () => {
    esperas.forEach(clearTimeout);
    esperas = [];
    silencio();
    signos.forEach((s) => s.classList.remove('sonando'));
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.e) {
      parar();
      escuela = b.dataset.e;
      el.querySelectorAll('[data-e]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      pintar();
    }
    if (b.dataset.a === 'parar') parar();
    if (b.dataset.a === 'imprimir') print();
    if (b.dataset.a === 'tocar') {
      parar();
      const pulso = 60 / Number(tempo.value);
      let t = 0;
      p.notas.forEach(([id, dur], i) => {
        if (id) tocarNota(porId(id).midi, dur * pulso, t);
        esperas.push(setTimeout(() => {
          signos.forEach((s) => s.classList.remove('sonando'));
          signos[i].classList.add('sonando');
        }, t * 1000));
        t += dur * pulso;
      });
      esperas.push(setTimeout(parar, t * 1000 + 100));
    }
  });
  tempo.addEventListener('input', () => { el.querySelector('output').textContent = tempo.value; });
  pintar();
  return parar;
}

function relojWidget(el) {
  el.innerHTML = `<div class="controles"><button class="principal">▶ Metrónomo</button>
    <label><input type="range" min="30" max="140" value="60"> <output>60</output> ppm</label><span class="pulso" style="font-size:1.6rem">○○○○</span></div>`;
  const b = el.querySelector('button');
  const r = el.querySelector('input');
  let marcha = false;
  const arrancar = () => metronomo(Number(r.value), (i) => {
    el.querySelector('.pulso').textContent = '○○○○'.slice(0, i) + '●' + '○○○○'.slice(i + 1);
  });
  b.addEventListener('click', () => {
    marcha = !marcha;
    b.textContent = marcha ? '■ Parar' : '▶ Metrónomo';
    if (marcha) arrancar(); else pararMetronomo();
  });
  r.addEventListener('input', () => { el.querySelector('output').textContent = r.value; if (marcha) arrancar(); });
  return pararMetronomo;
}

// Catálogo. data-oficio="bambu|pvc|madera" filtra por guía.
function herramientas(el) {
  const oficio = el.dataset.oficio;
  const lista = HERRAMIENTAS.filter((h) => !oficio || h.oficios.includes(oficio));
  const niveles = [['barato', 'Nivel 1 · Barato'], ['japones', 'Nivel 2 · Tradicional japonés']];
  for (const [nivel, titulo] of niveles) {
    const del = lista.filter((h) => h.nivel === nivel);
    if (!del.length || (oficio === 'pvc' && nivel === 'japones')) continue;
    el.append(crear(`<h3>${titulo}</h3>`));
    const rejilla = crear('<div class="tarjetas"></div>');
    for (const h of del) {
      rejilla.append(crear(`<article class="tarjeta">${iconoHerramienta(h.dibujo)}<h3>${h.nombre}</h3>
        ${h.jp ? `<p lang="ja">${h.jp}</p>` : ''}<p>${h.uso}</p>${h.foto ? `<figure><img src="${h.foto.img}" alt="Foto: ${h.nombre}" loading="lazy" onerror="this.parentNode.remove()"><figcaption><a href="${h.foto.pagina}" target="_blank" rel="noopener noreferrer">Foto: ${h.foto.autor}, ${h.foto.lic}</a></figcaption></figure>` : ''}
        ${h.precio ? `<p><b>${h.precio}</b></p>` : ''}
        <p>${h.enlaces.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`).join('<br>')}</p></article>`));
    }
    el.append(rejilla);
  }
}

const MONTADORES = { afinador, digitaciones, partitura, metronomo: relojWidget, herramientas };
export const montar = (el) => MONTADORES[el.dataset.widget]?.(el);
