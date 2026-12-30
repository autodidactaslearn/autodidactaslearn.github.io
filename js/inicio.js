/* Portada: las letras caen, la niña salta sobre ellas y se sienta a leer. Sílabas y videos. */
(function () {
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const $ = s => document.querySelector(s);
  const palabra = $('.palabra');
  const C = [['#D92F3A', '#8E1420'], ['#1E3F9E', '#101F57'], ['#2E9E4B', '#14603A'], ['#6A48BE', '#3A2378'], ['#CF2F86', '#861552'], ['#1E3F9E', '#101F57'], ['#2E9E4B', '#14603A'], ['#D92F3A', '#8E1420'], ['#6A48BE', '#3A2378'], ['#2E9E4B', '#14603A'], ['#D92F3A', '#8E1420'], ['#1E3F9E', '#101F57']];
  const letras = [...'AUTODIDACTAS'];
  palabra.innerHTML = `<span class="fila">${letras.slice(0, 4).map((l, i) => p(l, i)).join('')}</span><span class="fila">${letras.slice(4).map((l, i) => p(l, i + 4)).join('')}</span><span class="salta-nina">${Arte.nina()}</span>`;
  function p(l, i) { return `<span class="letra-g pieza" style="--c:${C[i][0]};--s:${C[i][1]};--i:${i}">${l}</span>`; }
  const L = [...palabra.querySelectorAll('.letra-g')], nina = palabra.querySelector('.salta-nina'), svg = nina.firstElementChild;
  const pose = c => svg.setAttribute('class', 'nina ' + c);

  // Punto de apoyo encima de cada letra (los pies están en y=183 de 190; el asiento en y=136)
  const sobre = (i, y = 183) => {
    const l = L[i], fs = parseFloat(getComputedStyle(l).fontSize), w = nina.offsetWidth, h = w * 190 / 120;
    const arriba = l.offsetTop + l.offsetHeight / 2 - fs * .36;
    return [l.offsetLeft + l.offsetWidth / 2 - w / 2, arriba - h * y / 190];
  };
  let sitio = 10, listo = false, ocupado = false;
  const sienta = () => { const [x, y] = sobre(sitio, 136); nina.style.transform = `translate(${x}px,${y}px)`; pose('lee'); };
  const aplasta = i => { L[i].animate([{ transform: 'none' }, { transform: 'scale(1.1,.8)' }, { transform: 'scale(.96,1.07)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); };

  async function brinca(a, b, alto = 70, ms = 330) {
    const [x0, y0] = a, [x1, y1] = b, pasos = 12, k = [];
    for (let n = 0; n <= pasos; n++) { const t = n / pasos; k.push({ transform: `translate(${x0 + (x1 - x0) * t}px,${y0 + (y1 - y0) * t - alto * 4 * t * (1 - t)}px)` }); }
    nina.style.transform = k[pasos].transform; pose('salta');
    await nina.animate(k, { duration: ms, easing: 'linear' }).finished;
  }
  const espera = ms => new Promise(r => setTimeout(r, ms));

  async function entrada() {
    const e = nina.offsetWidth;
    nina.style.opacity = 0;
    await Promise.all(L.map((l, i) => l.animate([{ transform: `translateY(-90vh) rotate(${i % 2 ? 40 : -40}deg)` }, { transform: 'translateY(0) rotate(0) scale(1.12,.74)', offset: .7, easing: 'ease-out' }, { transform: 'scale(.94,1.1)', offset: .85 }, { transform: 'none' }], { duration: 620, delay: 60 + i * 65, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'backwards' }).finished));
    nina.style.opacity = 1;
    let a = sobre(0); await brinca([a[0] - e * 1.6, a[1] - 240], a, 30, 380); aplasta(0);
    const alto = e * .62;
    for (let i = 1; i < L.length; i++) { const b = sobre(i); await brinca(a, b, Math.abs(b[1] - a[1]) > 20 ? alto * 1.4 : alto, Math.abs(b[1] - a[1]) > 20 ? 460 : 255); aplasta(i); a = b; }
    pose('saluda'); await espera(900);
    await brinca(a, sobre(sitio, 136), alto, 330); aplasta(sitio); sienta(); listo = true;
  }

  async function irA(i) {
    if (!listo || ocupado) return; ocupado = true;
    let c = sitio, a = sobre(c); const d = Math.sign(i - c), e = nina.offsetWidth * .62;
    if (!d) { const s = sobre(c, 136); await brinca(s, s, e * 1.5, 480); aplasta(c); Sonido.nota(c); sienta(); ocupado = false; return; }
    while (c !== i) { c += d; const b = sobre(c); await brinca(a, b, e, 230); aplasta(c); Sonido.nota(c); a = b; }
    sitio = i; sienta(); ocupado = false;
  }
  L.forEach((l, i) => l.addEventListener('click', () => irA(i)));
  $('.portada').addEventListener('pointermove', e => { if (svg.classList.contains('lee') || svg.classList.contains('saluda')) Guia.ojos(svg, e); }, { passive: true });
  addEventListener('resize', () => { if (listo) sienta(); });
  (document.fonts ? document.fonts.load('700 40px Fredoka', 'A').catch(() => { }) : Promise.resolve()).then(() => {
    palabra.classList.add('lista');
    if (quieto || document.hidden) { listo = true; sienta(); } else entrada().catch(() => { listo = true; sienta(); });
  });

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
  const fam = $('#familias'), carta = $('#silabaCarta'), son = new Audio(); son.preload = 'none'; let f = 'arquitos', n = 0;
  const pintaS = () => {
    const d = F[f], [l, s, r, img] = d.p[n], vocal = s.slice(-1).normalize('NFD')[0], cons = s.slice(0, -1);
    const col = t => `<i class="co">${cons}</i><i style="color:${VOC[vocal]}">${s.slice(-1)}</i>`;
    carta.innerHTML = `<div class="letras-f">${d.p.map((x, i) => `<button data-n="${i}" aria-pressed="${i === n}" aria-label="${x[1] + x[2]}">${Caja.pz(x[0], PAL[i])}</button>`).join('')}</div>
      <div class="palabra-f"><img src="assets/img/palabra-${img}.webp" alt="" width="260" height="200"><div><p class="entera"><b>${col()}</b>${r}</p><p class="sola">${col()}</p></div></div>
      <button class="boton claro chico oir">${Arte.ico.oido}<span>Escuchar la canción</span></button>`;
    $('#familiaFoto').src = `assets/img/tablero-${f}.webp`; $('#familiaFoto').alt = `Tablero real de la familia ${d.n.toLowerCase()}`; $('#familiaLetra').textContent = `«${d.l}»`;
    fam.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); botonSon();
  };
  const botonSon = () => { const b = carta.querySelector('.oir span'); if (b) b.textContent = son.paused ? 'Escuchar la canción' : 'Pausar'; Guia.canta(!son.paused); };
  son.onplay = son.onpause = son.onended = botonSon;
  fam.innerHTML = Object.entries(F).map(([k, d]) => `<button data-f="${k}">${d.n}</button>`).join('');
  fam.onclick = e => { const b = e.target.closest('button'); if (!b) return; son.pause(); f = b.dataset.f; n = 0; son.removeAttribute('src'); pintaS(); };
  carta.onclick = e => {
    const b = e.target.closest('[data-n]'); if (b) { n = +b.dataset.n; Sonido.nota(n * 2); pintaS(); carta.querySelector(`[data-n="${n}"]`).focus({ preventScroll: true }); }
    if (e.target.closest('.oir')) { if (!son.getAttribute('src')) son.src = `assets/audio/familia-${f}.mp3`; son.paused ? son.play().catch(() => { }) : son.pause(); }
  };
  pintaS();

  /* Los videos de YouTube solo se cargan si se piden, para no gastar datos */
  const visor = $('#visor'), marco = visor.querySelector('.visor-marco');
  document.querySelectorAll('[data-video]').forEach(b => b.addEventListener('click', () => {
    marco.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0" title="${b.dataset.titulo}" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    visor.querySelector('.visor-pie span').textContent = b.dataset.titulo; visor.showModal();
  }));
  visor.addEventListener('close', () => { marco.innerHTML = ''; });
  visor.addEventListener('click', e => { if (e.target === visor || e.target.closest('[data-cerrar]')) visor.close(); });
})();
