/* El tablero de los números: contar, encajar y buscar agujeros. Misma distribución y colores que el de madera. */
(function () {
  const $ = s => document.querySelector(s), { pz, juego } = Caja, sitio = $('#numJuego'), modos = $('#numModos');
  const N = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const COL = { 0: ['#F6C516', '#B88A00'], 1: ['#F09A1A', '#A8620A'], 2: ['#D92F3A', '#8E1420'], 3: ['#58B437', '#2F7A1B'], 4: ['#2F8FD8', '#165E88'], 5: ['#D81E5B', '#8C0F38'], 6: ['#8A3FA0', '#552066'], 7: ['#E23A22', '#93200F'], 8: ['#1F7A3C', '#0E4521'], 9: ['#33268C', '#1C1456'] };
  const BOLA = { 1: '#8CCBF2', 2: '#23349C', 3: '#EE6FA8', 4: '#C8202F', 5: '#A24FC0', 6: '#F1EFF5', 7: '#22A85A', 8: '#E8391F', 9: '#F0BE1E' };
  // Lugar de cada bolita, en porcentaje, como en el tablero real
  const P = { 1: [[50, 50]], 2: [[68, 28], [32, 72]], 3: [[75, 20], [50, 50], [25, 80]], 4: [[30, 28], [70, 28], [30, 72], [70, 72]], 5: [[25, 22], [75, 22], [50, 50], [25, 78], [75, 78]], 6: [[30, 20], [70, 20], [30, 50], [70, 50], [30, 80], [70, 80]], 7: [[30, 18], [70, 18], [22, 50], [50, 50], [78, 50], [30, 82], [70, 82]], 8: [[50, 14], [32, 32], [68, 32], [16, 50], [84, 50], [32, 68], [68, 68], [50, 86]], 9: [[20, 20], [50, 20], [80, 20], [20, 50], [50, 50], [80, 50], [20, 80], [50, 80], [80, 80]] };
  const PISO = n => n < 4 ? '#5DB7EA' : n < 7 ? '#F6A9CB' : '#8FD9A8', ORDEN = [7, 8, 9, 4, 5, 6, 1, 2, 3];
  const bolas = n => `<span class="tn-b" style="--fb:${PISO(n)};--bc:${BOLA[n]}">${P[n].map(([x, y]) => `<i style="left:${x}%;top:${y}%"></i>`).join('')}</span>`;
  const num = n => pz(n, COL[n]);
  const HUECOS = { 1: 0, 2: 0, 3: 0, 4: 1, 5: 0, 6: 1, 7: 0, 8: 2, 9: 1 };
  let modo = 'cuenta', reloj = [];
  const MODOS = [['cuenta', 'Contar'], ['encaja', 'Encajar'], ['huecos', 'Buscar agujeros']];
  const lado = (h, p) => { $('.num-lado').innerHTML = `<h3>${h}</h3><p>${p}</p>`; };
  const limpia = () => { reloj.forEach(clearTimeout); reloj = []; };

  function pintar() {
    limpia(); modos.innerHTML = MODOS.map(([k, t]) => `<button data-k="${k}" aria-pressed="${k === modo}">${t}</button>`).join('');
    if (modo === 'encaja') return encaja();
    sitio.innerHTML = `<div class="tn">${ORDEN.map(n => `<button class="tn-c" data-n="${n}" aria-label="Número ${n}"><span class="tn-n">${num(n)}</span>${bolas(n)}</button>`).join('')}</div><div class="num-lado" aria-live="polite"></div>`;
    modo === 'cuenta' ? lado('Toca un número', 'Las bolitas se cuentan una por una y suenan cada vez más alto.') : lado('¿Cuántos agujeros tiene?', 'Mira la forma del número y tócalo para saberlo. Pista: hay uno que tiene dos.');
    sitio.querySelector('.tn').onclick = e => {
      const b = e.target.closest('.tn-c'); if (!b) return; const n = +b.dataset.n; limpia();
      sitio.querySelectorAll('.tn-c').forEach(x => x.classList.toggle('on', x === b));
      if (modo === 'huecos') { const h = HUECOS[n]; for (let i = 0; i < h; i++) reloj.push(setTimeout(() => Sonido.nota(4 + i * 3), i * 260)); if (!h) Sonido.nota(0); return lado(h ? `El ${n} tiene ${h === 1 ? 'un agujero' : 'dos agujeros'}` : `El ${n} no tiene agujeros`, h === 2 ? '¡Ese es! Una línea que se cierra dos veces.' : h ? 'La línea se cierra y deja algo dentro.' : 'La línea queda abierta. Un dedo puede entrar y salir.'); }
      const B = [...b.querySelectorAll('i')]; B.forEach(x => { x.style.visibility = 'hidden'; });
      sitio.querySelectorAll('i').forEach(x => { if (!b.contains(x)) x.style.visibility = ''; });
      B.forEach((x, i) => reloj.push(setTimeout(() => { x.style.visibility = ''; x.classList.remove('late'); void x.offsetWidth; x.classList.add('late'); Sonido.nota(i); $('.num-lado h3').textContent = N[i + 1][0].toUpperCase() + N[i + 1].slice(1); }, 120 + i * 380)));
      lado('…', n < 7 ? `Un piso más arriba está el ${n + 3}: son tres más.` : n === 9 ? 'Es el escalón más alto del tablero.' : `A su derecha está el ${n + 1}: es uno más.`);
    };
  }
  function encaja() {
    const mezcla = [5, 2, 8, 1, 6, 9, 3, 7, 4];
    sitio.innerHTML = `<div class="tn">${ORDEN.map(n => `<div class="tn-c"><button class="tn-n hueco-j" data-k="${n}" aria-label="Lugar junto a ${n} ${n === 1 ? 'bolita' : 'bolitas'}"><span class="sombra">${num(n)}</span></button>${bolas(n)}</div>`).join('')}</div>
      <div class="num-lado"><h3>¿Dónde vive cada número?</h3><p>Arrástralo junto a sus bolitas, o tócalo y luego toca su lugar.</p><div class="fichas">${mezcla.map(n => `<button class="ficha-j" data-k="${n}" aria-label="Número ${n}">${num(n)}</button>`).join('')}</div><button class="boton claro chico" data-otra hidden>Jugar otra vez</button></div>`;
    // Sin sombra del número: la única pista son las bolitas, como al sacar todas las piezas
    sitio.querySelectorAll('.sombra').forEach(s => { s.style.opacity = 0; });
    sitio.querySelector('[data-otra]').onclick = encaja;
    juego(sitio, () => { confeti(); Sonido.escala(); Guia.di('¡Muy bien hecho! Del uno al nueve.'); });
  }
  modos.onclick = e => { const b = e.target.closest('button'); if (b) { modo = b.dataset.k; pintar(); modos.querySelector(`[data-k="${modo}"]`).focus({ preventScroll: true }); } };
  pintar();

  /* Dibujos de las tres ideas */
  const col = ['#D81E5B', '#2F8FD8', '#1F7A3C'];
  $('#arteEscalera').innerHTML = `<svg viewBox="0 0 320 200" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => { const h = n * 18, x = 14 + (n - 1) * 33; return `<rect x="${x}" y="${190 - h}" width="29" height="${h}" rx="5" fill="${['#5DB7EA', '#F6A9CB', '#6CC98B'][Math.floor((n - 1) / 3)]}"/><text x="${x + 14.5}" y="${182 - h}" style="font-size:19px" fill="#221A3D">${n}</text>`; }).join('')}</svg>`;
  $('#arteFiguras').innerHTML = `<svg viewBox="0 0 320 200" aria-hidden="true">${[4, 5, 9].map((n, k) => `<g transform="translate(${8 + k * 104} 38)"><rect width="96" height="96" rx="14" fill="#fff"/>${P[n].map(([x, y]) => `<circle cx="${x * .96}" cy="${y * .96}" r="10.500" fill="${col[k]}"/>`).join('')}<text x="48" y="132" fill="${col[k]}">${n}</text></g>`).join('')}</svg>`;
  $('#arteHuecos').innerHTML = `<div class="huecos-fila">${[[1, 'Ninguno'], [6, 'Uno'], [8, 'Dos'], [0, 'Uno']].map(([n, t]) => `<div>${num(n)}<small>${t}</small></div>`).join('')}</div>`;
})();
