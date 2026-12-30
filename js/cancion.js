/* Una página por canción (la que abre el QR de cada tablero). Todo el dibujo depende del segundo que suena, así nunca se desfasa. */
(function () {
  const $ = s => document.querySelector(s), clave = document.body.dataset.cancion;
  const calma = matchMedia('(prefers-reduced-motion:reduce)').matches ? .12 : 1;
  const COL = { a: ['#D92F3A', '#8E1420'], e: ['#3F9A24', '#23610F'], i: ['#1E7FC0', '#114E7A'], o: ['#6A48BE', '#3A2378'], u: ['#E2661A', '#9A3F0B'] }, JOTA = ['#CF2F86', '#861552'];
  const PAL = [['#CF2F86', '#861552'], ['#2E8F1C', '#1A5A0F'], ['#1E7FC0', '#114E7A'], ['#6A48BE', '#3A2378'], ['#E2661A', '#9A3F0B']];
  const FIESTA = ['#D92F3A', '#1E3F9E', '#2E9E4B', '#CF2F86', '#6A48BE'];

  /* Tiempos medidos en cada grabación, en segundos. risa: tres veces la vocal, tres la risa, y se repite. */
  const V = {
    a: { t: 'La fiesta de los aviones', n: [0, 3.7, 7.4, 11.1, 15.4, 19.6, 23.6], p: .45, f: .12, risa: [24.42, 24.93, 25.32, 26.2, 26.73, 27.09, 28.03, 28.57, 28.95, 30.06, 30.51, 30.93], l: ['En la fiesta de aviones se ríe la «a»', 'Los gusanos forman «a», como aviones al volar', 'Con sus amigos la «a» se ríe «ja»'], fondo: ['#BFE6FA', '#8FD07A'] },
    e: { t: 'La fiesta de los elefantes', n: [0, 4.4, 8.2, 11.9, 16.2, 19.9, 23.6], p: .45, f: .18, risa: [24.32, 24.8, 25.29, 26.1, 26.67, 27.1, 27.97, 28.43, 28.9, 29.82, 30.26, 30.72], l: ['En la fiesta de elefantes se ríe la «e»', 'Un puente es la «e», que la cruzas tú', 'Con sus amigos la «e» se ríe «je»'], fondo: ['#FFE39A', '#8FD07A'] },
    i: { t: 'La fiesta de la iglesia', n: [1.6, 6, 9.7, 13.4, 17.9, 21.8, 25.2], p: .44, f: .09, risa: [25.74, 26.22, 26.7, 27.66, 28.1, 28.54, 29.46, 29.93, 30.4, 31.28, 31.73, 32.19], l: ['En la fiesta de la iglesia se ríe la «i»', 'Un palito es la «i», con su puntito que está ahí', 'Con sus amigos la «i» se ríe «ji»'], fondo: ['#FBD3E3', '#7CC7A0'] },
    o: { t: 'La fiesta de los osos', n: [0, 4.6, 8.3, 12, 16.6, 19.9, 23.6], p: .46, f: .15, risa: [24.11, 24.63, 25.02, 26.4, 26.87, 27.3, 28.18, 28.66, 29.18, 30.08, 30.52, 30.99], l: ['En la fiesta de los osos se ríe la «o»', 'Redonda es la «o», como el aro del tambor', 'Con sus amigos la «o» se ríe «jo»'], fondo: ['#D9CDF7', '#8FD07A'] },
    u: { t: 'La fiesta de las uvas', n: [0, 4.4, 8.2, 11.9, 16.4, 20, 23.6], p: .44, f: .04, risa: [24.42, 24.87, 25.31, 26.27, 26.7, 27.15, 28.09, 28.54, 28.97, 29.87, 30.34, 30.83], l: ['En la fiesta de las uvas se ríe la «u»', 'Una cuerda es la «u», con que saltas, saltas tú', 'Con sus amigos la «u» se ríe «ju»'], fondo: ['#CDEFE8', '#A9D66B'] }
  };
  /* p: [letra, sílaba, resto, imagen, segundo en que se nombra] */
  const F = {
    arquitos: { t: 'La fiesta de los arquitos', p: .47, f: .13, llega: [1, 2.2, 3.4, 4.6, 5.8], w: [['m', 'ma', 'no', 'mano', 12.4], ['n', 'na', 'riz', 'nariz', 13.2], ['ñ', 'ña', 'me', 'name', 14.2], ['v', 'va', 'so', 'vaso', 19.1], ['y', 'ya', 'te', 'yate', 20.1]], l: [[0, '♪'], [8, 'Ya vienen llegando todos los arquitos'], [12.1, 'De mano, de nariz, de ñame con su coronita'], [16, 'De pura alegría brincaron de vaso, de yate'], [20.8, 'Quedando su colita como su piernita']], fondo: ['#BFE6FA', '#8FD07A'] },
    palitos: { t: 'La fiesta de los palitos', p: .46, f: .25, llega: [0, .25, .5, .75, 1], w: [['r', 'ra', 'ta', 'rata', 8.6], ['t', 'ta', 'za', 'taza', 9.6], ['f', 'fa', 'ro', 'faro', 10.6], ['l', 'lá', 'piz', 'lapiz', 11.5], ['j', 'ja', 'rra', 'jarra', 13.4]], l: [[0, 'Y por la montaña están paraditos'], [4.5, 'Todos los palitos, como soldaditos'], [8.3, 'De rata, de taza, de faro, de lápiz'], [12.2, 'Y la de jarra con su puntito']], fondo: ['#FFE39A', '#6FBF7A'] },
    barriguitas: { t: 'La fiesta de las barriguitas', p: .46, f: .33, llega: [0, .4, .8, 1.2, 1.6], w: [['h', 'ha', 'cha', 'hacha', 12.5], ['d', 'da', 'do', 'dado', 13.5], ['b', 'ba', 'llena', 'ballena', 15.2], ['p', 'pa', 'pa', 'papa', 20.1], ['q', 'que', 'so', 'queso', 21]], l: [[0, 'Si miras muy atento verás a las barriguitas'], [4.6, 'Rodando, rodando, porque son redondas'], [8.4, 'Alzando una mano van con mucha prisa'], [12.2, 'De hacha, de dado y de ballena'], [17.4, 'Brincando en una pierna están de papa, de queso']], fondo: ['#FBD3E3', '#8FD07A'] },
    gusanitos: { t: 'La fiesta de los gusanitos', p: .47, f: .43, llega: [0, .3, .6, .9, 1.2], w: [['s', 'sa', 'po', 'sapo', 4.1], ['z', 'za', 'pato', 'zapato', 4.8], ['k', 'ka', 'yak', 'kayak', 7.7], ['w', 'wá', 'ter', 'water', 8.8], ['x', 'xi', 'lófono', 'xilofono', 9.8]], l: [[0, 'Formando sus curvitas juegan los gusanitos'], [3.8, 'De sapo, de zapato, son los primeritos'], [7.4, 'De kayak, de wáter, de xilófono']], fondo: ['#CDEFE8', '#A9D66B'] },
    especiales: { t: 'La fiesta de dos familias especiales', p: .47, f: .33, llega: [0, .5, 1, 1.4, 1.8], w: [['c', 'ca', 'sa', 'casa', 4], ['c', 'ce', 'pillo', 'cepillo', 4.7], ['g', 'gui', 'tarra', 'guitarra', 8.3], ['g', 'ga', 'to', 'gato', 9.8], ['g', 'ge', 'latina', 'gelatina', 10.4]], l: [[0, 'Ya vienen llegando dos familias especiales'], [3.8, 'De casa, de cepillo, son muy importantes'], [7.5, 'Le siguen de guitarra, gato, gelatina'], [11.4, 'Jugando, jugando aprendiste las consonantes']], fondo: ['#D9CDF7', '#8FD07A'] }
  };
  const esV = !!V[clave], D = V[clave] || F[clave], ORDEN = [...Object.keys(V), ...Object.keys(F)];
  const negrita = l => l.replace(/«(.+?)»/g, '<b>$1</b>');

  /* ---------- Dibujos ---------- */
  const gorro = (x, y, c, r = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path fill="${c}" d="M-12 2L0-26 12 2q-12 5-24 0z"/><path d="M-8-7q8 4 15 0M-4.500-16q4 2 9 0" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/><circle cy="-27" r="5" fill="#FFC52E"/><path d="M-12 2q12 5 24 0" stroke="#FFC52E" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>`;
  const ojos = (x1, x2, y, r = 5.4) => `<g class="r-no"><circle cx="${x1}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x1 + .8}" cy="${y + .5}" r="${r * .55}" fill="#221A3D"/><circle cx="${x2 + .8}" cy="${y + .5}" r="${r * .55}" fill="#221A3D"/></g>
    <g class="r-si" stroke="#221A3D" stroke-width="2.800" fill="none" stroke-linecap="round"><path d="M${x1 - 5} ${y + 2}q5-7 10 0M${x2 - 5} ${y + 2}q5-7 10 0"/></g>`;
  const boca = (x, y, k = 1, c = '#7A1F2B') => `<path class="r-no" d="M${x - 5 * k} ${y}q${5 * k} ${5 * k} ${10 * k} 0" stroke="${c}" stroke-width="2.400" fill="none" stroke-linecap="round"/><g class="r-si"><path fill="#7A1420" d="M${x - 8 * k} ${y - 2}h${16 * k}q-1 ${13 * k}-${8 * k} ${13 * k}t-${8 * k}-${13 * k}z"/><path fill="#F0737A" d="M${x - 4 * k} ${y + 7 * k}q${4 * k}-${4 * k} ${8 * k} 0-${4 * k} ${5 * k}-${8 * k} 0z"/></g>`;
  const EXTRA = {
    a: c => `${gorro(60, 31, c, -8, .95)}<ellipse cx="79" cy="36" rx="17" ry="12" fill="#D92F3A"/>${ojos(74, 87, 33)}${boca(81, 42, .8, '#5C0F18')}`,
    e: c => `${gorro(70, 19, c, 8)}<circle cx="77" cy="33" r="5" fill="#8E9BB0"/>${ojos(71, 84, 31)}${boca(70, 45, .75, '#3E4759')}`,
    i: c => `<path fill="#FFF6E6" d="M48 46h40v28H48z"/>${gorro(68, 27, c, 0)}${ojos(60, 77, 51)}${boca(68.5, 61, 1)}`,
    o: c => `${gorro(50, 13, c, 0, 1.1)}<circle cx="35" cy="36" r="6" fill="#8A5530"/><circle cx="65" cy="36" r="6" fill="#8A5530"/>${ojos(36, 64, 36, 6)}<path fill="#D9A066" d="M40 52h20v14H40z"/>${boca(50, 56, .9)}`,
    u: c => `${gorro(50, 24, c, 6, .95)}${ojos(41, 57, 44, 6)}${boca(49, 54, .9)}`
  };
  const personaje = (v, c) => `<svg viewBox="-6 -26 112 108" aria-hidden="true"><g>${Arte.tema(v).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>${EXTRA[v](c)}</svg>`;

  // La consonante es un personaje: letra con volumen, ojos, gorro y piernas
  const CARA = { m: [50, 58, 50, 44], n: [50, 58, 50, 44], ñ: [50, 60, 50, 30], v: [50, 56, 50, 48], y: [50, 56, 50, 48], r: [48, 58, 50, 46], t: [50, 60, 50, 32], f: [50, 58, 54, 26], l: [50, 52, 50, 24], j: [52, 64, 50, 40], h: [50, 66, 34, 24], d: [44, 72, 66, 24], b: [56, 72, 34, 24], p: [54, 72, 50, 44], q: [46, 72, 50, 44], s: [50, 58, 50, 44], z: [50, 56, 50, 46], k: [48, 66, 32, 24], w: [50, 56, 50, 48], x: [50, 64, 50, 48], c: [46, 60, 50, 44], g: [48, 70, 50, 44] };
  const letra = (l, [c, s], i) => {
    const [x, y, gx, gy] = CARA[l], T = (a, b, col) => `<text x="${50 + a}" y="${104 + b}" fill="${col}">${l}</text>`;
    const pie = k => `<g class="pata" data-k="${k}"><path d="M${k ? 62 : 38} 98v32" stroke="#221A3D" stroke-width="6" stroke-linecap="round"/><path fill="${FIESTA[(i + 1) % 5]}" d="M${k ? 58 : 34} 138q0-11 8-11 11 1 13 11z"/></g>`;
    const brazo = k => `<g class="brazo" data-k="${k}"><path d="M${k ? 80 : 20} 82L${k ? 97 : 3} 92" stroke="#221A3D" stroke-width="5" stroke-linecap="round"/><circle cx="${k ? 98 : 2}" cy="93" r="5.500" fill="${s}"/></g>`;
    return `<svg viewBox="-10 -14 120 158" aria-hidden="true">${pie(0)}${pie(1)}${brazo(0)}${brazo(1)}<g class="cuerpo">${[4, 3, 2, 1].map(k => T(k, k * 1.1, s)).join('')}${T(0, 0, c)}${ojos(x - 9, x + 9, y, 7.500)}${boca(x, y + 13, .9, '#221A3D')}
      ${l === 'ñ' ? '<path class="corona" fill="#FFC52E" stroke="#E09A12" stroke-width="1.500" d="M30 30l-3-22 12 9L50 2l11 15 12-9-3 22z"/>' : gorro(gx, gy, FIESTA[(i + 2) % 5], l === 'd' ? 8 : -6, .8)}</g></svg>`;
  };
  const pz = (t, [c, s], cls = '') => `<span class="pieza ${cls}" style="--c:${c};--s:${s}">${t}</span>`;

  /* ---------- Escenario ---------- */
  const esc = $('#escenario'), verso = $('#verso'), bt = $('#tocar'), barra = $('#avance');
  document.body.style.setProperty('--cielo-c', D.fondo[0]); document.body.style.setProperty('--suelo', D.fondo[1]);
  const banderas = `<svg class="banderas" viewBox="0 0 1000 90" aria-hidden="true"><path d="M0 8Q250 70 500 22T1000 8" fill="none" stroke="#221A3D" stroke-width="3"/>${Array.from({ length: 20 }, (_, i) => { const u = (i + .5) / 20, a = u < .5 ? u * 2 : u * 2 - 1, q = (p, r, s) => (1 - a) * (1 - a) * p + 2 * a * (1 - a) * r + a * a * s, x = u * 1000, y = u < .5 ? q(8, 70, 22) : q(22, -26, 8); return `<path fill="${FIESTA[i % 5]}" d="M${x - 17} ${y}h34l-17 34z"/>`; }).join('')}</svg>`;
  const papel = Array.from({ length: 22 }, (_, i) => `<i class="papel" style="background:${[...FIESTA, '#FFC52E'][i % 6]}"></i>`).join('');
  const suelo = { palitos: 'M0 60L16 26 28 44 50 6 70 40 84 22 100 56V100H0z', barriguitas: 'M0 30C30 30 60 70 100 74V100H0z' }[clave] || 'M0 60C24 42 44 44 62 56S88 64 100 52V100H0z';
  esc.innerHTML = `<svg class="suelo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${suelo}"/></svg>${banderas}${papel}` + (esV ? `
    <div class="centro-v"><div class="meta">${metafora()}</div><div class="trio">${[0, 1, 2].map(() => `<span class="sil">${pz('j', JOTA, 'jj')}${pz(clave, COL[clave], 'vv')}</span>`).join('')}</div></div>
    ${[0, 1, 2, 3].map(i => `<div class="per">${personaje(clave, FIESTA[(i + (clave === 'a' ? 1 : 0)) % 5])}<b class="ja">¡j${clave}!</b></div>`).join('')}` : `
    <div class="tarjeta"></div>${D.w.map((w, i) => `<div class="let">${letra(w[0], PAL[i], i)}</div>`).join('')}`);
  esc.insertAdjacentHTML('beforeend', `<button id="tapa" aria-label="Escuchar ${D.t}"><span>${Arte.ico.play}</span></button>`); const tapa = $('#tapa');

  function metafora() {
    const s = (d, vb = '0 0 90 104') => `<svg viewBox="${vb}" aria-hidden="true">${d}</svg>`;
    if (clave === 'a') return s(`<path class="g1" d="M22 34C22 14 66 10 66 38v52" stroke="#EE7F92" stroke-width="13" fill="none" stroke-linecap="round"/><path class="g2" d="M66 58C40 48 18 58 20 76s34 18 46 0" stroke="#4FA32A" stroke-width="13" fill="none" stroke-linecap="round"/>${['h1', 'h2'].map((h, i) => `<g class="${h}"><circle r="9.500" fill="${i ? '#4FA32A' : '#EE7F92'}"/><circle cx="-3.500" cy="-2" r="3" fill="#fff"/><circle cx="3.500" cy="-2" r="3" fill="#fff"/><circle cx="-3" cy="-1.500" r="1.500" fill="#221A3D"/><circle cx="4" cy="-1.500" r="1.500" fill="#221A3D"/><path d="M-3 4q3 3 6 0" stroke="#221A3D" stroke-width="1.500" fill="none"/></g>`).join('')}`);
    if (clave === 'e') return s(`<path fill="#7CC7EE" d="M-30 86q10-7 20 0t20 0 20 0 20 0 20 0 20 0 20 0V104H-30z"/><path d="M14 60C14 8 78 8 78 60" stroke="#D9572B" stroke-width="10" fill="none"/><path d="M78 60H14c0 38 42 44 60 20" stroke="#C24A20" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 60h64" stroke="#FFC52E" stroke-width="2" stroke-dasharray="7 5"/>`) + `<div class="cruza">${Arte.nina()}</div>`;
    if (clave === 'i') return s('<g class="palo"><rect x="36" y="36" width="18" height="64" rx="8" fill="#D9A866"/><path d="M42 46v42M48 52v30" stroke="#B5803F" stroke-width="2.500" stroke-linecap="round"/></g><g class="punto"><circle cx="45" cy="17" r="11.500" fill="#4A2417"/><circle cx="41" cy="13" r="3" fill="#A56B42"/></g>');
    if (clave === 'o') return s('<g class="aro"><circle cx="45" cy="60" r="33" fill="none" stroke="#1E3F9E" stroke-width="12"/><circle cx="45" cy="60" r="33" fill="none" stroke="#FFC52E" stroke-width="12" stroke-dasharray="17.280 17.280"/></g>');
    return s('<path class="soga" stroke="#B5762B" stroke-width="7" fill="none" stroke-linecap="round"/>') + `<div class="salta-soga">${Arte.nina()}</div>`;
  }

  const Q = s => [...esc.querySelectorAll(s)], per = Q('.per'), let_ = Q('.let'), papeles = Q('.papel'), sil = Q('.sil'), meta = $('.meta'), trio = $('.trio'), tarjeta = $('.tarjeta');
  let W = 1, H = 1, S = 1; const mide = () => { W = esc.clientWidth; H = esc.clientHeight; S = Math.min(W, H); if (audio.paused) cuadro(tiempo()); };
  const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), suave = x => { x = lim(x); return x * x * (3 - 2 * x); };
  const bote = x => { x = lim(x); return x < .55 ? (x / .55) ** 2 : x < .8 ? 1 - .16 * Math.sin(Math.PI * (x - .55) / .25) : 1 - .05 * Math.sin(Math.PI * (x - .8) / .2); };
  const golpe = (t, h, d = .42) => t >= h && t < h + d ? 1 - (t - h) / d : 0;
  const mueve = (el, x, y, r = 0, sx = 1, sy = sx) => { el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(1)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`; };
  const ver = (el, o) => { el.style.opacity = lim(o).toFixed(2); el.style.visibility = o > .01 ? 'visible' : 'hidden'; };

  let ultimo = '';
  const di = h => { if (h !== ultimo) { ultimo = h; verso.innerHTML = h; } };

  function cuadro(t) {
    const suena = t > .02, B = (t - D.f) / D.p, br = Math.abs(Math.sin(Math.PI * B)) * calma, va = Math.sin(Math.PI * B) * calma;
    papeles.forEach((p, i) => { const u = (i * .618 + t * (.035 + i % 5 * .008) * calma) % 1; p.style.transform = `translate(${((i * .377 + Math.sin(t * .8 + i) * .02 * calma) % 1) * W}px,${u * H * 1.1 - 20}px) rotate(${i * 50 + t * 90 * calma}deg)`; });
    (esV ? vocal : familia)(t, br, va, suena);
  }

  /* Vocales: llegan a la fiesta, la metáfora forma la letra, llega la j y todos se ríen a compás */
  function vocal(t, br, va, suena) {
    const n = D.n, ap = W < H, fin = n[6], ri = D.risa;
    let g = -1; ri.forEach((h, k) => { if (t >= h - .03) g = k; });
    const golpea = g >= 0 ? golpe(t, ri[g], .4) : 0, jota = g >= 0 && Math.floor(g / 3) % 2 === 1, risa = t >= fin && suena;
    const acabo = g === 11 && t > ri[11] + 1;
    // Versos: cada uno se canta dos veces
    if (!suena) di(negrita(D.l[0]));
    else if (risa) { const G = Math.max(0, Math.floor(g / 3)), k = g - G * 3; di([0, 1, 2].map(i => `<b class="${g >= 0 && i <= k ? 'ya' : ''}">${G % 2 ? 'j' : ''}${clave}</b>`).join(', ')); }
    else di(negrita(D.l[t < n[2] ? 0 : t < n[4] ? 1 : 2]));

    // Centro
    const m = t >= n[2] && t < n[4] ? suave((t - n[2]) / .35) * (1 - suave((t - n[4] + .75) / .6)) : 0;
    ver(meta, m); mueve(meta, 0, 0, 0, .9 + .1 * m); if (m) formar(t - n[2], n[3] - n[2], br, va);
    ver(trio, 1 - m);
    const amigos = t >= n[4] && !risa, llegaJ = [n[4] + (n[5] - n[4]) * .62, n[5] + (fin - n[5]) * .62], G = Math.max(0, Math.floor(g / 3));
    sil.forEach((s, k) => {
      const J = s.firstChild, solo = !risa || acabo, vis = solo ? k === 1 : g >= 0 && k <= g - G * 3;
      s.style.display = solo && k !== 1 ? 'none' : ''; ver(s, vis ? 1 : 0);
      const conJ = acabo || (risa ? jota : amigos && t > llegaJ[0]); J.style.display = conJ ? '' : 'none';
      const h = risa && !acabo ? golpe(t, ri[Math.min(11, G * 3 + k)], .4) : 0;
      const entra = !suena || t > 1 ? 1 : bote(t / .9), pj = amigos ? Math.max(golpe(t, llegaJ[0]), golpe(t, llegaJ[1])) : 0;
      mueve(s, 0, -(1 - entra) * H * .7 - h * S * .06 * calma - (risa ? 0 : br * S * .02), risa ? (k - 1) * 3 : va * 3, 1 + (h * .3 + pj * .22) * calma, 1 + (h * .3 + pj * .22) * calma - (risa ? 0 : (1 - br) * .04 * calma));
      if (conJ) J.style.transform = `translateX(${amigos ? -(1 - suave((t - llegaJ[0]) / .3)) * S * .5 : 0}px)`;
    });
    trio.classList.toggle('tres', risa && !acabo); trio.classList.toggle('dos', acabo || (amigos && t > llegaJ[0]));

    // Personajes
    const casa = ap ? [[.2, .2], [.8, .2], [.2, .83], [.8, .83]] : [[.12, .33], [.88, .33], [.15, .78], [.85, .78]];
    per.forEach((el, i) => {
      const w = el.offsetWidth, [hx, hy] = casa[i], izq = i % 2 === 0; let x = hx * W, y = hy * H, r = va * 8 * (i % 3 ? 1 : -1), mira = izq ? 1 : -1;
      if (clave === 'a' && suena && !risa) { // los aviones dan vueltas alrededor de la letra
        const a = t * .85 * calma + i * Math.PI / 2 + Math.PI * 1.2, rx = W * (ap ? .35 : .38), ry = H * (ap ? .37 : .31); x = W / 2 + Math.cos(a) * rx; y = H * .53 + Math.sin(a) * ry; mira = -Math.sin(a) >= 0 ? 1 : -1; r = Math.cos(a) * 14 * mira * calma + va * 4;
      }
      if (clave === 'e' && suena) r = va * 5;
      const e = suena ? suave((t - i * .35) / 1.1) : 1; if (e < 1) x += (izq ? -1 : 1) * (1 - e) * W * .6;
      let sube = br * S * (clave === 'a' ? .012 : .045);
      const rie = (risa && !acabo && jota) || (amigos && (golpe(t, llegaJ[0], .9) || golpe(t, llegaJ[1], .9)) > 0) || acabo;
      if (risa && !acabo) { sube = golpea * S * (jota ? .1 : .04) * calma; r = jota ? Math.sin(t * 38 + i) * 5 * calma : (g % 2 ? 7 : -7) * calma; }
      const plano = 1 - (sube ? 0 : .02);
      el.classList.toggle('rie', !!rie); el.style.setProperty('--mira', mira);
      mueve(el, x - w / 2, y - w / 2 - sube, r, 1 + (jota ? golpea * .14 : 0), plano + (jota ? golpea * .14 : 0));
      el.firstChild.style.transform = `scaleX(${mira})`;
      const b = el.lastChild, toca = risa && jota && !acabo ? golpe(t, ri[g], .46) : 0, mio = toca && (i === 1 || i === 2) === (g % 2 === 1); ver(b, mio ? Math.min(1, toca * 3) : 0); if (mio) b.style.transform = `translateY(${-(1 - toca) * S * .07}px) rotate(${izq ? -8 : 8}deg) scale(${.8 + .4 * (1 - toca)})`;
    });
  }

  function formar(u, d, br, va) {
    const q = s => meta.querySelector(s), otra = u > d, w = otra ? u - d : u;
    if (clave === 'a') [['.g1', '.h1', .1], ['.g2', '.h2', 1.5]].forEach(([p, h, t0], i) => {
      const P = q(p), L = P.getTotalLength(), a = L * suave((u - t0) / 1.5), z = P.getPointAtLength(a); P.style.strokeDasharray = `${a} 999`; P.style.visibility = a > .5 ? '' : 'hidden';
      q(h).setAttribute('transform', `translate(${z.x} ${z.y}) rotate(${(otra ? va * 12 : Math.sin(u * 9) * 10 * calma).toFixed(1)}) scale(${a > .5 ? 1 + br * .08 : 0})`); });
    if (clave === 'e') { const k = suave((w - .5) / (d - 1.1)), g = q('.cruza'); g.style.left = `${otra ? 72 - 44 * k : 28 + 44 * k}%`; g.style.transform = `translateX(-50%) scaleX(${otra ? -1 : 1})`; g.firstElementChild.setAttribute('class', 'nina ' + (k > 0 && k < 1 ? 'camina' : 'saluda')); }
    if (clave === 'i') { q('.palo').setAttribute('transform', `translate(0 ${otra ? 0 : -130 * (1 - bote(u / .7))}) rotate(${va * 3} 45 100)`); const c = w - 1.8; q('.punto').setAttribute('transform', otra ? `translate(0 ${-Math.abs(Math.sin(Math.PI * lim(c / .8))) * 16 - br * 3})` : `translate(0 ${-90 * (1 - bote(c / .6))})`); q('.punto').style.visibility = otra || c > 0 ? '' : 'hidden'; }
    if (clave === 'o') { const k = suave(u / 1.7); q('.aro').setAttribute('transform', `translate(${-150 * (1 - k)} ${-br * 6}) rotate(${(-260 * (1 - k) + (u > 1.7 ? (u - 1.7) * 90 * calma : 0)).toFixed(1)} 45 60)`); }
    if (clave === 'u') { const c = calma < 1 ? 1 : Math.cos(Math.PI * (u / D.p)), y = 26 + 82 * c; q('.soga').setAttribute('d', `M12 26C12 ${y} 78 ${y} 78 26`); const g = q('.salta-soga'), s = Math.max(0, c); g.style.transform = `translate(-50%,${-s * 24}%)`; g.firstElementChild.setAttribute('class', 'nina ' + (s > .25 ? 'salta' : 'parada')); }
  }

  /* Consonantes: cada familia se mueve como dice su canción */
  function familia(t, br, va, suena) {
    let L = D.l[0][1]; if (suena) D.l.forEach(([s, x]) => { if (t >= s) L = x; }); di(L === '♪' ? D.t : L);
    let act = -1; if (suena) D.w.forEach((w, i) => { if (t >= w[4] - .05) act = i; });
    const dura = act >= 0 ? (act < 4 ? Math.min(D.w[act + 1][4], D.w[act][4] + 2.6) : D.w[act][4] + 3) : 0, enseña = act >= 0 && t < dura;
    if (enseña && tarjeta.dataset.i !== String(act)) { const [, s, r, img] = D.w[act], j = s.length - (s === 'que' || s === 'gui' ? 2 : 1); tarjeta.dataset.i = act; tarjeta.innerHTML = `<img src="assets/img/palabra-${img}.webp" alt=""><p><b style="color:${PAL[act][0]}">${s.slice(0, j)}</b><b>${s.slice(j)}</b>${r}</p>`; }
    if (enseña) { const k = lim((t - D.w[act][4] + .05) / .22); ver(tarjeta, k * 3); mueve(tarjeta, 0, -br * S * .008, -2 + act % 2 * 4, .6 + .4 * k + Math.sin(Math.PI * k) * .12 * calma); } else ver(tarjeta, 0);

    const ap = W < H * .9, w = let_[0].offsetWidth, h = w * 158 / 120, vals = { palitos: t > 3 && t < 8.3, rueda: t > 4.6 && t < 8.3, mano: t > 8.4 && t < 12.3, pierna: t > 17.4 };
    // En pantalla ancha las letras dejan sitio a la tarjeta
    const aparta = ap || !suena ? 0 : suave((t - D.w[0][4] + 1) / .8) * (1 - suave((t - D.w[4][4] - 2.6) / .6));
    let_.forEach((el, i) => {
      let cx = ap ? (i < 3 ? .18 + i * .32 : .34 + (i - 3) * .32) : .11 + i * .195, cy = ap ? (i < 3 ? .67 : .92) : .84; cx -= aparta * (.02 + i * .058);
      if (clave === 'barriguitas' && !ap) cy = .66 + i * .06; if (clave === 'especiales' && !ap) cx += i < 2 ? -.02 : .02;
      let x = cx * W, y = cy * H - h * .5, r = 0, paso = va * 16, k = 1, alza = 0, sy = 1;
      const e = suena ? suave((t - D.llega[i]) / 1.5) : 1; if (e < 1) { x += (1 - e) * (clave === 'especiales' && i > 1 ? W - x + w : -x - w); paso = Math.sin(t * 13) * 26 * calma; }
      let sube = br * S * .025;
      if (clave === 'arquitos') { sube = br * S * .03; if (t > 16 && t < 20.8) { sube = br * S * (i > 2 ? .13 : .07); alza = 1; } if (t > 20.8) r = i === 4 ? Math.sin(t * 14) * 12 * calma : va * 6; }
      if (clave === 'palitos') { sube = 0; r = 0; paso = va * 24; if (vals.palitos) { paso = 0; sy = 1 + (1 - br) * .03; alza = t > 6.6 ? .5 : 0; } if (i === 4 && t > 14.9) sube = Math.abs(Math.sin((t - 14.9) * 6)) * S * .08 * calma * lim(17.5 - t); }
      if (clave === 'barriguitas') { if (vals.rueda) { r = suave((t - 4.6 - i * .12) / 3.1) * 720 * (calma < 1 ? 0 : 1); sube = Math.sin(Math.PI * lim((t - 4.6) / 3.6)) * S * .03; } if (vals.mano) { alza = 1; paso = Math.sin(t * 14) * 22 * calma; } if (vals.pierna) { sube = br * S * .07; paso = 34; } }
      if (clave === 'gusanitos') { const o = Math.sin(t * 4.2 + i * 1.1) * calma; x += o * S * .025; r = Math.cos(t * 4.2 + i * 1.1) * 10 * calma; sy = 1 + o * .08; }
      if (clave === 'especiales') { r = va * 6 * (i < 2 ? 1 : -1); if (t > 11.4) { sube = br * S * .06; alza = 1; } }
      const p = act >= i ? golpe(t, D.w[i][4] - .05, .5) : 0, mio = enseña && act === i;
      if (mio) { k = 1.16 + p * .2 * calma; sube += p * S * .06 * calma; alza = 1; } else if (enseña) k = .94;
      el.classList.toggle('rie', mio || (suena && t > audio.duration - 2.5)); el.style.zIndex = mio ? 5 : 2;
      mueve(el, x - w / 2, y - h / 2 - sube, r, k, k * sy);
      el.querySelectorAll('.pata').forEach((q, z) => { q.style.transform = `rotate(${(vals.pierna && clave === 'barriguitas' ? (z ? 40 : 0) : z ? -paso : paso).toFixed(1)}deg)`; });
      el.querySelectorAll('.brazo').forEach((q, z) => { q.style.transform = `rotate(${((z ? -1 : 1) * (alza * 75 + br * 18 * (alza ? 1 : .6))).toFixed(1)}deg)`; });
      const c = el.querySelector('.corona'); if (c) c.style.transform = `translateY(${suena && t > 14.7 && t < 16 ? -golpe(t, 14.9, .7) * 16 * calma : 0}px)`;
    });
  }

  /* ---------- Sonido ---------- */
  const audio = new Audio(`assets/audio/${esV ? 'vocal' : 'familia'}-${clave}.mp3`); audio.preload = 'auto';
  let base = 0, marca = 0, raf = 0;
  // currentTime avanza a saltos en algunos celulares: entre salto y salto se completa con el reloj
  const tiempo = () => { const c = audio.currentTime, a = performance.now(); if (c !== base) { base = c; marca = a; } return audio.paused ? c : c + Math.min(.25, (a - marca) / 1000); };
  const gira = () => { const t = tiempo(); cuadro(t); if (!arrastra) barra.value = audio.duration ? t / audio.duration * 1000 : 0; raf = audio.paused ? 0 : requestAnimationFrame(gira); };
  let arrastra = false;
  const pinta = () => { const on = !audio.paused; bt.innerHTML = (on ? Arte.ico.pausa : Arte.ico.play) + `<span>${on ? 'Pausa' : audio.ended ? 'Otra vez' : 'Escuchar'}</span>`; tapa.classList.toggle('fuera', on || audio.currentTime > .1 && !audio.ended); document.body.classList.toggle('sonando', on); if (on && !raf) raf = requestAnimationFrame(gira); };
  const alterna = () => { if (audio.error) audio.load(); if (audio.paused) audio.play().catch(() => { if (audio.error) verso.textContent = 'No se pudo cargar la canción. Revisa tu internet y toca otra vez.'; ultimo = ''; }); else audio.pause(); };
  audio.addEventListener('play', pinta); audio.addEventListener('pause', pinta);
  audio.addEventListener('ended', () => { pinta(); confeti(); $('#despues').classList.add('listo'); });
  bt.onclick = esc.onclick = alterna;
  addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,a,input')) { e.preventDefault(); alterna(); } });
  barra.addEventListener('input', () => { arrastra = true; if (audio.duration) { audio.currentTime = barra.value / 1000 * audio.duration; cuadro(audio.currentTime); tapa.classList.add('fuera'); } });
  barra.addEventListener('change', () => { arrastra = false; });
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: D.t, artist: 'Autodidactas' });

  const sig = ORDEN[(ORDEN.indexOf(clave) + 1) % ORDEN.length];
  $('#siguiente').href = `cancion-${sig}.html`; $('#siguiente').textContent = `Siguiente: ${(V[sig] || F[sig]).t.replace('La fiesta', 'la fiesta')}`;
  $('#baja').href = audio.getAttribute('src') || audio.src; $('#baja').insertAdjacentHTML('afterbegin', Arte.ico.baja);
  $('#lista').innerHTML = ORDEN.map(k => `<a href="cancion-${k}.html" ${k === clave ? 'aria-current="page"' : ''} aria-label="${(V[k] || F[k]).t}">${V[k] ? pz(k, COL[k]) : F[k].w.filter((w, i, a) => a.findIndex(z => z[0] === w[0]) === i).map(w => pz(w[0], PAL[F[k].w.indexOf(w)])).join('')}</a>`).join('');
  pinta(); new ResizeObserver(mide).observe(esc); mide(); document.fonts?.ready.then(mide);
  window.Cancion = { audio, cuadro };
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
