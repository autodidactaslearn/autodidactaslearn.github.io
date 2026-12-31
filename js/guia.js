/* La niña guía. */
(function () {
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

  const el = document.createElement('div'); el.className = 'guia fuera';
  el.innerHTML = `<div class="globo"><span></span></div><button class="guia-cuerpo" aria-label="Guía: muéstrame qué sigue">${Arte.nina()}</button>`;
  document.body.append(el);
  const svg = el.querySelector('.nina'), globo = el.querySelector('.globo'), fino = matchMedia('(pointer:fine)').matches;
  const pose = p => { if (svg.dataset.p !== p) { svg.dataset.p = p; svg.setAttribute('class', 'nina ' + p); } };
  let x = innerWidth - 110, meta = x, mira = 1, andando = false, ant = 0, cantando = false, tg, actual = null, visible = false, yaHablo = false;
  let oculta = false; try { oculta = localStorage.getItem('guia') === 'no'; } catch (e) { }
  const ancho = () => el.offsetWidth || 82, max = () => document.documentElement.clientWidth - ancho() - 10;
  const reposo = () => pose(cantando ? 'canta' : 'parada');
  const pinta = () => {
    el.style.transform = `translateX(${x}px)`;
    const w = globo.offsetWidth, c = x + ancho() / 2, W = document.documentElement.clientWidth;
    const izq = Math.min(Math.max(c - w / 2, 10), W - w - 10); globo.style.setProperty('--gx', `${izq - c}px`);
  };
  /* Con mouse busca un lugar donde ni ella ni su globo tapen textos, botones o fotos. */
  let raton = -999, llega = null, cajas = [], cuando = 0;
  const mide = () => {
    if (performance.now() - cuando < 150) return; cuando = performance.now(); cajas = [];
    document.querySelectorAll('section :is(h1,h2,h3,p,a,button,img,video,summary,strong,label)').forEach(n => {
      const q = n.getBoundingClientRect(); if (!q.width || q.bottom < innerHeight - 330 || q.top > innerHeight) return;
      const r = document.createRange(); r.selectNodeContents(n); cajas.push(n.matches('h1,h2,h3,p,strong') ? r.getBoundingClientRect() : q);
    });
  };
  const tapa = (d, habla) => {
    const W = document.documentElement.clientWidth, w = ancho(), h = el.offsetHeight, gw = globo.offsetWidth, gh = globo.offsetHeight, y = innerHeight - 4 - h;
    const gx = Math.min(Math.max(d + w / 2 - gw / 2, 10), W - gw - 10), R = [[d, y, d + w, y + h]]; if (habla) R.push([gx, y - 8 - gh, gx + gw, y - 8]);
    return cajas.reduce((s, c) => s + R.reduce((t, r) => t + Math.max(0, Math.min(r[2], c.right) - Math.max(r[0], c.left)) * Math.max(0, Math.min(r[3], c.bottom) - Math.max(r[1], c.top)), 0), 0);
  };
  const libre = (d, habla) => {
    mide(); d = Math.max(10, Math.min(max(), d)); let mejor = d, nota = Infinity;
    for (const c of [d, max(), ...Array.from({ length: Math.ceil(max() / 30) }, (_, i) => 10 + i * 30)]) {
      if (c > max()) continue; const n = tapa(c, habla) * 3 + Math.abs(c - d) + (Math.abs(c + ancho() / 2 - raton) < 75 ? 400 : 0);
      if (n < nota) { nota = n; mejor = c; }
    }
    return mejor;
  };
  const ir = d => { meta = Math.max(10, Math.min(max(), d)); if (quieto) { x = meta; pinta(); return; } if (!andando && Math.abs(meta - x) > 6) { andando = true; ant = performance.now(); requestAnimationFrame(anda); } };
  function anda(t) {
    const dt = Math.min(.05, (t - ant) / 1000); ant = t; const d = meta - x, v = Math.min(620, 230 + Math.abs(d) * .7);
    if (Math.abs(d) <= v * dt || oculta) { x = meta; andando = false; svg.style.scale = '1 1'; reposo(); pinta(); const f = llega; llega = null; f?.(); return; }
    mira = Math.sign(d); x += mira * v * dt; pose('camina'); svg.style.scale = `${mira} 1`; pinta(); requestAnimationFrame(anda);
  }
  const salta = () => {
    if (quieto) return; pose('salta');
    svg.animate([{ transform: 'translateY(0) scale(1.1,.85)' }, { transform: 'translateY(-70px) scale(.95,1.06)', offset: .45, easing: 'ease-in' }, { transform: 'translateY(0) scale(1.12,.86)', offset: .88 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }).onfinish = () => { if (!andando) reposo(); };
  };
  const calla = () => globo.classList.remove('si');
  const di = (t, sig) => {
    if (oculta || !visible) return; llena(t, sig);
    globo.classList.add('si'); pinta(); clearTimeout(tg); tg = setTimeout(calla, sig ? 7500 : 4500);
  };
  const llena = (t, sig) => {
    globo.firstElementChild.textContent = t; globo.querySelector('a')?.remove();
    if (sig) { const [h, n] = sig.split('|'), a = document.createElement('a'); a.href = h; a.textContent = n; globo.append(a); a.style.display = 'block'; a.onclick = calla; }
  };
  // Habla por su cuenta solo si el globo no tapa nada
  const cuenta = s => {
    if (!fino) return di(s.dataset.guia, s.dataset.sigue); if (oculta || !visible) return;
    llena(s.dataset.guia, s.dataset.sigue); const d = libre(x, true); if (tapa(d, true) > 0) return;
    const f = () => { if (actual === s && !globo.classList.contains('si')) { cuando = 0; mide(); if (!tapa(x, true)) di(s.dataset.guia, s.dataset.sigue); } };
    ir(d); if (andando) llega = f; else f();
  };
  const muestra = s => {
    if (oculta) s = false; if (s === visible) return; visible = s; el.classList.toggle('fuera', !s);
    if (s) { pinta(); if (!quieto) { pose('salta'); svg.animate([{ transform: 'translateY(-60vh)' }, { transform: 'translateY(0) scale(1.15,.82)', offset: .82, easing: 'ease-out' }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.5,0,.9,.6)' }).onfinish = () => { if (!andando) reposo(); }; } }
    else calla();
  };
  window.Guia = { di, salta, pose, muestra, canta(b) { cantando = b; if (!andando) reposo(); }, ojos };

  function ojos(s, e) { const r = s.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .28, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 120); s.style.setProperty('--ox', (dx / d * 2.4 * m * (s === svg && andando ? mira : 1)).toFixed(2)); s.style.setProperty('--oy', (dy / d * 2.4 * m).toFixed(2)); }
  if (fino) addEventListener('pointermove', e => {
    raton = e.clientX; if (!visible) return; ojos(svg, e);
    // en el juego y en la ficha espera al costado, para no tapar nada
    if (e.target.closest?.('.mesa,.panel,.num-juego')) { if (globo.querySelector('a')) calla(); if (meta !== max()) ir(max()); return; }
    // se queda a un lado del cursor, nunca debajo
    const lado = e.clientX > x + ancho() / 2 ? -150 : 70, dist = Math.abs(e.clientX - x - ancho() / 2);
    if (dist > 260 && !globo.classList.contains('si') && !llega) ir(libre(e.clientX + lado));
  }, { passive: true });
  let ts; if (fino) addEventListener('scroll', () => { clearTimeout(ts); ts = setTimeout(() => {
    if (!visible || andando) return;
    cuando = 0; mide(); if (globo.classList.contains('si')) { if (!tapa(x, true)) return; calla(); } ir(libre(x));
  }, 180); }, { passive: true });
  addEventListener('resize', () => { x = meta = Math.min(x, max()); pinta(); });
  el.querySelector('button').onclick = () => { salta(); Sonido.nota(4); if (actual) di(actual.dataset.guia, actual.dataset.sigue); };

  const secs = [...document.querySelectorAll('[data-guia]')], portada = document.querySelector('.portada');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || e.target === actual) return; actual = e.target; calla();
    if (!fino) ir(secs.indexOf(actual) % 2 ? 12 : max());
    // En el celular habla sola una vez; después, solo cuando la tocan
    if (!fino && yaHablo) return; yaHablo = true;
    setTimeout(() => { if (actual === e.target) cuenta(actual); }, 800);
  }), { rootMargin: '-45% 0px -45% 0px' });
  secs.forEach(s => io.observe(s));
  if (portada) new IntersectionObserver(([e]) => { muestra(!e.isIntersecting); if (e.isIntersecting) actual = null; }, { rootMargin: '-90px 0px -25% 0px' }).observe(portada); else muestra(true);
  // En formularios se aparta para no tapar lo que se escribe
  addEventListener('focusin', e => { if (e.target.matches('input:not([type=checkbox],[type=radio],[type=file]),select,textarea')) { calla(); if (!fino) el.classList.add('fuera'); } });
  addEventListener('focusout', () => { if (visible) el.classList.remove('fuera'); });

  document.querySelectorAll('[data-guia-alternar]').forEach(b => {
    const t = () => { b.textContent = oculta ? 'Mostrar a la guía' : 'Ocultar a la guía'; }; t();
    b.onclick = () => { oculta = !oculta; try { localStorage.setItem('guia', oculta ? 'no' : 'si'); } catch (e) { } t(); visible = false; el.classList.add('fuera'); calla(); if (!oculta) muestra(true); };
  });
  const mesa = document.querySelector('#mesa,#numJuego');
  if (mesa && !fino) new IntersectionObserver(([e]) => { el.classList.toggle('jugando', e.isIntersecting); }, { rootMargin: '-60% 0px 0px 0px' }).observe(mesa);
  const C = window.AUTODIDACTAS || {}, url = C.WHATSAPP ? `https://wa.me/${C.WHATSAPP}` : C.CORREO ? `mailto:${C.CORREO}` : C.YOUTUBE;
  document.querySelectorAll('[data-contacto]').forEach(a => { a.href = url + (a.dataset.contacto && url.startsWith('mailto') ? `?subject=${encodeURIComponent(a.dataset.contacto)}` : a.dataset.contacto && C.WHATSAPP ? `?text=${encodeURIComponent(a.dataset.contacto)}` : ''); });
  reposo(); pinta();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
