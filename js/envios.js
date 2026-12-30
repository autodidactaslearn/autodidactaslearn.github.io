/* Guarda en el dispositivo y envía por partes. Si se corta internet, continúa donde se quedó. */
(function () {
  const URL_ = (window.AUTODIDACTAS || {}).ENVIO_URL || '', PARTE = 1024 * 1024;
  const abre = () => new Promise((ok, no) => { const r = indexedDB.open('autodidactas', 1); r.onupgradeneeded = () => { r.result.createObjectStore('datos'); r.result.createObjectStore('envios', { keyPath: 'local' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  let db; const tx = async (t, modo, f) => { db = db || await abre(); return new Promise((ok, no) => { const x = db.transaction(t, modo), q = f(x.objectStore(t)); x.oncomplete = () => ok(q && q.result); x.onerror = x.onabort = () => no(x.error || new Error('No hay espacio en el dispositivo')); }); };
  const leer = k => tx('datos', 'readonly', s => s.get(k)), guardar = (k, v) => tx('datos', 'readwrite', s => s.put(v, k)), borrar = k => tx('datos', 'readwrite', s => s.delete(k));
  const lista = () => tx('envios', 'readonly', s => s.getAll()), pon = e => tx('envios', 'readwrite', s => s.put(e)), quita = id => tx('envios', 'readwrite', s => s.delete(id));

  class Rechazo extends Error { }
  // El servidor pide esperar (límite diario o pausa): el video se conserva y se reintenta más tarde
  class Espera extends Rechazo { }
  // text/plain evita la consulta previa CORS, que Apps Script no responde
  async function pide(accion, datos) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 90000);
    try {
      const r = await fetch(URL_, { method: 'POST', body: JSON.stringify({ accion, ...datos }), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: c.signal });
      const j = await r.json(); if (!j.ok) throw new (j.espera ? Espera : Rechazo)(j.error || 'No se pudo completar'); return j;
    } finally { clearTimeout(t); }
  }
  const b64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(blob); });

  let oye = () => { }, andando = false;
  async function registra(p) { if (p.id || !URL_) return p; const r = await pide('registrar', { ...p, clave: p.clave }); p.id = r.id; p.codigo = r.codigo; await guardar('perfil', p); return p; }
  async function procesa() {
    if (!URL_ || andando || !navigator.onLine) return; andando = true; let bien = true;
    try {
      let p = await leer('perfil'); if (!p) return; p = await registra(p); const yo = { id: p.id, codigo: p.codigo };
      for (const e of (await lista()).filter(x => x.estado !== 'enviado' && x.estado !== 'rechazado')) {
        try {
          if (!e.envio) { e.envio = (await pide('iniciar', { ...yo, clave: e.local, modulo: e.modulo, tipo: e.blob.type, tamano: e.blob.size })).envio; await pon(e); }
          let n = (await pide('estado', { ...yo, envio: e.envio })).recibido;
          while (n < e.blob.size) {
            e.estado = 'enviando'; e.recibido = n; oye(e);
            n = (await pide('parte', { ...yo, envio: e.envio, inicio: n, datos: await b64(e.blob.slice(n, n + PARTE)) })).recibido;
          }
          e.estado = 'enviado'; e.recibido = e.tamano; e.blob = null; await pon(e); oye(e);
        } catch (x) { if (!(x instanceof Rechazo) || x instanceof Espera) throw x; e.estado = 'rechazado'; e.error = x.message; await pon(e); oye(e); }
      }
    } catch (x) { bien = false; oye(null, x instanceof Rechazo ? x.message : ''); setTimeout(procesa, x instanceof Espera ? 600000 : 30000); } finally { andando = false; if (bien) oye(); }
    if (bien && (await lista()).some(x => x.estado !== 'enviado' && x.estado !== 'rechazado')) procesa();
  }
  addEventListener('online', procesa);
  window.Envios = { activo: !!URL_, URL_, leer, guardar, borrar, lista, pon, quita, pide, procesa, Rechazo, escucha(f) { oye = f; } };
})();
