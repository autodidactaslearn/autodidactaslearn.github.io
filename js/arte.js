/* Ilustraciones en SVG: la niña guía, los temas de cada vocal y los iconos. */
(function () {
  const PIEL = '#EBAE84', PELO = '#5B3422', PELO2 = '#7A4A30', AZUL = '#2FA4DE', ROSA = '#E8509F';

  const nina = () => `
<svg class="nina" viewBox="0 0 120 190" aria-hidden="true" focusable="false">
 <g class="n-todo">
  <path fill="${PELO}" d="M25 48C18 82 22 100 34 103c9 3 43 3 52 0 12-3 16-21 9-55z"/>
  <g class="n-pierna n-pi"><path d="M50 122V146" stroke="${PIEL}" stroke-width="12" stroke-linecap="round"/>
   <g class="n-tib"><path d="M50 146V170" stroke="${PIEL}" stroke-width="11" stroke-linecap="round"/><path fill="${ROSA}" d="M39 183c-2-10 4-16 11-16s8 5 8 16z"/><path fill="#fff" d="M39 181h19v4H39z"/></g></g>
  <g class="n-pierna n-pd"><path d="M70 122V146" stroke="${PIEL}" stroke-width="12" stroke-linecap="round"/>
   <g class="n-tib"><path d="M70 146V170" stroke="${PIEL}" stroke-width="11" stroke-linecap="round"/><path fill="${ROSA}" d="M62 183c0-11 1-16 8-16s13 6 11 16z"/><path fill="#fff" d="M62 181h19v4H62z"/></g></g>
  <path fill="${ROSA}" d="M41 110h38l4 25q-11 4-21 0l-2-8-2 8q-10 4-21 0z"/>
  <path fill="${AZUL}" d="M46 84q14-6 28 0l7 33q-21 7-42 0z"/>
  <g class="n-libro"><path fill="#fff" d="M36 98l24 6 24-6v24l-24 7-24-7z"/><path fill="#FFC52E" d="M33 95l27 8v28l-27-8zM87 95l-27 8v28l27-8z"/><path stroke="#E09A12" stroke-width="2" d="M60 103v28"/><path fill="#CF2F86" d="M41 107l10 3v9l-10-3z"/></g>
  <g class="n-brazo n-bi"><path d="M46 91L37 105" stroke="${AZUL}" stroke-width="13" stroke-linecap="round"/>
   <g class="n-ante"><path d="M36 107L32 123" stroke="${PIEL}" stroke-width="9" stroke-linecap="round"/><circle cx="31.500" cy="125" r="5.500" fill="${PIEL}"/></g></g>
  <g class="n-brazo n-bd"><path d="M74 91L83 105" stroke="${AZUL}" stroke-width="13" stroke-linecap="round"/>
   <g class="n-ante"><path d="M84 107L88 123" stroke="${PIEL}" stroke-width="9" stroke-linecap="round"/><circle cx="88.500" cy="125" r="5.500" fill="${PIEL}"/></g></g>
  <g class="n-cabeza">
   <path d="M60 74v12" stroke="#D9976B" stroke-width="11" stroke-linecap="round"/>
   <circle cx="31" cy="54" r="6" fill="${PIEL}"/><circle cx="89" cy="54" r="6" fill="${PIEL}"/>
   <ellipse cx="60" cy="50" rx="30" ry="29" fill="${PIEL}"/>
   <ellipse cx="41" cy="62" rx="6" ry="4" fill="#F08A7C" opacity=".6"/><ellipse cx="79" cy="62" rx="6" ry="4" fill="#F08A7C" opacity=".6"/>
   <g class="n-ojos"><ellipse cx="48" cy="52" rx="6.500" ry="7.500" fill="#fff"/><ellipse cx="72" cy="52" rx="6.500" ry="7.500" fill="#fff"/>
    <g class="n-pupilas"><circle cx="48" cy="53" r="4.400" fill="#2B1A14"/><circle cx="72" cy="53" r="4.400" fill="#2B1A14"/><circle cx="49.600" cy="51.200" r="1.500" fill="#fff"/><circle cx="73.600" cy="51.200" r="1.500" fill="#fff"/></g></g>
   <path d="M42 41q6-4 11-1M67 40q6-3 11 1" stroke="${PELO}" stroke-width="2.600" fill="none" stroke-linecap="round"/>
   <path class="n-sonrisa" d="M52 66q8 7 16 0" stroke="#9C3B34" stroke-width="2.800" fill="none" stroke-linecap="round"/>
   <g class="n-canto"><ellipse cx="60" cy="68" rx="7" ry="7.500" fill="#8E2A2F"/><ellipse cx="60" cy="72" rx="4.500" ry="3" fill="#F0737A"/></g>
   <path fill="${PELO}" d="M26 58C18 20 40 8 62 9c26 1 40 20 32 49-3-8-5-15-8-20-14 0-30-4-38-13-3 9-13 14-17 17-2 5-3 10-5 16z"/>
   <path d="M50 16c-9 4-15 12-17 20M66 14c10 3 17 10 21 19" stroke="${PELO2}" stroke-width="3" fill="none" stroke-linecap="round"/>
   <path fill="#CF2F86" d="M80 17l12-7 2 14zM80 17l-10-9-4 12z"/><circle cx="80" cy="17" r="4" fill="#F6BBD3"/>
  </g>
 </g>
</svg>`;

  /* Un dibujo por vocal, igual que en los tableros: aviones, elefantes, iglesias, osos y uvas */
  const uva = (c, x, y) => [[0, 0], [11, 0], [22, 0], [33, 0], [5.5, 9], [16.500, 9], [27.500, 9], [11, 18], [22, 18], [16.500, 27]]
    .map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="6.800" fill="${c}"/><circle cx="${x + a - 2}" cy="${y + b - 2}" r="1.600" fill="#fff" opacity=".55"/>`).join('');
  const temas = {
    a: `<path fill="#D92F3A" d="M8 44C6 36 16 34 30 34l44-8c12-2 20 2 20 8s-10 10-20 12l-46 6C16 54 10 52 8 44z"/><path fill="#fff" d="M74 28c10-2 18 1 19 6l-14 1z"/><path fill="#FFC52E" d="M8 42L2 22l10-2 16 16zM40 44l-18 24h12l30-26zM48 33L38 14h9l20 16z"/><g fill="#BDE6FA"><circle cx="66" cy="38" r="3"/><circle cx="56" cy="40" r="3"/><circle cx="46" cy="42" r="3"/></g>`,
    e: `<path fill="#8E9BB0" d="M8 44c0-18 14-26 30-26 10 0 16 3 21 6 8-9 26-7 30 7 3 11 2 20 4 27 1 5-6 6-8 1-3-7-2-12-6-15-5 5-12 6-18 4v24H49V58c-6 2-14 2-20 0v14H16V56C10 54 8 50 8 44z"/><path fill="#73819A" d="M60 24c-9 4-11 24 0 28 9 1 13-22 0-28z"/><circle cx="77" cy="33" r="2.600" fill="#221A3D"/><path fill="#fff" d="M76 46c4 3 9 3 11 0-1 7-8 8-11 4z"/><path d="M9 40q-6 6-4 14" stroke="#73819A" stroke-width="3" fill="none" stroke-linecap="round"/><path fill="#F6BBD3" d="M61 30c-5 4-5 15 0 18 5-1 6-15 0-18z"/>`,
    i: `<path fill="#FFF6E6" d="M44 40l24-10 24 10v34H44zM18 28h26v46H18z"/><path fill="#EE7A2B" d="M40 42l28-15 28 15-3 5-25-12-25 12zM14 30l17-20 17 20z"/><path d="M31 2v10M27 5.500h8" stroke="#1E3F9E" stroke-width="2.600" stroke-linecap="round"/><path fill="#1E3F9E" d="M25 74V60a6 6 0 0112 0v14zM52 66V54a4.500 4.500 0 019 0v12zM75 66V54a4.500 4.500 0 019 0v12z"/><circle cx="31" cy="41" r="6" fill="#45B0E6"/>`,
    o: `<g fill="#8A5530"><circle cx="24" cy="18" r="11"/><circle cx="76" cy="18" r="11"/><ellipse cx="50" cy="42" rx="35" ry="32"/></g><g fill="#D9A066"><circle cx="24" cy="18" r="5"/><circle cx="76" cy="18" r="5"/><ellipse cx="50" cy="54" rx="18" ry="14"/></g><ellipse cx="50" cy="47" rx="6.500" ry="4.500" fill="#2B1A14"/><path d="M50 51v6m-7 1q7 6 14 0" stroke="#2B1A14" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="35" cy="36" r="4" fill="#2B1A14"/><circle cx="65" cy="36" r="4" fill="#2B1A14"/>`,
    u: `${uva('#7FBF3A', 50, 24)}${uva('#D92F3A', 10, 26)}${uva('#4B2E83', 32, 36)}<path d="M50 28q-2-14 6-22" stroke="#6B4423" stroke-width="4" fill="none" stroke-linecap="round"/><path fill="#2E9E4B" d="M52 20C36 24 28 16 26 8c12-3 24 0 26 12zM56 18C62 6 74 4 82 8c-2 10-14 16-26 10z"/>`
  };
  /* La metáfora que canta cada estrofa: gusano, puente, palito, aro y cuerda */
  const metaforas = {
    a: `<path d="M22 34C22 14 66 10 66 38v52" stroke="#EE8A9A" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M66 58C40 48 18 58 20 76s34 18 46 0" stroke="#6BBF3A" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="22" cy="34" r="9" fill="#EE8A9A"/><circle cx="19" cy="32" r="2" fill="#221A3D"/><circle cx="26" cy="32" r="2" fill="#221A3D"/>`,
    e: `<path fill="#BDE6FA" d="M4 60h82v36H4z"/><path d="M6 66C10 14 80 14 84 66" stroke="#D9572B" stroke-width="8" fill="none"/><path d="M24 36v30M45 27v39M66 36v30" stroke="#D9572B" stroke-width="3.500"/><path fill="#5D6B82" d="M0 62h90v10H0z"/><path d="M6 67h78" stroke="#FFC52E" stroke-width="2" stroke-dasharray="9 6"/><path d="M12 84q8-6 16 0t16 0 16 0 16 0" stroke="#45B0E6" stroke-width="3" fill="none"/>`,
    i: `<rect x="37" y="34" width="16" height="66" rx="7" fill="#E3BE86"/><path d="M42 44v44M48 50v30" stroke="#C99B5C" stroke-width="2" stroke-linecap="round"/><circle cx="45" cy="17" r="11" fill="#4A2417"/><circle cx="41" cy="13" r="3" fill="#8A5530"/>`,
    o: `<circle cx="45" cy="54" r="34" fill="none" stroke="#1E3F9E" stroke-width="11"/><circle cx="45" cy="54" r="34" fill="none" stroke="#45B0E6" stroke-width="11" stroke-dasharray="18 17.600"/>`,
    u: `<path d="M20 14v40c0 46 50 46 50 0V14" stroke="#C48A3F" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M20 18v36c0 46 50 46 50 0V18" stroke="#F0CE8E" stroke-width="4" fill="none" stroke-dasharray="5 7"/><path d="M20 4v16M70 4v16" stroke="#CF2F86" stroke-width="13" stroke-linecap="round"/>`
  };
  const svg = (vb, d, c = '') => `<svg class="${c}" viewBox="${vb}" aria-hidden="true" focusable="false">${d}</svg>`;
  const linea = d => svg('0 0 24 24', `<g fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${d}</g>`, 'ico');

  window.Arte = {
    nina,
    tema: (v, c = '') => svg('0 0 100 80', temas[v], 'tema ' + c),
    metafora: v => svg('0 0 90 104', metaforas[v], 'metafora'),
    nota: c => svg('0 0 40 48', `<path fill="${c}" d="M14 6l22-5v30a8 7 0 11-6-7V12l-10 2.500V38a8 7 0 11-6-7z"/>`, 'nota'),
    ico: {
      play: svg('0 0 24 24', '<path fill="currentColor" d="M7 4.500c0-1.200 1.300-2 2.400-1.300l11 7.500c.9.600.9 2 0 2.600l-11 7.500C8.300 21.500 7 20.700 7 19.500z"/>', 'ico'),
      pausa: svg('0 0 24 24', '<path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/>', 'ico'),
      baja: linea('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
      sube: linea('<path d="M12 17V5M7 10l5-5 5 5M5 20h14"/>'),
      canta: linea('<path d="M9 18V6l11-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>'),
      encaja: linea('<path d="M4 8h4a2.500 2.500 0 115 0h4v4a2.500 2.500 0 110 5v4H4z"/>'),
      repasa: linea('<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13.500 6.500l4 4"/>'),
      oido: linea('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>'),
      ok: linea('<path d="M5 13l4.500 4.500L19 7"/>'), x: linea('<path d="M6 6l12 12M18 6L6 18"/>'),
      camara: linea('<path d="M3 7h11v10H3zM14 11l7-4v10l-7-4"/>')
    }
  };
  document.querySelectorAll('[data-tema]').forEach(e => { e.innerHTML = Arte.tema(e.dataset.tema); });
  document.querySelectorAll('[data-ico]').forEach(e => { e.insertAdjacentHTML('afterbegin', Arte.ico[e.dataset.ico]); });
})();
