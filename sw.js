/* Con internet, siempre lo último. Sin internet, lo que ya se visitó en este dispositivo. */
const C = 'autodidactas-3', BASE = ['./', 'index.html', 'concurso.html', 'bases.html', 'terminos.html', 'css/base.css', 'vocales.html', 'consonantes.html', 'numeros.html', 'donaciones.html', 'css/donar.css', 'js/donar.js', 'css/inicio.css', 'css/producto.css', 'css/cancion.css', 'css/concurso.css', 'css/documento.css', 'js/config.js', 'js/arte.js', 'js/fiesta.js', 'js/guia.js', 'js/cancion.js', 'js/silabas.js', 'js/visor.js', 'js/numeros.js', 'js/caja.js', 'js/inicio.js', 'js/envios.js', 'js/concurso.js', 'assets/fonts/fredoka.woff2', 'assets/fonts/nunito.woff2', 'assets/img/icono.svg'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(BASE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || r.headers.has('range')) return;
  e.respondWith(fetch(r).then(x => { if (x.status === 200) { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, y))); } return x; }).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || Response.error())));
});
