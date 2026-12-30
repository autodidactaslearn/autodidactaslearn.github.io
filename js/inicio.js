/* Portada: las letras caen, la niña salta sobre ellas y se sienta a leer. */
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
    // Nunca salta más alto que el espacio libre bajo el menú
    if (y0 > -palabra.offsetTop) alto = Math.min(alto, Math.max(12, palabra.offsetTop - $('.portada').offsetTop + Math.min(y0, y1) - 6));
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
})();
