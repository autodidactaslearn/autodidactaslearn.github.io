/* Página del concurso: descargas, módulos, inscripción, envío de videos, diplomas y mural. */
(function () {
  const $ = s => document.querySelector(s), I = Arte.ico;
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const pesa = b => b > 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} KB`;
  $('.podio-nina').innerHTML = Arte.nina(); $('.podio-nina svg').classList.add('canta');

  /* Descargas */
  const CAN = [['la-risa-de-la-i', 'La risa de la i', 'Nivel 1', 213668, 568885], ['la-risa-de-las-vocales', 'La risa de las vocales', 'Nivel 2', 1019564, 2718031], ['las-consonantes-amigas', 'Las consonantes amigas', 'Nivel 3', 640700, 1707824], ['las-vocales-parlanchinas', 'Las vocales parlanchinas', 'Nivel 4', 699884, 1865394]];
  const son = new Audio(); son.preload = 'none';
  $('#canciones').innerHTML = CAN.map(([f, t, n, a, b]) => `<li><button class="oye" data-f="${f}" aria-label="Escuchar ${t}">${I.play}</button><div><strong>${t}</strong><span>${n}</span></div><div class="bajas"><a class="baja" download href="assets/audio/${f}-ligera.mp3" aria-label="Descargar ${t}, versión ligera">${I.baja}<span>Descargar<small>Ligera, ${pesa(a)}</small></span></a><a class="baja" download href="assets/audio/${f}.mp3" aria-label="Descargar ${t}, versión original">${I.baja}<span>Descargar<small>Original, ${pesa(b)}</small></span></a></div></li>`).join('');
  $('#canciones').onclick = e => { const b = e.target.closest('.oye'); if (!b) return; const u = `assets/audio/${b.dataset.f}-ligera.mp3`; if (!son.src.endsWith(u)) son.src = u, son.play(); else son.paused ? son.play() : son.pause(); };
  son.onplay = son.onpause = () => { document.querySelectorAll('.oye').forEach(b => { b.innerHTML = !son.paused && son.src.includes(`/${b.dataset.f}-ligera`) ? I.pausa : I.play; }); Guia.canta(!son.paused); };
  const PDF = [['cancionero-la-fiesta-de-la-iglesia-i', 'Cancionero de la i', 'Nivel 1, 2 páginas', 238471], ['cuadernillo-de-vocales', 'Cuadernillo de vocales', 'Niveles 1, 2 y 4', 1217909], ['cuadernillo-de-consonantes', 'Cuadernillo de consonantes', 'Nivel 3', 1272911], ['hojas-para-repasar', 'Hojas para repasar', 'Pronto disponibles', 0]];
  $('#cuadernillos').innerHTML = PDF.map(([f, t, n, a]) => `<li><div><strong>${t}</strong><span>${n}</span></div><div class="bajas"><a class="baja" download href="assets/pdf/${f}.pdf">${I.baja}<span>Descargar<small>${a ? 'PDF, ' + pesa(a) : 'Aviso: pronto'}</small></span></a></div></li>`).join('');

  /* Los 12 módulos */
  const NIV = ['Iniciación', 'Básico', 'Intermedio', 'Avanzado'];
  const CAT = {
    A: { n: 'Festival musical', l: 'Cantar para estar feliz', i: 'canta', v: 'Graba al niño o a la niña cantando.', m: ['Canta la fiesta de la «i»', 'Canta la fiesta de las vocales', 'Canta las consonantes amigas', 'Canta las vocales parlanchinas'] },
    B: { n: 'Manos mágicas', l: 'Jugar para divertirse', i: 'encaja', v: 'Graba sus manos mientras encaja las piezas.', m: ['Encaja la «i»', 'Encaja las vocales', 'Encaja las consonantes amigas', 'Juega con las sílabas y palabras'] },
    C: { n: 'Pluma de oro', l: 'Repasar para crear', i: 'repasa', v: 'Graba la hoja mientras repasa y crea.', m: ['Repasa la «i» y crea', 'Repasa las vocales y crea', 'Repasa las consonantes y crea', 'Repasa sílabas y palabras y crea'] }
  };
  let mod = '1A';
  const nombreMod = k => `${CAT[k[1]].n}, nivel ${k[0]}`;
  // Las filas se dibujan una vez; la ficha aparece debajo de la categoría elegida.
  const matriz = () => {
    if (!$('#matriz').children.length)
    $('#matriz').innerHTML = Object.entries(CAT).map(([c, d]) => `<div class="cat cat-${c}"><h3>${I[d.i]}<span>${d.n}<small>${d.l}</small></span></h3><div class="niveles">${NIV.map((n, i) => `<button data-m="${i + 1}${c}" aria-pressed="false"><b>${i + 1}</b>${n}</button>`).join('')}</div></div><div class="lugar cat-${c}" data-c="${c}" aria-live="polite"></div>`).join('');
    document.querySelectorAll('#matriz [data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mod));
    const n = +mod[0], c = mod[1], s = CAN[n - 1], pdf = PDF[n === 1 ? 0 : n === 3 ? 2 : 1];
    document.querySelectorAll('#matriz .lugar').forEach(l => { if (l.dataset.c !== c) l.innerHTML = ''; });
    $(`#matriz .lugar[data-c="${c}"]`).innerHTML = `<div class="modulo-ficha"><div><p>Módulo ${mod}. ${NIV[n - 1]}</p><h3>${CAT[c].m[n - 1]}</h3><p>${CAT[c].v} Entre 1 y 3 minutos.</p></div><div class="acciones"><a class="boton claro chico" download href="assets/audio/${s[0]}-ligera.mp3">${I.baja}Canción, ${pesa(s[3])}</a><a class="boton claro chico" download href="assets/pdf/${pdf[0]}.pdf">${I.baja}Cuadernillo, ${pesa(pdf[3])}</a><a class="boton chico" href="#participar">${I.sube}Subir mi video</a></div></div>`;
  };
  $('#matriz').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; mod = b.dataset.m; Sonido.nota(+mod[0] * 2); const y = b.getBoundingClientRect().top; matriz(); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); const s = $('#modulo'); if (s) s.value = mod; };
  matriz();

  /* Avatares */
  const AVA = { o: ['Oso', '#F7C98B'], e: ['Elefante', '#CDE7F6'], u: ['Uvas', '#DCCBF5'], a: ['Avión', '#FFE08A'], i: ['Iglesia', '#BFE8D9'] };
  const cara = p => p.foto && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.foto) ? `<img src="${p.foto}" alt="">` : `<span class="ava" style="background:${(AVA[p.avatar] || AVA.o)[1]}">${Arte.tema(AVA[p.avatar] ? p.avatar : 'o')}</span>`;
  const achica = async (f, lado = 240) => {
    const u = URL.createObjectURL(f), im = new Image();
    try { im.src = u; await im.decode(); } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
    const m = Math.min(im.naturalWidth, im.naturalHeight), c = document.createElement('canvas'); c.width = c.height = lado;
    c.getContext('2d').drawImage(im, (im.naturalWidth - m) / 2, (im.naturalHeight - m) / 2, m, m, 0, 0, lado, lado); return c.toDataURL('image/jpeg', .72);
  };

  /* Inscripción y envío */
  const panel = $('#panel'); let perfil = null, logros = [], blob = null, urlPrevia = '', flujo = null, fallo = '';
  $('#avisoPrueba').hidden = Envios.activo;

  function formulario() {
    let foto = '';
    panel.innerHTML = `<form class="ficha" novalidate>
      <fieldset><legend>¿Quién participa?</legend><div class="campos">
        <label>Nombre<input name="nombre" autocomplete="off" maxlength="40" required></label><label>Apellido<input name="apellido" autocomplete="off" maxlength="40" required></label>
        <label>Edad<select name="edad" required><option value="">Elige</option>${['Menos de 1 año', '1 año', '2 años', '3 años', '4 años', '5 años', '6 años', '7 años'].map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select></label></div></fieldset>
      <fieldset><legend>Elige tu imagen para el mural</legend><div class="avatares">${Object.entries(AVA).map(([k, [n]], i) => `<label title="${n}"><input type="radio" name="avatar" value="${k}" ${i ? '' : 'checked'}><span class="ava" style="background:${AVA[k][1]}">${Arte.tema(k)}</span><span class="vh">${n}</span></label>`).join('')}
        <label class="sube-foto"><input type="file" accept="image/*" name="foto"><span class="ava" id="verFoto">${I.camara}</span>Poner foto</label></div></fieldset>
      <fieldset><legend>Autorización de mamá y papá</legend>
        <p>Lean los <a href="terminos.html" target="_blank">términos y la autorización</a>. Explican qué se publica y cómo pedir que se retire.</p>
        <div class="campos"><label>Nombre completo de la madre, el padre o tutor<input name="tutor1" maxlength="80" required></label><label id="cajaT2">Nombre completo del otro padre, madre o tutor<input name="tutor2" maxlength="80"></label></div>
        <label class="marca-si"><input type="checkbox" name="unico"><span>Soy la única persona responsable legal del niño o la niña.</span></label>
        <label class="marca-si"><input type="checkbox" name="acepta" required><span><b id="quienAcepta">Ambos aceptamos</b> los términos y autorizamos el uso y la difusión de los videos, la imagen y la voz de nuestra hija o hijo en las olimpiadas.</span></label></fieldset>
      <p class="error" role="alert"></p><button class="boton">Crear mi ficha</button></form>
      ${Envios.activo ? `<details class="entrar"><summary>Ya tengo una ficha en otro celular</summary><form><div class="campos"><label>Nombre<input name="nombre" required></label><label>Apellido<input name="apellido" required></label><label>Clave secreta<input name="codigo" placeholder="oso-1234" autocapitalize="none" required></label></div><p class="error" role="alert"></p><button class="boton chico">Entrar</button></form></details>` : ''}`;
    const f = panel.querySelector('.ficha'), err = f.querySelector('.error');
    f.unico.onchange = () => { $('#cajaT2').hidden = f.unico.checked; $('#quienAcepta').textContent = f.unico.checked ? 'Acepto' : 'Ambos aceptamos'; };
    f.foto.onchange = async () => { if (!f.foto.files[0]) return; try { foto = await achica(f.foto.files[0]); $('#verFoto').innerHTML = `<img src="${foto}" alt="Tu foto">`; } catch { err.textContent = 'No pudimos abrir esa foto. Prueba con otra o elige un dibujo.'; } };
    f.onsubmit = async e => {
      e.preventDefault(); const v = k => f[k].value.trim().replace(/\s+/g, ' '), letras = /^[\p{L}][\p{L}\s'’.-]*$/u;
      const falla = (c, t) => { err.textContent = t; f[c].setAttribute('aria-invalid', 'true'); f[c].focus(); };
      f.querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid')); err.textContent = '';
      if (!letras.test(v('nombre'))) return falla('nombre', 'Escribe el nombre del niño o la niña.');
      if (!letras.test(v('apellido'))) return falla('apellido', 'Escribe el apellido.');
      if (f.edad.value === '') return falla('edad', 'Elige la edad.');
      if (v('tutor1').length < 5) return falla('tutor1', 'Escribe el nombre completo de la madre, el padre o tutor.');
      if (!f.unico.checked && v('tutor2').length < 5) return falla('tutor2', 'Falta el nombre del otro padre, madre o tutor. Si eres la única persona responsable, marca la casilla.');
      if (!f.acepta.checked) return falla('acepta', 'Para participar hace falta aceptar los términos.');
      const p = { clave: azar(), nombre: v('nombre'), apellido: v('apellido'), edad: +f.edad.value, avatar: f.avatar.value, foto, tutor1: v('tutor1'), tutor2: f.unico.checked ? '' : v('tutor2'), unico: f.unico.checked, acepta: true, terminos: '2027-1', fecha: new Date().toISOString() };
      try { await Envios.guardar('perfil', p); } catch { err.textContent = 'No pudimos guardar en este dispositivo. Libera un poco de espacio e intenta otra vez.'; return; }
      navigator.storage?.persist?.(); perfil = p; ficha(); panel.scrollIntoView({ block: 'start' }); confeti(); Sonido.escala(); Guia.di(`¡Hola, ${p.nombre}! Ahora sube tu video.`); Envios.procesa();
    };
    const en = panel.querySelector('.entrar form'); if (en) en.onsubmit = async e => {
      e.preventDefault(); const er = en.querySelector('.error'); er.textContent = 'Buscando…';
      try { const r = await Envios.pide('entrar', { nombre: en.nombre.value, apellido: en.apellido.value, codigo: en.codigo.value }); perfil = { ...r.perfil, codigo: en.codigo.value.trim().toLowerCase() }; logros = r.logros; await Envios.guardar('perfil', perfil); ficha(); }
      catch (x) { er.textContent = x instanceof Envios.Rechazo ? x.message : 'No hay conexión. Intenta otra vez.'; }
    };
  }
  const azar = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');

  function ficha() {
    panel.innerHTML = `<div class="credencial"><div class="cara">${cara(perfil)}</div><div><h3>${esc(perfil.nombre)} ${esc(perfil.apellido)}</h3><p class="clave"></p></div><button class="enlace" data-salir>Usar otra ficha</button></div>
      <div class="subida"><div><label class="campo-mod">¿Qué módulo lograste?<select id="modulo">${Object.entries(CAT).map(([c, d]) => `<optgroup label="${d.n}">${d.m.map((t, i) => `<option value="${i + 1}${c}">${i + 1}${c}. ${t}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <div class="opciones"><button class="boton" data-graba>${I.camara}Grabar aquí</button><label class="boton claro">${I.sube}Elegir un video<input type="file" accept="video/*" class="vh" id="archivo"></label></div>
        <p class="ayuda">Si grabas aquí, el video pesa mucho menos y se envía más rápido.</p><p class="error" role="alert"></p></div>
        <div class="previa" id="previa"><p>Aquí verás tu video antes de enviarlo.</p></div></div>
      <div class="mis-envios" id="misEnvios"></div>`;
    $('#modulo').value = mod; $('#modulo').onchange = e => { mod = e.target.value; matriz(); };
    const err = panel.querySelector('.subida .error');
    $('#archivo').onchange = e => { const f = e.target.files[0]; if (!f) return; err.textContent = ''; if (!f.type.startsWith('video/')) { err.textContent = 'Ese archivo no es un video.'; return; } if (f.size > 300 * 1048576) { err.textContent = `Ese video pesa ${pesa(f.size)} y el máximo es 300 MB. Prueba con «Grabar aquí».`; return; } parar(); muestra(f); };
    panel.querySelector('[data-graba]').onclick = () => graba(err);
    panel.querySelector('[data-salir]').onclick = async () => {
      const faltan = (await Envios.lista()).filter(x => x.estado !== 'enviado').length;
      if (!confirm(faltan ? 'Hay videos sin enviar en este dispositivo y se borrarán. ¿Continuar?' : perfil.codigo ? `Guarda tu clave antes de salir: ${perfil.codigo}. ¿Continuar?` : 'La ficha se borrará de este dispositivo. ¿Continuar?')) return;
      parar(); for (const x of await Envios.lista()) await Envios.quita(x.local); await Envios.borrar('perfil'); perfil = null; logros = []; blob = null; formulario(); muro();
    };
    envios(); muro();
  }
  function parar() { if (flujo) { flujo.getTracks().forEach(t => t.stop()); flujo = null; } }
  function muestra(b) {
    blob = b; if (urlPrevia) URL.revokeObjectURL(urlPrevia); urlPrevia = URL.createObjectURL(b);
    $('#previa').innerHTML = `<video src="${urlPrevia}" controls playsinline></video><div class="acciones"><button class="boton" data-envia>Enviar, ${pesa(b.size)}</button><button class="boton claro" data-descarta>Descartar</button></div>`;
    $('#previa [data-descarta]').onclick = () => { blob = null; $('#previa').innerHTML = '<p>Aquí verás tu video antes de enviarlo.</p>'; $('#archivo').value = ''; };
    $('#previa [data-envia]').onclick = async e => {
      e.target.disabled = true;
      try { await Envios.pon({ local: azar(), modulo: $('#modulo').value, blob, tamano: blob.size, recibido: 0, estado: 'guardado', fecha: Date.now() }); }
      catch { e.target.disabled = false; panel.querySelector('.subida .error').textContent = 'No hay espacio en el celular para guardar el video. Libera espacio e intenta otra vez.'; return; }
      blob = null; $('#archivo').value = ''; $('#previa').innerHTML = `<p><strong>¡Muy bien hecho!</strong><br>${Envios.activo ? 'Tu video está guardado y se está enviando.' : 'Quedó guardado solo en este dispositivo.'}</p>`;
      confeti(); Sonido.escala(); await envios(); Envios.procesa();
    };
  }
  async function graba(err) {
    err.textContent = ''; parar();
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { err.textContent = 'Este navegador no puede grabar. Graba con la cámara y usa «Elegir un video».'; return; }
    try { flujo = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 }, facingMode: 'environment' }, audio: true }); }
    catch { err.textContent = 'No pudimos usar la cámara. Dale permiso al navegador o elige un video ya grabado.'; return; }
    const pv = $('#previa'), mio = flujo; pv.innerHTML = '<video autoplay muted playsinline></video><div class="acciones"><button class="boton rojo" data-rec>Empezar a grabar</button><span class="reloj" hidden>0:00</span></div>';
    const vd = pv.querySelector('video'), bt = pv.querySelector('[data-rec]'), rl = pv.querySelector('.reloj'); vd.srcObject = flujo; let rec, t0, iv;
    bt.onclick = () => {
      if (rec && rec.state === 'recording') { rec.stop(); return; }
      const tipo = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm;codecs=vp8,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)), tr = [];
      rec = new MediaRecorder(mio, { mimeType: tipo, videoBitsPerSecond: 550000, audioBitsPerSecond: 64000 });
      rec.ondataavailable = e => { if (e.data.size) tr.push(e.data); };
      rec.onstop = () => { clearInterval(iv); mio.getTracks().forEach(t => t.stop()); if (flujo === mio) { flujo = null; muestra(new Blob(tr, { type: (rec.mimeType || 'video/webm').split(';')[0] })); } };
      rec.start(1000); t0 = Date.now(); rl.hidden = false; bt.textContent = 'Terminar';
      iv = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); rl.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} de 3:00`; if (s >= 180 && rec.state === 'recording') rec.stop(); }, 300);
    };
  }

  const MED = { oro: 'Oro', plata: 'Plata', bronce: 'Bronce' };
  async function envios() {
    const caja = $('#misEnvios'); if (!caja) return; const li = await Envios.lista();
    if (!perfil) return;
    panel.querySelector('.clave').innerHTML = perfil.codigo ? `Tu clave secreta: <b>${esc(perfil.codigo)}</b>. Anótala para entrar desde otro celular.` : Envios.activo ? 'Tu clave aparecerá aquí cuando haya internet.' : 'Ficha de prueba, guardada en este dispositivo.';
    const idos = new Set(logros.map(l => l.envio));
    const local = li.filter(e => !idos.has(e.envio)).map(e => {
      const pc = e.estado === 'enviado' ? 100 : Math.round(100 * (e.recibido || 0) / e.tamano);
      const t = e.estado === 'enviado' ? 'Recibido, en calificación' : e.estado === 'rechazado' ? esc(e.error) : !Envios.activo ? 'Guardado solo en este dispositivo' : e.estado === 'enviando' && navigator.onLine ? `Enviando, ${pc} %` : 'Guardado. Se enviará cuando haya internet';
      return `<li><b>${e.modulo}</b><div><strong>${nombreMod(e.modulo)}</strong><span>${t}</span>${Envios.activo && e.estado !== 'rechazado' ? `<div class="barrita"><i style="width:${pc}%"></i></div>` : ''}</div>${e.estado !== 'enviado' ? `<button class="enlace" data-quita="${e.local}">Quitar</button>` : ''}</li>`;
    });
    const srv = logros.map((l, i) => `<li><b>${esc(l.modulo)}</b><div><strong>${CAT[l.modulo?.[1]] ? nombreMod(l.modulo) : ''}</strong><span>${MED[l.medalla] ? `¡Medalla de ${MED[l.medalla].toLowerCase()}!` : 'En calificación'}</span></div>${MED[l.medalla] ? `<button class="boton chico" data-dip="${i}">${I.baja}Mi diploma</button>` : ''}</li>`);
    caja.innerHTML = (srv.length + local.length ? `<h3>Mis logros</h3><ul>${srv.join('')}${local.join('')}</ul>` : '') + (fallo ? `<p class="error">${esc(fallo)}</p>` : '');
  }
  panel.addEventListener('click', async e => {
    const q = e.target.closest('[data-quita]'), d = e.target.closest('[data-dip]');
    if (q && confirm('¿Quitar este video? No se enviará.')) { await Envios.quita(q.dataset.quita); envios(); }
    if (d) { const l = logros[+d.dataset.dip], c = document.createElement('canvas'); c.width = 1600; c.height = 1130; await diploma(c, `${perfil.nombre} ${perfil.apellido}`, l.modulo, l.medalla); c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `diploma-${l.modulo}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); }
  });
  let tEnv = 0; Envios.escucha(async (e, m) => { fallo = m || ''; const p = await Envios.leer('perfil'); if (p && perfil && p.clave === perfil.clave) perfil = p; clearTimeout(tEnv); tEnv = setTimeout(envios, 60); });

  /* Diploma */
  async function diploma(c, nombre, m, med) {
    await Promise.all([document.fonts.load('700 90px Fredoka'), document.fonts.load('700 40px Nunito')]).catch(() => { });
    const k = c.getContext('2d'), W = 1600, H = 1130, T = '#221A3D', col = { oro: ['#F2B705', '#C98A00'], plata: ['#C9D2DE', '#8E9BB0'], bronce: ['#D98A4E', '#A15A24'] }[med];
    k.fillStyle = '#FFFCF3'; k.fillRect(0, 0, W, H);
    ['#D92F3A', '#F7A23B', '#FFC52E', '#2E9E4B', '#45B0E6', '#5A3DA8', '#CF2F86'].forEach((x, i) => { k.fillStyle = x; k.fillRect(i * W / 7, 0, W / 7 + 1, 34); k.fillRect((6 - i) * W / 7, H - 34, W / 7 + 1, 34); });
    const t = (s, y, f, cl = T, max = 1380) => { k.font = f; k.fillStyle = cl; k.fillText(s, W / 2, y, max); }; k.textAlign = 'center';
    t('Mis Olimpiadas Internacionales de Conciencia Fonológica y Sentido Numérico', 130, '600 38px Fredoka', '#4F4868');
    t('Diploma de logro', 235, '700 92px Fredoka'); t('para', 305, '700 36px Nunito', '#4F4868'); t(nombre, 415, '700 104px Fredoka', '#A81F2B');
    t(`${nombreMod(m)}: ${NIV[m[0] - 1]}`, 505, '600 50px Fredoka'); t(CAT[m[1]].m[m[0] - 1], 565, '700 38px Nunito', '#4F4868');
    k.save(); k.translate(W / 2, 760); k.fillStyle = '#1E3F9E'; k.beginPath(); k.moveTo(-70, 60); k.lineTo(-110, 235); k.lineTo(-48, 200); k.lineTo(0, 235); k.lineTo(48, 200); k.lineTo(110, 235); k.lineTo(70, 60); k.fill();
    k.fillStyle = col[1]; k.beginPath(); for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, r = i % 2 ? 128 : 142; k.lineTo(Math.cos(a) * r, Math.sin(a) * r); } k.fill(); k.fillStyle = col[0]; k.beginPath(); k.arc(0, 0, 112, 0, 7); k.fill();
    k.font = '700 52px Fredoka'; k.fillStyle = T; k.fillText(MED[med], 0, 18); k.restore();
    t('Ser mejor, y no ser el mejor', 1052, '600 36px Fredoka', '#4F4868');
  }
  diploma($('#diploma'), 'Tu nombre aquí', '2A', 'oro');

  /* Mural */
  const aura = (n, dentro) => `<div class="aura a${n}"><div>${dentro}</div></div>`;
  $('#auras').innerHTML = NIV.map((n, i) => `<figure>${aura(i + 1, cara({ avatar: 'oeua'[i] }))}<figcaption><b>Nivel ${i + 1}</b>${n}</figcaption></figure>`).join('');
  let gente = [], filtro = 0, pag = 0, hayMas = false, estadoMural = '';
  const ejemplo = new URLSearchParams(location.search).has('ejemplo');
  const inicial = p => `${p.nombre} ${(p.apellido || '')[0] || ''}.`;
  function muro() {
    const v = gente.filter(g => !filtro || g.nivel === filtro), mio = perfil && !filtro ? `<figure class="yo">${aura(0, cara(perfil))}<figcaption><b>${esc(inicial(perfil))}</b>Solo tú lo ves aquí</figcaption></figure>` : '';
    $('#muro').innerHTML = mio + v.map(g => `<figure>${aura([1, 2, 3, 4].includes(g.nivel) ? g.nivel : 1, cara(g))}<figcaption><b>${esc(g.nombre)}</b>${ejemplo ? 'Ejemplo, ' : ''}Nivel ${esc(g.nivel)}${MED[g.medalla] ? `<span class="medallon mini ${g.medalla}">${MED[g.medalla]}</span>` : ''}</figcaption></figure>`).join('') +
      (!v.length ? `<div class="vacio"><p>${estadoMural || (gente.length ? 'Todavía no hay nadie en este nivel.' : 'El mural está esperando a su primer súper lector.')}</p><a class="boton" href="#participar">Quiero estar aquí</a></div>` : '');
    $('#filtros').hidden = !gente.length; $('#masMural').hidden = !hayMas;
    $('#filtros').innerHTML = ['Todos', 1, 2, 3, 4].map((n, i) => `<button data-n="${i}" aria-pressed="${filtro === i}">${i ? 'Nivel ' + n : n}</button>`).join('');
  }
  $('#filtros').onclick = e => { const b = e.target.closest('[data-n]'); if (b) { filtro = +b.dataset.n; muro(); } };
  async function traeMural() {
    if (ejemplo) { gente = ['Nombre A.', 'Nombre B.', 'Nombre C.', 'Nombre D.', 'Nombre E.', 'Nombre F.', 'Nombre G.', 'Nombre H.'].map((n, i) => ({ nombre: n, avatar: 'oeuai'[i % 5], nivel: i % 4 + 1, medalla: ['oro', 'plata', 'bronce'][i % 3] })); return muro(); }
    if (!Envios.activo) return;
    try { const r = await (await fetch(`${Envios.URL_}?accion=mural&pagina=${pag}`)).json(); if (!r.ok) throw 0; gente = gente.concat(r.ninos); hayMas = r.hayMas; estadoMural = ''; } catch { estadoMural = 'No pudimos cargar el mural. Revisa tu internet y vuelve a abrir la página.'; } muro();
  }
  $('#masMural').onclick = () => { pag++; traeMural(); };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); traeMural(); } }, { rootMargin: '500px' }).observe($('#mural'));

  (async () => {
    try { perfil = await Envios.leer('perfil'); } catch { /* navegación privada: seguimos sin ficha */ }
    perfil ? ficha() : formulario(); muro();
    if (perfil && Envios.activo) { Envios.procesa(); if (perfil.id) try { logros = (await Envios.pide('perfil', { id: perfil.id, codigo: perfil.codigo })).logros; envios(); } catch { } }
  })();
})();
