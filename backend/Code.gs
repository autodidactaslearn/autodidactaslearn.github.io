/**
 * Autodidactas: inscripciones y videos del concurso.
 * Guarda los datos en una hoja de cálculo y los videos en una carpeta privada de Drive.
 * Instrucciones: LEEME.md
 */
var MAX_VIDEO = 300 * 1024 * 1024, PARTE = 1024 * 1024, POR_PAGINA = 24, MAX_ENVIOS = 40;
// Límites contra robots, contados en las últimas 24 horas. Al llegar a uno, el celular guarda el video y lo intenta más tarde.
var FICHAS_DIA = 150, VIDEOS_NINO_DIA = 12, DONACIONES_DIA = 60, BYTES_DIA = 2 * 1024 * 1024 * 1024, RESERVA_DRIVE = 1024 * 1024 * 1024;
var H_NINOS = ['id', 'clave', 'codigo', 'nombre', 'apellido', 'edad', 'avatar', 'foto', 'tutor1', 'tutor2', 'unico responsable', 'version terminos', 'fecha', 'mostrar en mural (si/no)'];
var H_LOGROS = ['envio', 'clave', 'id nino', 'nombre', 'modulo', 'video', 'recibido', 'tamano', 'estado', 'medalla (oro/plata/bronce)', 'fecha', 'sesion', 'tipo'];

var H_DONA = ['clave', 'fecha', 'tipo', 'nombre', 'institucion', 'correo', 'monto', 'moneda', 'mensaje', 'estado'];

/** Ejecutar una sola vez. Crea la hoja y la carpeta. */
function configurar() {
  var p = PropertiesService.getScriptProperties();
  if (p.getProperty('HOJA')) { Logger.log('Ya estaba listo: ' + SpreadsheetApp.openById(p.getProperty('HOJA')).getUrl()); return; }
  var ss = SpreadsheetApp.create('Olimpiadas Autodidactas'), a = ss.getSheets()[0].setName('Participantes'), b = ss.insertSheet('Logros');
  a.appendRow(H_NINOS); b.appendRow(H_LOGROS); a.setFrozenRows(1); b.setFrozenRows(1);
  // Todo como texto, para que ningún dato se interprete como fórmula
  a.getRange('A:N').setNumberFormat('@'); b.getRange('A:F').setNumberFormat('@');
  a.hideColumns(2, 2); a.hideColumns(8); b.hideColumns(1, 2); b.hideColumns(12, 2);
  b.getRange('J2:J').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['oro', 'plata', 'bronce']).build());
  a.getRange('N2:N').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['si', 'no']).build());
  p.setProperty('CARPETA', DriveApp.createFolder('Olimpiadas Autodidactas, videos').getId()); p.setProperty('HOJA', ss.getId());
  Logger.log('Listo. Hoja: ' + ss.getUrl());
}

function doGet(e) {
  return responder(function () {
    if ((e.parameter.accion || '') !== 'mural') throw fallo('Acción desconocida');
    return mural(Math.max(0, parseInt(e.parameter.pagina, 10) || 0));
  });
}
function doPost(e) {
  return responder(function () {
    var d = JSON.parse(e.postData.contents);
    var f = { registrar: registrar, entrar: entrar, perfil: perfil, iniciar: iniciar, estado: estado, parte: parte, donar: donar };
    if (!Object.prototype.hasOwnProperty.call(f, d.accion)) throw fallo('Acción desconocida');
    return f[d.accion](d);
  });
}
function responder(f) {
  var r;
  try { r = f(); r.ok = true; }
  catch (x) { if (!x.publico) { console.error(x); } 
    // Los fallos internos no devuelven JSON, así el celular los trata como corte y reintenta
    if (!x.publico) throw x; r = { ok: false, error: x.message, espera: x.espera === true }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}
function fallo(m) { var e = new Error(m); e.publico = true; return e; }
/** Rechazo temporal: el celular conserva todo y vuelve a intentar. */
function espera(m) { var e = fallo(m); e.espera = true; return e; }
/** Para detener todo: Configuración del proyecto > Propiedades de la secuencia de comandos > PAUSA = si */
function revisaPausa() { if (plano(PropertiesService.getScriptProperties().getProperty('PAUSA')) === 'si') throw espera('Ahora no estamos recibiendo inscripciones ni videos. Lo tuyo queda guardado en este dispositivo.'); }
function reciente(f) { return new Date(f).getTime() > Date.now() - 864e5; }
function revisaDia(logros) {
  var b = logros.reduce(function (s, l) { return s + (reciente(l[10]) ? Number(l[6]) || 0 : 0); }, 0);
  if (b >= BYTES_DIA) throw espera('Hoy ya recibimos muchos videos. El tuyo queda guardado aquí. Vuelve a abrir esta página mañana para enviarlo.');
}
function hoja(n) { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('HOJA')).getSheetByName(n); }
function filas(n) { var v = hoja(n).getDataRange().getValues(); v.shift(); return v; }
function conCandado(f) { var l = LockService.getScriptLock(); l.waitLock(25000); try { return f(); } finally { SpreadsheetApp.flush(); l.releaseLock(); } }
function plano(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
function nombreValido(t, max) { t = String(t || '').replace(/\s+/g, ' ').trim(); if (!t || t.length > max || !/^[A-Za-z\u00c0-\u024f][A-Za-z\u00c0-\u024f\s'\u2019.\-]*$/.test(t)) throw fallo('Revisa los nombres: solo pueden llevar letras.'); return t; }
function claveValida(t) { if (!/^[0-9a-f]{24}$/.test(String(t))) throw fallo('Solicitud no válida'); return t; }

function registrar(d) {
  claveValida(d.clave); revisaPausa();
  if (d.acepta !== true) throw fallo('Falta aceptar los términos.');
  var n = nombreValido(d.nombre, 40), a = nombreValido(d.apellido, 40), t1 = nombreValido(d.tutor1, 80), t2 = d.unico === true ? '' : nombreValido(d.tutor2, 80);
  var edad = parseInt(d.edad, 10); if (!(edad >= 0 && edad <= 7)) throw fallo('La edad debe estar entre 0 y 7 años.');
  var foto = String(d.foto || ''); if (foto && (foto.length > 45000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(foto))) throw fallo('La foto no es válida.');
  var av = 'oeuai'.indexOf(d.avatar) >= 0 && String(d.avatar).length === 1 ? d.avatar : 'o';
  return conCandado(function () {
    var todas = filas('Participantes'), ya = todas.filter(function (f) { return f[1] === d.clave; })[0];
    if (ya) return { id: ya[0], codigo: ya[2] }; // reintento tras un corte: no se duplica
    if (todas.filter(function (f) { return reciente(f[12]); }).length >= FICHAS_DIA) throw espera('Hoy ya recibimos muchas inscripciones. La tuya queda guardada aquí. Vuelve a abrir esta página mañana.');
    var animales = ['oso', 'llama', 'gato', 'sapo', 'vicuna', 'condor', 'zorro', 'cuy', 'puma', 'pato'];
    var az = parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16);
    var id = Utilities.getUuid(), cod = animales[az % 10] + '-' + (1000 + Math.floor(az / 10) % 9000);
    hoja('Participantes').appendRow([id, d.clave, cod, n, a, String(edad), av, foto, t1, t2, d.unico === true ? 'si' : 'no', String(d.terminos || '').slice(0, 20), new Date().toISOString(), '']);
    return { id: id, codigo: cod };
  });
}
function identifica(d) {
  var f = filas('Participantes').filter(function (x) { return x[0] === d.id && x[2] === d.codigo; })[0];
  if (!f) throw fallo('No encontramos tu ficha.'); return f;
}
function logrosDe(id) { return filas('Logros').filter(function (l) { return l[2] === id && l[8] !== 'subiendo'; }).map(function (l) { return { envio: l[0], modulo: l[4], medalla: l[9] }; }); }
function perfil(d) { return { logros: logrosDe(identifica(d)[0]) }; }
function entrar(d) {
  var c = CacheService.getScriptCache(), k = 'i' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, plano(d.nombre) + '|' + plano(d.apellido), Utilities.Charset.UTF_8)), n = +(c.get(k) || 0);
  if (n >= 8) throw fallo('Demasiados intentos. Espera 15 minutos.');
  var f = filas('Participantes').filter(function (x) { return plano(x[3]) === plano(d.nombre) && plano(x[4]) === plano(d.apellido) && x[2] === plano(d.codigo); })[0];
  if (!f) { c.put(k, String(n + 1), 900); throw fallo('El nombre o la clave no coinciden.'); }
  return { perfil: { id: f[0], clave: f[1], nombre: f[3], apellido: f[4], edad: +f[5], avatar: f[6], foto: f[7] }, logros: logrosDe(f[0]) };
}

function iniciar(d) {
  var n = identifica(d); claveValida(d.clave); revisaPausa();
  if (!/^[1-4][ABC]$/.test(d.modulo)) throw fallo('Módulo no válido.');
  if (!/^video\/[a-z0-9.+\-]+$/i.test(d.tipo)) throw fallo('El archivo no es un video.');
  var t = Number(d.tamano); if (!(t > 0 && t <= MAX_VIDEO && Math.floor(t) === t)) throw fallo('El video es demasiado grande. El máximo es 300 MB.');
  return conCandado(function () {
    var todos = filas('Logros'), mios = todos.filter(function (l) { return l[2] === n[0]; }), ya = mios.filter(function (l) { return l[1] === d.clave; })[0];
    if (ya) return { envio: ya[0] };
    if (mios.length >= MAX_ENVIOS) throw fallo('Ya enviaste muchos videos. Espera a que los califiquemos.');
    if (mios.filter(function (l) { return reciente(l[10]); }).length >= VIDEOS_NINO_DIA) throw espera('Ya enviaste muchos videos hoy. Este queda guardado aquí. Vuelve a abrir esta página mañana.');
    revisaDia(todos);
    if (DriveApp.getStorageLimit() - DriveApp.getStorageUsed() - t < RESERVA_DRIVE) throw espera('Nuestro espacio para videos está lleno. El tuyo queda guardado aquí y lo recibiremos cuando haya espacio.');
    var ses = nuevaSesion(n, d.modulo, d.tipo, t), id = Utilities.getUuid();
    hoja('Logros').appendRow([id, d.clave, n[0], n[3] + ' ' + n[4], d.modulo, '', 0, t, 'subiendo', '', new Date(), ses, d.tipo]);
    return { envio: id };
  });
}
function nuevaSesion(n, modulo, tipo, tam) {
  var ext = /mp4/.test(tipo) ? 'mp4' : /quicktime/.test(tipo) ? 'mov' : /3gpp/.test(tipo) ? '3gp' : 'webm';
  var r = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', {
    method: 'post', contentType: 'application/json; charset=UTF-8',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': tipo, 'X-Upload-Content-Length': String(tam) },
    payload: JSON.stringify({ name: n[4] + ' ' + n[3] + ', ' + modulo + '.' + ext, parents: [PropertiesService.getScriptProperties().getProperty('CARPETA')] })
  });
  var h = r.getHeaders(); return h.Location || h.location;
}
function busca(d) {
  var n = identifica(d), v = filas('Logros');
  for (var i = 0; i < v.length; i++) if (v[i][0] === d.envio && v[i][2] === n[0]) return { fila: i + 2, l: v[i] };
  throw fallo('No encontramos ese envío.');
}
/** Le pregunta a Drive cuánto recibió de verdad y lo anota. */
function anota(b, r) {
  var c = r.getResponseCode(), h = r.getHeaders(), s = hoja('Logros');
  if (c === 200 || c === 201) {
    var id = JSON.parse(r.getContentText()).id;
    s.getRange(b.fila, 6, 1, 4).setValues([['https://drive.google.com/file/d/' + id + '/view', b.l[7], b.l[7], 'en calificación']]); return { recibido: b.l[7] };
  }
  if (c === 308) { var m = /-(\d+)$/.exec(h.Range || h.range || ''), n = m ? +m[1] + 1 : 0; s.getRange(b.fila, 7).setValue(n); return { recibido: n }; }
  if (c === 404 || c === 410) { // la sesión de Drive caduca a la semana: se empieza de nuevo
    s.getRange(b.fila, 12).setValue(nuevaSesion(identifica({ id: b.l[2], codigo: b.cod }), b.l[4], b.l[12], b.l[7])); s.getRange(b.fila, 7).setValue(0); return { recibido: 0 };
  }
  throw new Error('Drive respondió ' + c);
}
function sube(b, rango, bytes) {
  var o = { method: 'put', headers: { 'Content-Range': rango }, muteHttpExceptions: true, followRedirects: false };
  if (bytes) { o.payload = bytes; o.contentType = b.l[12]; }
  return UrlFetchApp.fetch(b.l[11], o);
}
function estado(d) {
  var b = busca(d); b.cod = d.codigo; if (b.l[8] !== 'subiendo') return { recibido: b.l[7] };
  return anota(b, sube(b, 'bytes */' + b.l[7]));
}
function parte(d) {
  var b = busca(d); b.cod = d.codigo; if (b.l[8] !== 'subiendo') return { recibido: b.l[7] };
  revisaPausa(); revisaDia(filas('Logros'));
  var bytes = Utilities.base64Decode(String(d.datos)), i = Number(d.inicio), t = b.l[7];
  if (i !== Number(b.l[6])) return { recibido: Number(b.l[6]) };
  if (!bytes.length || i + bytes.length > t || (bytes.length !== PARTE && i + bytes.length !== t)) throw fallo('Parte no válida.');
  return anota(b, sube(b, 'bytes ' + i + '-' + (i + bytes.length - 1) + '/' + t, bytes));
}

/** Alguien quiere donar o patrocinar. Solo se anota: el equipo le escribe con los datos del depósito. Nunca se piden datos bancarios. */
function donar(d) {
  claveValida(d.clave); revisaPausa();
  // Un texto que empieza con = + - @ se podría leer como fórmula en la hoja
  var texto = function (t, max) { return String(t || '').replace(/\s+/g, ' ').trim().replace(/^[=+\-@'\s]+/, '').slice(0, max); };
  var tipo = d.tipo === 'patrocinio' ? 'patrocinio' : 'donación', nombre = nombreValido(d.nombre, 80), inst = tipo === 'patrocinio' ? texto(d.institucion, 120) : '';
  if (tipo === 'patrocinio' && !inst) throw fallo('Escribe el nombre de la empresa o institución.');
  var correo = String(d.correo || '').trim(); if (correo.length > 120 || !/^[A-Za-z0-9][A-Za-z0-9._%+\-]*@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(correo)) throw fallo('Revisa el correo electrónico.');
  var monto = Math.round(Number(d.monto) * 100) / 100; if (!(monto >= 1 && monto <= 1000000)) throw fallo('Revisa el monto.');
  if (d.moneda !== 'PEN' && d.moneda !== 'USD') throw fallo('Elige soles o dólares.');
  return conCandado(function () {
    var h = hoja('Donaciones');
    if (!h) { h = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('HOJA')).insertSheet('Donaciones'); h.appendRow(H_DONA); h.setFrozenRows(1); h.hideColumns(1); }
    var v = filas('Donaciones'); if (v.some(function (f) { return f[0] === d.clave; })) return {}; // reintento tras un corte
    if (v.filter(function (f) { return reciente(f[1]); }).length >= DONACIONES_DIA) throw espera('Hoy recibimos muchos mensajes. Escríbenos por correo, por favor.');
    h.appendRow([d.clave, new Date(), tipo, nombre, inst, correo, monto, d.moneda === 'PEN' ? 'soles' : 'dólares', texto(d.mensaje, 500), 'por responder']);
    return {};
  });
}

/** Solo salen niños con una medalla y con "si" en la columna del mural. Nunca se envía el apellido completo. */
function mural(pag) {
  var mejor = {}, orden = { bronce: 1, plata: 2, oro: 3 };
  filas('Logros').forEach(function (l) { var m = l[9]; if (!orden[m]) return; var n = +String(l[4])[0], x = mejor[l[2]]; if (!x || n > x.nivel || (n === x.nivel && orden[m] > orden[x.medalla])) mejor[l[2]] = { nivel: n, medalla: m }; });
  var v = filas('Participantes').filter(function (f) { return plano(f[13]) === 'si' && mejor[f[0]]; }).reverse(), i = pag * POR_PAGINA;
  return { hayMas: v.length > i + POR_PAGINA, ninos: v.slice(i, i + POR_PAGINA).map(function (f) { return { nombre: f[3] + ' ' + f[4].charAt(0) + '.', avatar: f[6], foto: f[7], nivel: mejor[f[0]].nivel, medalla: mejor[f[0]].medalla }; }) };
}
