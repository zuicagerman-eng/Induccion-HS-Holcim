/**
 * RECEPTOR DE LA INDUCCIÓN H&S
 *
 * El curso manda aquí cada examen, el PDF del certificado, las jornadas, la
 * encuesta y los reportes, y este script los guarda en la hoja de Holcim.
 * Es independiente del de la reinducción: no la toca ni pasa nada a GSTOR.
 *
 * PUESTA EN MARCHA (una sola vez; el paso a paso está en LEEME.md, «Registro
 * en la hoja de Holcim»):
 *   1. Pegar abajo los enlaces de la hoja y de la carpeta.
 *   2. Ejecutar la función  preparar  y aceptar los permisos.
 *   3. Implementar → Nueva implementación → Aplicación web
 *      (Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario).
 *   4. La dirección que termina en /exec va en REPORTE_URL, en index.html.
 *
 * Los enlaces quedan guardados en el proyecto al ejecutar preparar: si después
 * se pega una versión nueva de este archivo con las líneas vacías, no se pierden.
 * No se escriben en el repositorio, que es público.
 */
var HOJA    = '';   // la hoja de cálculo:  https://docs.google.com/spreadsheets/d/…
var CARPETA = '';   // la carpeta de los certificados:  https://drive.google.com/drive/folders/…
var CORREO  = '';   // a dónde llegan los reportes de problemas (vacío = no se manda correo)

var VERSION = 'receptor-induccion-1';
var ZONA = 'America/Bogota';

/* Si la hoja ya tiene estas pestañas, se respeta el orden de sus columnas: cada
   dato se escribe buscando el título, y solo se agregan al final los que falten. */
var PESTANAS = {
  Resultados: ['Fecha', 'Tipo_Usuario', 'ID_Identificacion', 'Nombre_Completo', 'Centro_Trabajo', 'Empresa', 'Cargo',
               'Capacitacion', 'Puntaje', 'Resultado', 'Vinculo', 'Aciertos', 'Total', 'Intento', 'Duracion_min',
               'Preguntas_Falladas', 'Modalidad', 'Codigo_Jornada', 'Planta_Jornada', 'Fecha_Jornada', 'Hora_Jornada',
               'Modo_Curso', 'Atencion', 'En_Lista_Personal', 'Equipo', 'Navegador'],
  Sesiones:   ['Fecha', 'Codigo', 'Planta', 'FechaSesion', 'HoraSesion', 'Curso', 'Enlace'],
  Ingresos:   ['Fecha', 'Codigo', 'Planta', 'FechaSesion', 'HoraSesion', 'Equipo', 'Pantalla', 'Navegador'],
  Encuesta:   ['Fecha', 'Nombre', 'Estrellas', 'Comentario'],
  Reportes:   ['Fecha', 'Diapositiva', 'Modulo', 'Reporta', 'Descripcion', 'Imagen', 'Navegador']
};

/* La dirección /exec es pública. Estos topes por hora impiden que alguien llene la hoja. */
var TOPE_HORA = { examen: 400, certificado: 300, reporte: 60, Ingresos: 500, Sesiones: 40, cedula: 600 };
var MAX_PDF = 9e6;   // caracteres en base64: unos 6,5 MB


/* ═══ PUESTA EN MARCHA ═══ */

function preparar() {
  var p = PropertiesService.getScriptProperties();
  if (HOJA)    p.setProperty('HOJA', idDe_(HOJA));
  if (CARPETA) p.setProperty('CARPETA', idDe_(CARPETA));
  if (CORREO)  p.setProperty('CORREO', String(CORREO).trim());
  var libro = libro_(), carpeta = carpeta_();
  Object.keys(PESTANAS).forEach(function (n) { pestana_(libro, n); });
  // Escribir y borrar un archivo: es la única forma de saber que de verdad se puede guardar ahí.
  carpeta.createFile('prueba.txt', 'prueba').setTrashed(true);
  console.log('LISTO.\nHoja: ' + libro.getName() + '\n' + libro.getUrl() +
              '\nCertificados: ' + carpeta.getName() + '\n' + carpeta.getUrl() +
              '\nReportes por correo: ' + (p.getProperty('CORREO') || 'no se envían') +
              '\nAhora: Implementar → Nueva implementación → Aplicación web.');
}

function idDe_(t) {
  var m = /(?:\/d\/|\/folders\/|[?&]id=)([A-Za-z0-9_-]{15,})/.exec(String(t)) || /^\s*([A-Za-z0-9_-]{15,})\s*$/.exec(String(t));
  if (!m) throw new Error('Este enlace no parece de Drive: ' + t);
  return m[1];
}

function libro_() {
  var id = PropertiesService.getScriptProperties().getProperty('HOJA');
  if (!id) throw new Error('Falta la hoja: pegue su enlace en HOJA y ejecute preparar.');
  try { return SpreadsheetApp.openById(id); }
  catch (e) { throw new Error('No se pudo abrir la hoja. Revise que el enlace sea de una hoja de cálculo y que esta cuenta tenga permiso de editor. Detalle: ' + e.message); }
}

function carpeta_() {
  var id = PropertiesService.getScriptProperties().getProperty('CARPETA');
  if (!id) throw new Error('Falta la carpeta de los certificados: pegue su enlace en CARPETA y ejecute preparar.');
  try { return DriveApp.getFolderById(id); }
  catch (e) { throw new Error('No se pudo abrir la carpeta. Revise que el enlace sea de una carpeta y que esta cuenta tenga permiso de editor. Detalle: ' + e.message); }
}


/* ═══ ENTRADAS ═══ */

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}') || {}, tipo = String(d.tipo || 'reporte'), r;
    if (tipo === 'examen')           r = examen_(d);
    else if (tipo === 'certificado') r = certificado_(d);
    else if (tipo === 'reporte')     r = reporte_(d);
    else if (tipo === 'Sesiones' || tipo === 'Ingresos') r = jornada_(tipo, d);
    else throw new Error('Tipo no permitido.');
    return json_(r);
  } catch (x) {
    console.error(x.message);
    return json_({ ok: false, error: x.message });
  }
}

function doGet(e) {
  var q = (e && e.parameter) || {};
  if (q.cedula || q.divisiones) {
    var r;
    try { r = q.cedula ? persona_(q.cedula) : divisiones_(); }
    catch (x) { console.error(x.message); r = { ok: false, motivo: 'error-script' }; }
    return jsonp_(q.callback, r);
  }
  // Abrir la dirección en el navegador dice si quedó bien, sin mostrar datos de nadie.
  var estado = 'listo: la hoja y la carpeta abren bien.', bien = true;
  try { libro_(); carpeta_(); } catch (x) { bien = false; estado = 'FALTA ALGO. ' + x.message.replace(/ Detalle:[\s\S]*/, ''); }
  if (q.ping) return json_({ ok: bien, version: VERSION });
  return ContentService.createTextOutput('Receptor de la Inducción H&S (' + VERSION + '): ' + estado);
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* El curso pregunta con una etiqueta <script>, porque está en otro dominio. */
function jsonp_(cb, o) {
  cb = String(cb || '').replace(/[^A-Za-z0-9_$]/g, '');
  return cb ? ContentService.createTextOutput(cb + '(' + JSON.stringify(o) + ');').setMimeType(ContentService.MimeType.JAVASCRIPT) : json_(o);
}


/* ═══ LO QUE SE GUARDA ═══ */

/** Una fila por intento. */
function examen_(d) {
  var ced = digitos_(d.cedula), total = Math.round(Number(d.total)), aciertos = Math.round(Number(d.aciertos));
  if (!/^\d{4,12}$/.test(ced)) throw new Error('Cédula no válida.');
  if (!(total > 0 && total <= 200 && aciertos >= 0 && aciertos <= total)) throw new Error('Aciertos o total no válidos.');
  var aprobo = String(d.resultado).toUpperCase() === 'APROBADO';
  var malas = (Array.isArray(d.respuestas) ? d.respuestas : []).filter(function (x) { return x && x.acierto === false; })
    .map(function (x) { return '• ' + String(x.pregunta || '').slice(0, 300); }).join('\n');
  return unaVez_('examen', [ced, d.fecha, aciertos, d.segundos, d.intento], function (cache) {
    agregar_('Resultados', {
      Tipo_Usuario: d.tipoUsuario, ID_Identificacion: ced, Nombre_Completo: d.nombre, Centro_Trabajo: d.empresa,
      Empresa: d.razonSocial, Cargo: d.cargo, Capacitacion: d.capacitacion,
      Puntaje: Math.round(100 * aciertos / total) + '%', Resultado: aprobo ? 'APROBADO' : 'NO APROBADO', Vinculo: '',
      Aciertos: aciertos, Total: total, Intento: Number(d.intento) || 1, Duracion_min: Math.round(Number(d.segundos) / 6) / 10 || '',
      Preguntas_Falladas: malas, Modalidad: d.modalidad, Codigo_Jornada: d.sesion, Planta_Jornada: d.sesionPlanta,
      Fecha_Jornada: d.sesionFecha, Hora_Jornada: d.sesionHora, Modo_Curso: d.modoCurso, Atencion: d.atencion,
      En_Lista_Personal: d.verificado, Equipo: d.equipo, Navegador: d.navegador
    });
    if (aprobo) { cache.remove('certok|' + ced); cache.put('aprobo|' + ced, '1', 3 * 3600); }
    return { ok: true, guardado: true };
  });
}

/** El PDF llega aparte, casi junto con el examen: se guarda en la carpeta y su enlace queda en la fila. */
function certificado_(d) {
  var ced = digitos_(d.cedula), cache = CacheService.getScriptCache(), b64 = String(d.certificado || '');
  if (b64.indexOf('JVBERi0') !== 0 || b64.length > MAX_PDF) throw new Error('El certificado no es un PDF o es muy grande.');
  // El examen puede seguir guardándose. Solo se recibe el PDF de quien acaba de aprobar.
  for (var i = 0; !cache.get('aprobo|' + ced); i++) {
    if (i >= 40) throw new Error('No hay un examen aprobado reciente de esa cédula.');
    Utilities.sleep(1000);
  }
  if (cache.get('certok|' + ced)) return { ok: true, repetido: true };
  tope_('certificado', cache);
  cache.put('certok|' + ced, '1', 3 * 3600);
  try {
    var nombre = Utilities.formatDate(new Date(), ZONA, 'yyyy.MM.dd') + ' ' +
                 (String(d.nombre || 'SIN NOMBRE').replace(/[\\\/:*?"<>|\r\n]/g, ' ').slice(0, 120)) + '.pdf';
    var url = carpeta_().createFile(Utilities.newBlob(Utilities.base64Decode(b64), 'application/pdf', nombre)).getUrl();
    conCandado_(function () { enlazar_(ced, url); });
    return { ok: true, guardado: true };
  } catch (x) { cache.remove('certok|' + ced); throw x; }
}

/** El enlace va en la última fila aprobada de esa cédula que no lo tenga. */
function enlazar_(ced, url) {
  var h = pestana_(libro_(), 'Resultados'), v = h.getDataRange().getValues(), t = v[0].map(String);
  var c = t.indexOf('ID_Identificacion'), r = t.indexOf('Resultado'), k = t.indexOf('Vinculo');
  for (var f = v.length - 1; f > 0; f--) {
    if (digitos_(v[f][c]) === ced && v[f][r] === 'APROBADO' && !v[f][k]) {
      h.getRange(f + 1, k + 1).setRichTextValue(SpreadsheetApp.newRichTextValue().setText('Ver certificado').setLinkUrl(url).build());
      return;
    }
  }
  console.warn('El certificado quedó en la carpeta, pero no se encontró la fila para poner su enlace.');
}

function jornada_(tipo, d) {
  if (!/^[A-Za-z0-9-]{3,40}$/.test(String(d.Codigo || ''))) throw new Error('Código de jornada no válido.');
  return unaVez_(tipo, [d.Codigo, d.Equipo, d.fecha], function () { agregar_(tipo, d); return { ok: true, guardado: true }; });
}

/** Encuesta final y botón Reportar. */
function reporte_(d) {
  if (!String(d.mensaje || '').trim()) throw new Error('El reporte llegó vacío.');
  return unaVez_('reporte', [d.fecha, d.nombre, d.mensaje], function () {
    var m = String(d.mensaje);
    if (d.modulo === 'Encuesta de satisfacción') {
      agregar_('Encuesta', { Nombre: d.nombre, Estrellas: Number((/(\d) de 5/.exec(m) || [])[1]) || '', Comentario: m.split('mejoraría:\n')[1] || m });
      return { ok: true, guardado: true };
    }
    var foto = String(d.imagen || '');
    agregar_('Reportes', { Diapositiva: d.diapositiva, Modulo: d.modulo, Reporta: d.nombre || '(anónimo)', Descripcion: m,
                           Imagen: foto ? 'Va en el correo' : '', Navegador: d.navegador });
    var para = PropertiesService.getScriptProperties().getProperty('CORREO');
    if (para) try {   // si el correo falla, el reporte ya está en la hoja
      MailApp.sendEmail(para, 'Inducción H&S · Problema en la diapositiva ' + String(d.diapositiva || '?').slice(0, 20),
        m.slice(0, 3000) + '\n\nMódulo: ' + String(d.modulo || '-').slice(0, 120) + '\nReporta: ' + String(d.nombre || '(anónimo)').slice(0, 120),
        foto && foto.length < MAX_PDF ? { attachments: [Utilities.newBlob(Utilities.base64Decode(foto), 'image/jpeg', 'captura.jpg')] } : {});
    } catch (x) { console.error('El reporte quedó en la hoja, pero el correo no salió: ' + x.message); }
    return { ok: true, guardado: true };
  });
}


/* ═══ LISTA DE PERSONAL (opcional) ═══
   Si la hoja tiene una pestaña «Personal», el curso busca ahí la cédula y llena
   los datos solo. Títulos que reconoce: Cedula, Nombre_Completo, Centro, Cargo,
   Tipo, Empresa y Estado (con «Inactivo» o «Retirado» no deja pasar por la lista).
   Sin esa pestaña, cada quien escribe sus datos. Solo se responde por la cédula
   preguntada, nunca la lista. */

function personal_() {
  var h = libro_().getSheetByName('Personal');
  if (!h || h.getLastRow() < 2) return null;
  var v = h.getDataRange().getValues(), t = v[0].map(llano_);
  var col = function (op) { for (var i = 0; i < op.length; i++) if (t.indexOf(op[i]) >= 0) return t.indexOf(op[i]); return -1; };
  var c = { ced: col(['cedula', 'ididentificacion', 'documento', 'identificacion']), nom: col(['nombrecompleto', 'nombre', 'nombres']),
            cen: col(['centro', 'centrotrabajo', 'centrodetrabajo', 'planta', 'divisiondepersonal']), car: col(['cargo', 'posicion']),
            tip: col(['tipo', 'tipousuario']), emp: col(['empresa', 'razonsocial']), est: col(['estado', 'activo', 'grupodepersonal']) };
  if (c.ced < 0 || c.nom < 0) throw new Error('A la pestaña Personal le falta la columna Cedula o Nombre_Completo.');
  return { filas: v.slice(1), dato: function (f, k) { return c[k] < 0 ? '' : String(f[c[k]] == null ? '' : f[c[k]]).trim(); } };
}

function persona_(pedida) {
  var ced = digitos_(pedida);
  if (!/^\d{4,12}$/.test(ced)) return { ok: false, motivo: 'cedula-invalida' };
  tope_('cedula', CacheService.getScriptCache());
  var P = personal_();
  if (!P) return { ok: true, encontrado: false, motivo: 'sin-personal' };
  var f = P.filas.filter(function (x) { return digitos_(P.dato(x, 'ced')) === ced; })[0];
  if (!f) return { ok: true, encontrado: false, motivo: 'no-esta' };
  if (/^(no|inactiv|retirad)/i.test(P.dato(f, 'est'))) return { ok: true, encontrado: false, motivo: 'inactivo' };
  // «APELLIDO APELLIDO NOMBRES», como viene en las listas de Holcim.
  var n = P.dato(f, 'nom').split(/\s+/), p = { cedula: ced, apellido1: n[0], apellido2: '', nombres: '' };
  if (n.length > 2) { p.apellido2 = n[1]; p.nombres = n.slice(2).join(' '); } else p.nombres = n[1] || '';
  p.tipo = P.dato(f, 'tip'); p.centro = P.dato(f, 'cen'); p.cargo = P.dato(f, 'car'); p.empresa = P.dato(f, 'emp');
  return { ok: true, encontrado: true, p: p };
}

function divisiones_() {
  var P = personal_(), m = {};
  if (P) P.filas.forEach(function (f) { var c = P.dato(f, 'cen'); if (c && !/^(no|inactiv|retirad)/i.test(P.dato(f, 'est'))) m[c] = 1; });
  var l = Object.keys(m).sort();
  return l.length ? { ok: true, divisiones: l } : { ok: false, motivo: 'sin-personal' };
}


/* ═══ HERRAMIENTAS ═══ */

function digitos_(v) { return String(v == null ? '' : v).replace(/\D/g, ''); }
function llano_(v) { return String(v).normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase(); }

/* Lo que llega de la página se escribe como texto: así «=IMPORTXML(…)» no se
   ejecuta como fórmula y las cédulas conservan sus ceros. */
function celda_(titulo, v) {
  if (v == null) return '';
  if (typeof v === 'number') return isFinite(v) ? v : '';
  if (v instanceof Date) return v;
  v = String(v).slice(0, 4000);
  return titulo === 'ID_Identificacion' || /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function pestana_(libro, nombre) {
  var h = libro.getSheetByName(nombre);
  if (!h) {
    h = libro.insertSheet(nombre);
    h.appendRow(PESTANAS[nombre]);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, PESTANAS[nombre].length).setFontWeight('bold').setBackground('#0b2545').setFontColor('#ffffff');
  }
  return h;
}

/** Agrega una fila buscando cada columna por su título. Siempre dentro del candado. */
function agregar_(nombre, dato) {
  var h = pestana_(libro_(), nombre), ancho = h.getLastColumn();
  var t = ancho ? h.getRange(1, 1, 1, ancho).getValues()[0].map(String) : [];
  PESTANAS[nombre].forEach(function (c) { if (t.indexOf(c) < 0) { t.push(c); h.getRange(1, t.length).setValue(c); } });
  h.appendRow(t.map(function (c) { return c === 'Fecha' ? new Date() : PESTANAS[nombre].indexOf(c) < 0 ? '' : celda_(c, dato[c]); }));
}

function conCandado_(hacer) {
  var l = LockService.getScriptLock();
  l.waitLock(60000);
  try { var r = hacer(); SpreadsheetApp.flush(); return r; } finally { l.releaseLock(); }
}

/** El mismo envío dos veces (el navegador reintenta) deja una sola fila. */
function unaVez_(tipo, partes, hacer) {
  var cache = CacheService.getScriptCache();
  var clave = 'visto|' + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, tipo + '|' + partes.join('|'), Utilities.Charset.UTF_8));
  return conCandado_(function () {
    if (cache.get(clave)) return { ok: true, repetido: true, guardado: true };
    tope_(tipo, cache);
    var r = hacer(cache);
    cache.put(clave, '1', 6 * 3600);
    return r;
  });
}

function tope_(tipo, cache) {
  var k = 'tope|' + tipo + '|' + Utilities.formatDate(new Date(), ZONA, 'yyyyMMddHH'), n = Number(cache.get(k)) || 0;
  if (n >= TOPE_HORA[tipo]) throw new Error('Demasiados envíos de ' + tipo + ' en esta hora.');
  cache.put(k, String(n + 1), 3700);
}
