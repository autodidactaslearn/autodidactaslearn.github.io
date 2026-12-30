/* La caja de las consonantes: cinco familias para cantar, encajar y repasar. */
(function () {
  const $ = s => document.querySelector(s);
  /* Sílabas: palabras, colores y versos tomados de las tarjetas reales */
  const F = {
    arquitos: { n: 'Arquitos', p: [['m', 'ma', 'no', 'mano'], ['n', 'na', 'riz', 'nariz'], ['ñ', 'ña', 'me', 'name'], ['v', 'va', 'so', 'vaso'], ['y', 'ya', 'te', 'yate']], l: 'Ya vienen llegando todos los arquitos: de mano, de nariz, de ñame con su coronita.' },
    palitos: { n: 'Palitos', p: [['r', 'ra', 'ta', 'rata'], ['t', 'ta', 'za', 'taza'], ['f', 'fa', 'ro', 'faro'], ['l', 'lá', 'piz', 'lapiz'], ['j', 'ja', 'rra', 'jarra']], l: 'Y por la montaña están paraditos todos los palitos, como soldaditos.' },
    barriguitas: { n: 'Barriguitas', p: [['h', 'ha', 'cha', 'hacha'], ['d', 'da', 'do', 'dado'], ['b', 'ba', 'llena', 'ballena'], ['p', 'pa', 'pa', 'papa'], ['q', 'que', 'so', 'queso']], l: 'Si miras muy atento verás a las barriguitas rodando, rodando, porque son redondas.' },
    gusanitos: { n: 'Gusanitos', p: [['s', 'sa', 'po', 'sapo'], ['z', 'za', 'pato', 'zapato'], ['k', 'ka', 'yak', 'kayak'], ['w', 'wá', 'ter', 'water'], ['x', 'xi', 'lófono', 'xilofono']], l: 'Formando sus curvitas juegan los gusanitos.' },
    especiales: { n: 'Familias especiales', p: [['c', 'ca', 'sa', 'casa'], ['c', 'ce', 'pillo', 'cepillo'], ['g', 'ga', 'to', 'gato'], ['g', 'ge', 'latina', 'gelatina'], ['g', 'gui', 'tarra', 'guitarra']], l: 'Ya vienen llegando dos familias especiales: de casa, de cepillo.' }
  };
  const PAL = [['#CF2F86', '#861552'], ['#3FA82A', '#216414'], ['#2F9BD8', '#165E88'], ['#6A48BE', '#3A2378'], ['#E96A22', '#9A430E']];
  const VOC = { a: '#221A3D', e: '#2E9E4B', i: '#1E3F9E' };
  const MAY = [['#A8202C', '#5E0F17'], ['#14603A', '#0A3520'], ['#1E3F9E', '#101F57'], ['#4A2E9C', '#26155A'], ['#D92F3A', '#8E1420']];
  const { pz, juego, trazar, fin } = Caja, escena = $('#escenaC'), caja = $('#cajaC'), zona = $('#tablerosC'), mesa = $('#mesa'), ORDEN = Object.keys(F);
  const son = new Audio(); son.preload = 'none'; let f = 'arquitos', n = 0, paso = 'canta', abierta = false, carta = null;
  // La franja de arriba muestra la forma que da nombre a la familia
  const FORMA = {
    arquitos: [0, 1, 2, 3, 4].map(i => `<path d="M${12 + i * 38} 30V18a13 13 0 0126 0v12" stroke="${PAL[i][0]}" stroke-width="7" fill="none"/>`),
    palitos: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${18 + i * 20.500} 6v22" stroke="${PAL[i % 5][0]}" stroke-width="7" stroke-linecap="round"/>`),
    barriguitas: [0, 1, 2, 3, 4].map(i => `<circle cx="${24 + i * 38}" cy="17" r="12" fill="${PAL[i][0]}"/>`),
    gusanitos: [0, 1, 2].map(i => `<path d="M${12 + i * 62} 20q9-20 18-3t18 0" stroke="${PAL[i + 1][0]}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="${48 + i * 62}" cy="15" r="6.500" fill="${PAL[i + 1][0]}"/>`),
    especiales: [0, 1, 2, 3, 4].map(i => `<path transform="translate(${(i < 2 ? 18 : 34) + i * 34} 17)" fill="${PAL[i][0]}" d="M0-13l4 8 9 1-6.500 6 2 9L0 6.500-8.500 11l2-9L-13-4l9-1z"/>`)
  };
  const tablero = (k, jugar) => {
    const hueco = (l, h) => jugar ? `<button class="hueco-j" data-k="${l}" aria-label="Espacio para ${l}"><span class="sombra">${h}</span></button>` : `<span class="hueco-j lleno">${h}</span>`;
    return `<div class="tablero tc ${jugar ? 'juego' : ''}"><div class="lienzo"><div class="tc-franja"><svg viewBox="0 0 200 34" aria-hidden="true">${FORMA[k].join('')}</svg></div>${F[k].p.map(([l], i) => `<div class="tc-col" style="left:${2.500 + i * 19.200}%"><div>${hueco(l, pz(l, PAL[i]))}</div><div>${hueco(l.toUpperCase(), pz(l.toUpperCase(), MAY[i]))}</div></div>`).join('')}</div></div>`;
  };
  zona.innerHTML = ORDEN.map((k, i) => `<button class="tb" style="--i:${i - 2}" data-f="${k}" tabindex="-1" aria-label="Tablero: ${F[k].n}">${tablero(k)}</button>`).join('') +
    ['#D92F3A', '#1E3F9E', '#2E9E4B', '#CF2F86'].map((c, i) => `<span class="vuela" style="--n:${i}">${Arte.nota(c)}</span>`).join('') + ['m', 's', 'p'].map((l, i) => `<span class="hoja" style="--n:${i}">${l}${l}${l}</span>`).join('');
  caja.onclick = () => {
    abierta = !abierta; escena.classList.toggle('abierta', abierta); caja.setAttribute('aria-expanded', abierta);
    $('#cajaRotulo').textContent = abierta ? 'Elige una familia' : 'Toca para abrir';
    zona.querySelectorAll('.tb').forEach(b => { b.tabIndex = abierta ? 0 : -1; b.classList.remove('activa'); });
    $('#silabas').dataset.guia = abierta ? 'La mano empieza con ma. ¿Con qué empieza el sapo?' : '¡Toca la caja! Adentro hay cinco familias.';
    if (abierta) { Sonido.escala(); escena.scrollIntoView({ block: 'center', behavior: 'smooth' }); Guia.di('¡Se abrió! ¿Qué familia quieres conocer?'); } else { son.pause(); mesa.hidden = true; }
  };
  zona.onclick = e => { const b = e.target.closest('.tb'); if (b && abierta) { elegir(b.dataset.f); mesa.scrollIntoView({ block: 'start', behavior: 'smooth' }); } };
  function elegir(k) { son.pause(); son.removeAttribute('src'); f = k; n = 0; zona.querySelectorAll('.tb').forEach(b => b.classList.toggle('activa', b.dataset.f === k)); mesa.hidden = false; pintar(); }
  function pintar() {
    carta = null;
    mesa.innerHTML = `<div class="mesa-cabeza"><div class="familias" role="group" aria-label="Familias de consonantes">${ORDEN.map(k => `<button data-f="${k}" aria-pressed="${k === f}">${F[k].n}</button>`).join('')}</div>
      <div class="mesa-pasos" role="group" aria-label="Elegir paso">${[['canta', 'Canta'], ['encaja', 'Encaja'], ['repasa', 'Repasa']].map(([p, t]) => `<button data-paso="${p}" aria-pressed="${p === paso}">${Arte.ico[p]}${t}</button>`).join('')}</div></div><div class="mesa-juego"></div>`;
    ({ canta, encaja, repasa })[paso](mesa.querySelector('.mesa-juego'));
  }
  mesa.addEventListener('click', e => {
    const a = e.target.closest('.familias button'), b = e.target.closest('[data-paso]');
    if (a) { elegir(a.dataset.f); mesa.querySelector(`.familias [data-f="${f}"]`).focus({ preventScroll: true }); }
    if (b) { paso = b.dataset.paso; son.pause(); pintar(); mesa.querySelector(`[data-paso="${paso}"]`).focus({ preventScroll: true }); }
  });

  function encaja(el) {
    const L = F[f].p.map(x => x[0]), piezas = [...L.map((l, i) => [l, PAL[i]]), ...L.map((l, i) => [l.toUpperCase(), MAY[i]])], mezcla = piezas.map((p, i) => piezas[(i * 3 + 4) % 10]);
    el.innerHTML = `<div class="encaja">${tablero(f, true)}<div class="bandeja"><h3>Pon cada letra en su lugar</h3><p>Minúsculas arriba, mayúsculas abajo. Arrastra la pieza, o tócala y luego toca su espacio.</p><div class="fichas">${mezcla.map(([l, c]) => `<button class="ficha-j" data-k="${l}" aria-label="Pieza ${l}">${pz(l, c)}</button>`).join('')}</div><button class="boton claro chico" data-otra hidden>Jugar otra vez</button></div></div>`;
    el.querySelector('[data-otra]').onclick = () => encaja(el);
    juego(el, () => fin('¡Muy bien hecho! La familia está completa.'));
  }

  const REDONDA = 'M134 126C122 84 60 88 60 148s62 64 74 22', PANZA = 'M66 130c12-42 74-38 74 18s-62 64-74 22';
  const TRAZO = { m: ['M52 96v106', 'M52 130c0-40 48-40 48 0v72', 'M100 130c0-40 48-40 48 0v72'], n: ['M66 96v106', 'M66 134c0-50 68-50 68 0v68'], ñ: ['M66 96v106', 'M66 134c0-50 68-50 68 0v68', 'M72 64c12-14 22-14 30-6s18 6 26-4'], v: ['M58 96l42 106 42-106'], y: ['M58 96l42 92', 'M144 96L84 244'],
    r: ['M76 96v106', 'M76 136c4-32 28-44 54-38'], t: ['M96 54v118c0 28 22 34 44 26', 'M64 98h68'], f: ['M136 60c-28-14-46 2-46 32v110', 'M62 104h60'], l: ['M100 44v158'], j: ['M108 98v110c0 32-24 40-48 28', 'M108 62v1'],
    h: ['M64 44v158', 'M64 134c0-50 70-50 70 0v68'], d: [REDONDA, 'M136 44v158'], b: ['M66 44v158', PANZA], p: ['M66 96v146', PANZA], q: [REDONDA, 'M136 96v146'],
    s: ['M136 112c-18-26-72-20-70 10 2 32 74 18 72 52-2 34-60 36-78 8'], z: ['M62 98h74L62 200h78'], k: ['M70 44v158', 'M132 98l-60 56', 'M90 138l46 64'], w: ['M46 96l27 106 27-96 27 96 27-106'], x: ['M64 96l72 106', 'M136 96L64 202'], c: ['M140 118C120 82 60 88 60 148s60 66 80 30'], g: [REDONDA, 'M136 96v112c0 44-54 44-74 22'] };
  function repasa(el) {
    const L = [...new Set(F[f].p.map(x => x[0]))], l = F[f].p[n][0], T = TRAZO[l], [, s, r, img] = F[f].p[n];
    mesa.style.setProperty('--v', PAL[n][0]);
    el.innerHTML = `<div class="repasa"><div class="hoja-grande"><svg viewBox="20 26 160 232" role="img" aria-label="Letra ${l} punteada para repasar con el dedo"><path class="reng" d="M20 94h160M20 202h160"/>${T.map(d => `<path class="guion" d="${d}"/>`).join('')}${T.map(d => `<path class="tinta" d="${d}"/>`).join('')}<circle class="punta" r="9"/></svg></div>
      <div class="repasa-c"><div class="letras-f">${L.map(x => { const i = F[f].p.findIndex(q => q[0] === x); return `<button data-l="${i}" aria-pressed="${x === l}" aria-label="Repasar la ${x}">${pz(x, PAL[i])}</button>`; }).join('')}</div>
      <img src="assets/img/palabra-${img}.webp" alt="" width="260" height="200"><h3>«${l}» de ${s}${r}</h3><p>Pon el dedo en el punto rosado y sigue el camino.</p><div class="acciones"><button class="boton claro chico" data-mira>Mira cómo se hace</button><button class="boton claro chico" data-borra>Empezar de nuevo</button></div></div></div>`;
    el.querySelector('.letras-f').onclick = e => { const b = e.target.closest('button'); if (b) { n = +b.dataset.l; Sonido.nota(n * 2); repasa(el); } };
    trazar(el, T);
  }

  const pintaS = () => {
    const d = F[f], [l, s, r, img] = d.p[n], vocal = s.slice(-1).normalize('NFD')[0], cons = s.slice(0, -1);
    const col = t => `<i class="co">${cons}</i><i style="color:${VOC[vocal]}">${s.slice(-1)}</i>`;
    carta.innerHTML = `<div class="letras-f">${d.p.map((x, i) => `<button data-n="${i}" aria-pressed="${i === n}" aria-label="${x[1] + x[2]}">${pz(x[0], PAL[i])}</button>`).join('')}</div>
      <div class="palabra-f"><img src="assets/img/palabra-${img}.webp" alt="" width="260" height="200"><div><p class="entera"><b>${col()}</b>${r}</p><p class="sola">${col()}</p></div></div>
      <button class="boton claro chico oir">${Arte.ico.oido}<span>Escuchar la canción</span></button>`;
    $('#familiaFoto').src = `assets/img/tablero-${f}.webp`; $('#familiaFoto').alt = `Tablero real de la familia ${d.n.toLowerCase()}`; $('#familiaLetra').textContent = `«${d.l}»`;
    botonSon();
  };
  const botonSon = () => { const b = carta && carta.querySelector('.oir span'); if (b) b.textContent = son.paused ? 'Escuchar la canción' : 'Pausar'; Guia.canta(!son.paused); };
  son.onplay = son.onpause = son.onended = botonSon;
  function canta(el) {
    el.innerHTML = `<div class="silaba-juego"><div class="silaba-carta" aria-live="polite"></div><figure class="silaba-tablero"><img id="familiaFoto" width="900" height="664" alt=""><figcaption id="familiaLetra"></figcaption><a class="boton chico" href="cancion-${f}.html">${Arte.ico.play}Ver la canción animada</a></figure></div>`;
    carta = el.querySelector('.silaba-carta');
    carta.onclick = e => {
      const b = e.target.closest('[data-n]'); if (b) { n = +b.dataset.n; Sonido.nota(n * 2); pintaS(); carta.querySelector(`[data-n="${n}"]`).focus({ preventScroll: true }); }
      if (e.target.closest('.oir')) { if (!son.getAttribute('src')) son.src = `assets/audio/familia-${f}.mp3`; son.paused ? son.play().catch(() => { }) : son.pause(); }
    };
    pintaS();
  }
})();
