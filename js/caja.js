/* La caja de las vocales: abrir, cantar, encajar y repasar. */
(function () {
  const COL = { a: ['#D92F3A', '#8E1420', '#7A1F2B', '#43101A'], e: ['#58B437', '#2F7A1B', '#14603A', '#0A3520'], i: ['#45B0E6', '#1B6E9E', '#1E3F9E', '#101F57'], o: ['#6A48BE', '#3A2378', '#4A2E9C', '#26155A'], u: ['#EE7A2B', '#A3480F', '#D92F3A', '#8E1420'] };
  const J = ['#CF2F86', '#861552'], JM = ['#EE9CC4', '#A9507C'];
  const V = {
    i: { fiesta: 'iglesias', letra: ['En la fiesta de la iglesia se ríe la «i»', 'Un palito es la «i», con su puntito que está ahí', 'Con sus amigos la «i» se ríe «ji»', 'i, i, i; ji, ji, ji'], pista: 'La i es un palito con su puntito.', off: 1.2 },
    o: { fiesta: 'osos', letra: ['En la fiesta de los osos se ríe la «o»', 'Redonda es la «o», como el aro del tambor', 'Con sus amigos la «o» se ríe «jo»', 'o, o, o; jo, jo, jo'], pista: 'La o es redonda como un aro.' },
    u: { fiesta: 'uvas', letra: ['En la fiesta de las uvas se ríe la «u»', 'Una cuerda es la «u», con que saltas, saltas tú', 'Con sus amigos la «u» se ríe «ju»', 'u, u, u; ju, ju, ju'], pista: 'La u es la cuerda con que saltas.' },
    e: { fiesta: 'elefantes', letra: ['En la fiesta de elefantes se ríe la «e»', 'Un puente es la «e», que la cruzas tú', 'Con sus amigos la «e» se ríe «je»', 'e, e, e; je, je, je'], pista: 'La e es un puente que se cruza.' },
    a: { fiesta: 'aviones', letra: ['En la fiesta de aviones se ríe la «a»', 'Los gusanos forman «a», como aviones al volar', 'Con sus amigos la «a» se ríe «ja»', 'a, a, a; ja, ja, ja'], pista: 'Dos gusanos juntos forman la a.' }
  };
  const ORDEN = ['a', 'e', 'i', 'o', 'u'];
  const pz = (t, [c, s], cls = '') => `<span class="pieza ${cls}" style="--c:${c};--s:${s}">${t}</span>`;
  const minus = v => [COL[v][0], COL[v][1]], mayus = v => [COL[v][2], COL[v][3]];
  const jota = v => pz('j', J) + pz(v, minus(v)), JOTA = v => pz('J', JM) + pz(v.toUpperCase(), mayus(v));

  /* El tablero, con la misma distribución que el de madera */
  const fiesta = v => {
    const pos = [[34, 4, 30, -8], [30, 34, 36, 4], [52, 60, 26, 8], [20, 66, 26, -6]];
    const conf = ['#D92F3A', '#1E3F9E', '#2E9E4B', '#FFC52E', '#CF2F86'];
    let h = pos.map(([x, y, w, r]) => `<span class="fig" style="left:${x}%;top:${y}%;width:${w}%;rotate:${r}deg">${Arte.tema(v)}</span>`).join('');
    for (let i = 0; i < 26; i++) h += `<i style="left:${(i * 37 + 5) % 97}%;top:${(i * 53 + 7) % 95}%;background:${conf[i % 5]};rotate:${i * 40}deg"></i>`;
    return h;
  };
  const tablero = (v, juego) => {
    const M = v.toUpperCase();
    const hueco = (k, html, cls) => juego ? `<button class="hueco-j ${cls}" data-k="${k}" aria-label="Espacio para ${k}"><span class="sombra">${html}</span></button>` : `<span class="hueco-j lleno ${cls}">${html}</span>`;
    const fijo = (html, cls = '') => `<span class="hueco-j lleno ${cls}">${html}</span>`;
    let cols = '';
    for (let c = 0; c < 3; c++) {
      const f = c === 0 ? hueco : (k, h, s) => fijo(h, s);
      cols += `<div class="col" style="left:${50.500 + c * 16.200}%">
        <div class="celda bl">${f(v, pz(v, minus(v)), 'med')}</div><div class="celda az"><div class="arco">${f('j' + v, jota(v), 'sil')}</div></div></div>
        <div class="col ab" style="left:${50.500 + c * 16.200}%">
        <div class="celda bl">${f(M, pz(M, mayus(v)), 'med')}</div><div class="celda ve"><div class="arco">${f('J' + M, JOTA(v), 'sil')}</div></div></div>`;
    }
    return `<div class="tablero ${juego ? 'juego' : ''}" data-v="${v}"><div class="lienzo">
      <div class="t-fiesta">${fiesta(v)}${hueco(M + ' grande', pz(M, mayus(v)), 'gr iz')}${hueco(v + ' grande', pz(v, minus(v)), 'gr de')}</div>
      <div class="t-metafora">${Arte.metafora(v)}</div>
      <div class="t-risa">${hueco('j' + v + ' grande', jota(v), 'gg')}</div>${cols}</div></div>`;
  };

  /* Arrastrar o tocar piezas hasta su lugar. Lo usan los tableros de vocales y el de números. */
  function juego(el, alTerminar) {
    let sel = null;
    const huecos = [...el.querySelectorAll('.hueco-j[data-k]')], fichas = [...el.querySelectorAll('.ficha-j')];
    const marca = f => { fichas.forEach(x => x.classList.toggle('elegida', x === f)); sel = f; };
    const poner = (f, h) => {
      // "a" grande y "a" chica son piezas distintas, como en el tablero real
      if (h.dataset.k !== f.dataset.k || h.classList.contains('lleno')) { f.classList.remove('mal'); void f.offsetWidth; f.classList.add('mal'); Sonido.nota(0, .12); marca(null); return false; }
      h.innerHTML = h.querySelector('.sombra').innerHTML; h.classList.add('lleno', 'recien'); h.disabled = true;
      f.classList.add('puesta'); f.disabled = true; marca(null);
      const n = fichas.filter(x => x.disabled).length; Sonido.nota(n);
      if (n === fichas.length) { el.querySelector('[data-otra]').hidden = false; alTerminar(); }
      return true;
    };
    huecos.forEach(h => h.addEventListener('click', () => { if (sel) poner(sel, h); }));
    fichas.forEach(f => {
      let x0, y0, mov = false, suelto = false;
      f.addEventListener('pointerdown', e => { if (f.disabled || e.button) return; x0 = e.clientX; y0 = e.clientY; mov = false; f.setPointerCapture(e.pointerId); });
      f.addEventListener('pointermove', e => {
        if (!f.hasPointerCapture(e.pointerId)) return;
        const dx = e.clientX - x0, dy = e.clientY - y0;
        if (!mov && Math.hypot(dx, dy) < 6) return;
        mov = true; f.classList.add('en-mano'); f.style.translate = `${dx}px ${dy}px`;
      });
      const soltar = e => {
        if (!mov) return; suelto = true; setTimeout(() => { suelto = false; }, 0);
        const r = f.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        f.classList.remove('en-mano'); f.style.translate = ''; mov = false;
        if (e.type === 'pointercancel') return;
        const cerca = huecos.map(h => { const q = h.getBoundingClientRect(); return [h, Math.hypot(q.left + q.width / 2 - cx, q.top + q.height / 2 - cy), Math.max(q.width, q.height)]; })
          .filter(([h, d, t]) => !h.classList.contains('lleno') && d < Math.max(46, t * .75)).sort((a, b) => a[1] - b[1]);
        if (cerca.length) poner(f, (cerca.find(c => c[0].dataset.k === f.dataset.k) || cerca[0])[0]);
      };
      f.addEventListener('pointerup', soltar); f.addEventListener('pointercancel', soltar);
      f.addEventListener('click', () => { if (!suelto && !f.disabled) marca(sel === f ? null : f); });
    });
  }

  const fin = (t) => { confeti(); Sonido.escala(); Guia.di(t); };
  /* Seguir con el dedo los trazos T dentro del svg de el */
  function trazar(el, T) {
    const svg = el.querySelector('svg'), tinta = [...el.querySelectorAll('.tinta')], punta = el.querySelector('.punta');
    const largo = tinta.map(p => p.getTotalLength()); let k = 0, s = 0, dibuja = false, demo = 0;
    const pone = () => {
      tinta.forEach((p, i) => { const a = i < k ? largo[i] : i === k ? s : 0; p.style.strokeDasharray = `${a} 9999`; p.style.visibility = a > .5 ? 'visible' : 'hidden'; });
      const p = k < T.length && tinta[k].getPointAtLength(s); punta.style.display = p ? '' : 'none'; if (p) { punta.setAttribute('cx', p.x); punta.setAttribute('cy', p.y); }
    };
    const sigue = () => { s = 0; k++; Sonido.nota(k * 2); pone(); if (k === T.length) { dibuja = false; fin('¡Muy bien hecho! ¡Felicitaciones!'); } };
    const pt = e => { const m = svg.getScreenCTM().inverse(); return new DOMPoint(e.clientX, e.clientY).matrixTransform(m); };
    const cerca = q => {
      if (k >= T.length) return; let mejor = -1;
      for (let a = s; a <= Math.min(largo[k], s + 34); a += 2) { const p = tinta[k].getPointAtLength(a); if (Math.hypot(p.x - q.x, p.y - q.y) < 20) mejor = a; }
      if (mejor >= s) { s = mejor; if (s >= largo[k] - 5) { s = largo[k]; sigue(); } else pone(); }
    };
    svg.addEventListener('pointerdown', e => { cancelAnimationFrame(demo); if (k >= T.length) { k = 0; s = 0; } const q = pt(e); let toca = false; for (let a = 0; a <= s + 2 && !toca; a += 4) { const p = tinta[k].getPointAtLength(Math.min(a, s)); toca = Math.hypot(p.x - q.x, p.y - q.y) < 30; } if (toca) { dibuja = true; svg.setPointerCapture(e.pointerId); cerca(q); } });
    svg.addEventListener('pointermove', e => { if (dibuja) (e.getCoalescedEvents?.() || [e]).forEach(c => cerca(pt(c))); });
    ['pointerup', 'pointercancel'].forEach(n => svg.addEventListener(n, () => { dibuja = false; }));
    const cero = () => { cancelAnimationFrame(demo); k = 0; s = 0; pone(); };
    el.querySelector('[data-borra]').onclick = cero;
    el.querySelector('[data-mira]').onclick = () => {
      cero(); let ant = performance.now();
      const f = t => { if (!svg.isConnected) return; s += (t - ant) * .13; ant = t; if (s >= largo[k]) { s = 0; k++; } if (k < T.length) { pone(); demo = requestAnimationFrame(f); } else { pone(); demo = setTimeout(cero, 900); } };
      demo = requestAnimationFrame(f);
    };
    pone();
  }

  const $ = s => document.querySelector(s);
  const escena = $('#escena'), caja = $('#cajaBoton'), mesa = $('#mesa'), zona = $('#tableros');
  window.Caja = { pz, COL, juego, trazar, fin };
  if (!escena) return;
  const audio = new Audio(); audio.preload = 'none';
  let v = 'a', paso = 'canta', abierta = false;

  zona.innerHTML = ORDEN.map((k, i) => `<button class="tb" style="--i:${i - 2}" data-v="${k}" tabindex="-1" aria-label="Tablero de la ${k}">${tablero(k)}</button>`).join('') +
    ['#D92F3A', '#1E3F9E', '#2E9E4B', '#CF2F86'].map((c, i) => `<span class="vuela" style="--n:${i}">${Arte.nota(c)}</span>`).join('') +
    ['a', 'o', 'e'].map((l, i) => `<span class="hoja" style="--n:${i}">${l}${l}${l}</span>`).join('');

  caja.addEventListener('click', () => {
    abierta = !abierta;
    escena.classList.toggle('abierta', abierta);
    caja.setAttribute('aria-expanded', abierta);
    $('#cajaRotulo').textContent = abierta ? 'Elige una vocal' : 'Toca para abrir';
    zona.querySelectorAll('.tb').forEach(b => { b.tabIndex = abierta ? 0 : -1; });
    document.querySelector('#caja').dataset.guia = abierta ? 'Canta, encaja y repasa. ¡Prueba los tres juegos!' : '¡Toca la caja! Adentro hay cinco tableros.';
    if (abierta) { Sonido.escala(); escena.scrollIntoView({ block: 'center', behavior: 'smooth' }); Guia.di('¡Se abrió! Elige la vocal que más te guste.'); }
    else { audio.pause(); mesa.hidden = true; zona.querySelectorAll('.tb').forEach(b => b.classList.remove('activa')); }
  });
  zona.addEventListener('click', e => { const b = e.target.closest('.tb'); if (b && abierta) elegir(b.dataset.v, true); });

  function elegir(k, baja) {
    v = k; audio.pause();
    zona.querySelectorAll('.tb').forEach(b => b.classList.toggle('activa', b.dataset.v === k));
    mesa.hidden = false; pintar();
    if (baja) mesa.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function pintar() {
    mesa.style.setProperty('--v', COL[v][0]); mesa.style.setProperty('--vs', COL[v][1]);
    mesa.innerHTML = `<div class="mesa-cabeza">
      <div class="mesa-vocales" role="group" aria-label="Elegir vocal">${ORDEN.map(k => `<button data-voc="${k}" aria-pressed="${k === v}">${pz(k, minus(k))}</button>`).join('')}</div>
      <div class="mesa-pasos" role="group" aria-label="Elegir paso">${[['canta', 'Canta'], ['encaja', 'Encaja'], ['repasa', 'Repasa']].map(([p, t]) => `<button data-paso="${p}" aria-pressed="${p === paso}">${Arte.ico[p]}${t}</button>`).join('')}</div>
    </div><div class="mesa-juego"></div>`;
    ({ canta, encaja, repasa })[paso](mesa.querySelector('.mesa-juego'));
  }
  mesa.addEventListener('click', e => {
    const a = e.target.closest('[data-voc]'), b = e.target.closest('[data-paso]');
    if (a) { elegir(a.dataset.voc); mesa.querySelector(`[data-voc="${v}"]`).focus({ preventScroll: true }); }
    if (b) { paso = b.dataset.paso; audio.pause(); pintar(); mesa.querySelector(`[data-paso="${paso}"]`).focus({ preventScroll: true }); }
  });

  /* Paso 1 */
  function canta(el) {
    const d = V[v];
    el.innerHTML = `<div class="canta"><div class="canta-escena">${[0, 1, 2].map(n => `<span style="--n:${n}">${Arte.tema(v)}</span>`).join('')}${pz(v, minus(v), 'canta-letra')}</div>
      <div><h3>La fiesta de ${v === 'i' ? 'la iglesia' : (v === 'u' ? 'las ' : 'los ') + d.fiesta}</h3>
      <ol class="letra">${d.letra.map(l => `<li>${l.replace(/«(.+?)»/g, '<b>$1</b>')}</li>`).join('')}</ol>
      <button class="boton tocar">${Arte.ico.play}<span>Escuchar</span></button><div class="avance"><i></i></div></div></div>`;
    const caja = el.querySelector('.canta'), bt = el.querySelector('.tocar'), li = el.querySelectorAll('.letra li'), av = el.querySelector('.avance i');
    if (!audio.src.endsWith(`vocal-${v}.mp3`)) audio.src = `assets/audio/vocal-${v}.mp3`;
    const estado = () => {
      if (!caja.isConnected) return;
      const on = !audio.paused; caja.classList.toggle('sonando', on);
      bt.innerHTML = (on ? Arte.ico.pausa : Arte.ico.play) + `<span>${on ? 'Pausa' : 'Escuchar'}</span>`;
      Guia.canta(on);
    };
    audio.onplay = audio.onpause = estado;
    audio.onended = () => { estado(); li.forEach(x => x.classList.remove('ya')); Guia.di('¡Qué bonito cantas! Ahora vamos a encajar.'); };
    audio.onerror = () => { if (caja.isConnected) bt.querySelector('span').textContent = 'No se pudo cargar. Toca otra vez'; };
    audio.ontimeupdate = () => {
      const n = Math.min(3, Math.floor(Math.max(0, audio.currentTime - (d.off || .4)) / 8));
      li.forEach((x, i) => x.classList.toggle('ya', i === n && !audio.ended));
      av.style.transform = `scaleX(${audio.currentTime / (audio.duration || 33)})`;
    };
    bt.onclick = () => { if (audio.error) audio.load(); audio.paused ? audio.play().catch(() => { }) : audio.pause(); };
  }

  /* Paso 2 */
  function encaja(el) {
    const M = v.toUpperCase();
    const P = [[M + ' grande', pz(M, mayus(v))], [v + ' grande', pz(v, minus(v))], ['j' + v + ' grande', jota(v)], [v, pz(v, minus(v))], ['j' + v, jota(v)], [M, pz(M, mayus(v))], ['J' + M, JOTA(v)]];
    const mezcla = P.map((p, i) => [p, (i * 5 + 2) % 7]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
    el.innerHTML = `<div class="encaja">${tablero(v, true)}
      <div class="bandeja"><h3>Pon cada pieza en su lugar</h3><p>Arrástrala, o tócala y luego toca su espacio.</p>
      <div class="fichas">${mezcla.map(([k, h]) => `<button class="ficha-j ${k.includes('grande') ? 'g' : ''}" data-k="${k}" aria-label="Pieza ${k}">${h}</button>`).join('')}</div>
      <button class="boton claro chico" data-otra hidden>Jugar otra vez</button></div></div>`;
    el.querySelector('[data-otra]').onclick = () => encaja(el);
    juego(el, () => fin('¡Muy bien hecho! Todas las piezas en su sitio.'));
  }

  /* Paso 3 */
  const TRAZO = {
    a: ['M138 122C124 88 62 90 62 146s62 58 76 22', 'M140 94v108'], e: ['M62 150h80c0-62-80-66-80-2 0 58 60 64 78 32'],
    i: ['M100 98v104', 'M100 60v1'], o: ['M100 94c-54 0-54 108 0 108s54-108 0-108'], u: ['M62 96v58c0 62 76 62 76 0V96', 'M138 96v106']
  };
  function repasa(el) {
    const T = TRAZO[v];
    el.innerHTML = `<div class="repasa"><div class="hoja-grande"><svg viewBox="20 30 160 200" role="img" aria-label="Letra ${v} punteada para repasar con el dedo">
      <path class="reng" d="M20 94h160M20 202h160"/>${T.map(d => `<path class="guion" d="${d}"/>`).join('')}${T.map(d => `<path class="tinta" d="${d}"/>`).join('')}<circle class="punta" r="9"/></svg></div>
      <div class="repasa-lado"><div class="repasa-pista">${Arte.metafora(v)}</div><h3>${V[v].pista}</h3><p>Pon el dedo en el punto rosado y sigue el camino.</p>
      <div class="acciones"><button class="boton claro chico" data-mira>Mira cómo se hace</button><button class="boton claro chico" data-borra>Empezar de nuevo</button></div></div></div>`;
    trazar(el, T);
  }

})();
