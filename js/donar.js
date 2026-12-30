/* Donación y patrocinio: anota la intención de ayudar. No cobra ni pide datos bancarios. */
(function () {
  const C = window.AUTODIDACTAS || {}, f = document.querySelector('#formulario'), err = f.querySelector('.error'), bt = f.querySelector('.boton'), inst = document.querySelector('#campoInst');
  document.querySelector('.nina-don').innerHTML = Arte.nina(); document.querySelector('.nina-don svg').classList.add('saluda');
  // La misma clave en cada reintento, para que un corte de internet no la anote dos veces
  const clave = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join('');
  const tipo = () => { inst.hidden = f.tipo.value !== 'patrocinio'; }; f.addEventListener('change', tipo); tipo();
  // Acepta 1500, 1,500, 1.500, 50,5 y 50.50
  const monto = t => { let s = t.replace(/[^\d.,]/g, ''); const u = Math.max(s.lastIndexOf(','), s.lastIndexOf('.')), dec = u >= 0 && s.length - u - 1 < 3 ? s.slice(u + 1) : ''; const ent = (dec || (u >= 0 && u === s.length - 1) ? s.slice(0, u) : s).replace(/[.,]/g, ''); return Number(ent + (dec ? '.' + dec : '')); };
  const mal = (c, t) => { err.textContent = t; f[c].setAttribute('aria-invalid', 'true'); f[c].focus(); };
  f.addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); err.textContent = ''; });
  const plata = d => `${d.moneda === 'USD' ? 'US$' : 'S/'} ${d.monto.toLocaleString('es-PE', { minimumFractionDigits: d.monto % 1 ? 2 : 0 })}`;
  const porCorreo = d => `mailto:${C.CORREO}?subject=${encodeURIComponent(d.tipo === 'patrocinio' ? 'Patrocinio' : 'Donación')}&body=${encodeURIComponent(`Hola, quiero ayudar.\n\nNombre: ${d.nombre}${d.institucion ? `\nInstitución: ${d.institucion}` : ''}\nCorreo: ${d.correo}\nMonto: ${plata(d)}${d.mensaje ? `\n\n${d.mensaje}` : ''}`)}`;
  f.addEventListener('submit', async e => {
    e.preventDefault(); const v = n => f[n].value.trim();
    const d = { accion: 'donar', clave, tipo: f.tipo.value, nombre: v('nombre'), institucion: f.tipo.value === 'patrocinio' ? v('institucion') : '', correo: v('correo'), monto: monto(v('monto')), moneda: f.moneda.value, mensaje: v('mensaje') };
    if (!d.nombre) return mal('nombre', 'Escribe tu nombre.');
    if (d.tipo === 'patrocinio' && !d.institucion) return mal('institucion', 'Escribe el nombre de la empresa o institución.');
    if (!/^[A-Za-z0-9][\w.%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(d.correo)) return mal('correo', 'Revisa tu correo: ahí te enviaremos la información.');
    if (!(d.monto >= 1 && d.monto <= 1e6)) return mal('monto', 'Escribe el monto en números. Por ejemplo: 100');
    err.textContent = ''; bt.disabled = true; bt.textContent = 'Enviando…';
    try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 45000); let r;
      try { r = await (await fetch(C.ENVIO_URL, { method: 'POST', body: JSON.stringify(d), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: c.signal })).json(); } finally { clearTimeout(t); }
      if (r.ok) {
        f.innerHTML = `<div class="listo" tabindex="-1">${Arte.nina()}<h2>¡Gracias por ayudar!</h2><p>Anotamos tu ${d.tipo === 'patrocinio' ? 'patrocinio' : 'donación'} de <b>${plata(d)}</b>.</p><p>Te enviaremos un mensaje a <b class="a"></b> con la información para el depósito. Si no lo ves, revisa la carpeta de correo no deseado.</p></div>`;
        f.querySelector('.a').textContent = d.correo; f.querySelector('svg').classList.add('canta'); f.firstChild.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center' }); confeti(); return;
      }
      err.textContent = r.error === 'Acción desconocida' ? 'El formulario todavía no está conectado. ' : r.error + ' ';
    } catch (x) { err.textContent = 'No pudimos enviarlo. Revisa tu internet y toca el botón otra vez. '; }
    bt.disabled = false; bt.textContent = 'Quiero ayudar';
    const a = document.createElement('a'); a.href = porCorreo(d); a.textContent = 'También puedes escribirnos por correo.'; err.append(a);
  });
})();
