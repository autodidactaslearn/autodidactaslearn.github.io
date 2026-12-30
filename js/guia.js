/* La niña guía, los sonidos y el confeti. */
(function () {
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

  let ctx;
  window.Sonido = {
    nota(n = 0, vol = .16) {
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
        const esc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26], o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
        o.type = 'triangle'; o.frequency.value = 392 * 2 ** (esc[n % 12] / 12);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .45);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .5);
      } catch (e) { /* sin audio, seguimos */ }
    },
    escala() { [0, 2, 3, 5].forEach((n, i) => setTimeout(() => Sonido.nota(n), i * 95)); }
  };

  window.confeti = function () {
    if (quieto) return;
    const c = document.createElement('canvas'), k = c.getContext('2d'); c.className = 'confeti';
    c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    const col = ['#D92F3A', '#FFC52E', '#2E9E4B', '#45B0E6', '#5A3DA8', '#CF2F86'];
    const p = Array.from({ length: 110 }, (_, i) => ({ x: innerWidth * (i % 2), y: innerHeight * .8, vx: (i % 2 ? -1 : 1) * (4 + Math.random() * 13), vy: -10 - Math.random() * 15, r: Math.random() * 6, c: col[i % 6], w: 7 + Math.random() * 8 }));
    let n = 0; (function f() {
      k.clearRect(0, 0, c.width, c.height);
      p.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .42; q.vx *= .985; q.r += .15; k.save(); k.translate(q.x, q.y); k.rotate(q.r); k.fillStyle = q.c; k.fillRect(-q.w / 2, -q.w / 4, q.w, q.w / 2); k.restore(); });
      ++n < 170 ? requestAnimationFrame(f) : c.remove();
    })();
  };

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
  const ir = d => { meta = Math.max(10, Math.min(max(), d)); if (quieto) { x = meta; pinta(); return; } if (!andando && Math.abs(meta - x) > 6) { andando = true; ant = performance.now(); requestAnimationFrame(anda); } };
  function anda(t) {
    const dt = Math.min(.05, (t - ant) / 1000); ant = t; const d = meta - x, v = Math.min(620, 230 + Math.abs(d) * .7);
    if (Math.abs(d) <= v * dt || oculta) { x = meta; andando = false; svg.style.scale = '1 1'; reposo(); pinta(); return; }
    mira = Math.sign(d); x += mira * v * dt; pose('camina'); svg.style.scale = `${mira} 1`; pinta(); requestAnimationFrame(anda);
  }
  const salta = () => {
    if (quieto) return; pose('salta');
    svg.animate([{ transform: 'translateY(0) scale(1.1,.85)' }, { transform: 'translateY(-70px) scale(.95,1.06)', offset: .45, easing: 'ease-in' }, { transform: 'translateY(0) scale(1.12,.86)', offset: .88 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }).onfinish = () => { if (!andando) reposo(); };
  };
  const calla = () => globo.classList.remove('si');
  const di = (t, sig) => {
    if (oculta || !visible) return; globo.firstElementChild.textContent = t; globo.querySelector('a')?.remove();
    if (sig) { const [h, n] = sig.split('|'), a = document.createElement('a'); a.href = h; a.textContent = n; globo.append(a); a.style.display = 'block'; a.onclick = calla; }
    globo.classList.add('si'); pinta(); clearTimeout(tg); tg = setTimeout(calla, sig ? 7500 : 4500);
  };
  const muestra = s => {
    if (oculta) s = false; if (s === visible) return; visible = s; el.classList.toggle('fuera', !s);
    if (s) { pinta(); if (!quieto) { pose('salta'); svg.animate([{ transform: 'translateY(-60vh)' }, { transform: 'translateY(0) scale(1.15,.82)', offset: .82, easing: 'ease-out' }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.5,0,.9,.6)' }).onfinish = () => { if (!andando) reposo(); }; } }
    else calla();
  };
  window.Guia = { di, salta, pose, muestra, canta(b) { cantando = b; if (!andando) reposo(); }, ojos };

  function ojos(s, e) { const r = s.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .28, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 120); s.style.setProperty('--ox', (dx / d * 2.4 * m * (s === svg && andando ? mira : 1)).toFixed(2)); s.style.setProperty('--oy', (dy / d * 2.4 * m).toFixed(2)); }
  if (fino) addEventListener('pointermove', e => {
    if (!visible) return; ojos(svg, e);
    // en el juego y en la ficha espera al costado, para no tapar nada
    if (e.target.closest?.('.mesa,.panel')) { if (meta !== max()) ir(max()); return; }
    // se queda a un lado del cursor, nunca debajo
    const lado = e.clientX > x + ancho() / 2 ? -150 : 70, dist = Math.abs(e.clientX - x - ancho() / 2);
    if (dist > 260 && !globo.matches(':hover')) ir(e.clientX + lado);
  }, { passive: true });
  addEventListener('resize', () => { x = meta = Math.min(x, max()); pinta(); });
  el.querySelector('button').onclick = () => { salta(); Sonido.nota(4); if (actual) di(actual.dataset.guia, actual.dataset.sigue); };

  const secs = [...document.querySelectorAll('[data-guia]')], portada = document.querySelector('.portada');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || e.target === actual) return; actual = e.target; calla();
    if (!fino) ir(secs.indexOf(actual) % 2 ? 12 : max());
    // En el celular habla sola una vez; después, solo cuando la tocan
    if (!fino && yaHablo) return; yaHablo = true;
    setTimeout(() => { if (actual === e.target) di(actual.dataset.guia, actual.dataset.sigue); }, 800);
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
  const mesa = document.querySelector('#mesa');
  if (mesa && !fino) new IntersectionObserver(([e]) => { el.classList.toggle('jugando', e.isIntersecting); }, { rootMargin: '-60% 0px 0px 0px' }).observe(mesa);
  const C = window.AUTODIDACTAS || {}, url = C.WHATSAPP ? `https://wa.me/${C.WHATSAPP}` : C.CORREO ? `mailto:${C.CORREO}` : C.YOUTUBE;
  document.querySelectorAll('[data-contacto]').forEach(a => { a.href = url; });
  reposo(); pinta();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
