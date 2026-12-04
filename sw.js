// Sin conexión: red primero y, si falla, la copia guardada.
const CACHE = 'shakuhachi-v3';
const PAGINAS = ['inicio', 'construir', 'bambu', 'pvc', 'madera', 'herramientas', 'tocar', 'digitaciones', 'tecnicas', 'repertorio', 'historia', 'afinador', 'plantillas', 'fuentes'];
const JS = ['app', 'widgets', 'audio', 'pitch', 'dibujos', 'dibujos/lienzo', 'dibujos/iconos', 'dibujos/bambu', 'dibujos/pvc_madera', 'dibujos/plantillas', 'dibujos/tocar', 'datos/notas', 'datos/piezas', 'datos/medidas', 'datos/herramientas'];
const FICHEROS = ['./', 'index.html', 'css/estilo.css', 'manifest.webmanifest', 'img/icono.svg', 'img/flauta_frente.png', 'img/flauta_dorso.png', 'img/utaguchi.png',
  ...PAGINAS.map((p) => `contenido/${p}.html`), ...JS.map((j) => `js/${j}.js`)];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHEROS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); }
        return r;
      })
      .catch(() => caches.match(e.request).then((r) => r ?? caches.match('index.html'))),
  );
});
